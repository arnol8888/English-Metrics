// Windows text-to-speech through the WinRT SpeechSynthesizer (Windows.Media.SpeechSynthesis).
//
// Chromium's built-in speechSynthesis on Windows only sees the old SAPI "Desktop" voices.
// The voices people add today in Settings > Time & language > Speech are OneCore voices,
// which only WinRT can use. On a Spanish copy of Windows that often means Chromium has
// no English voice at all and reads English text with the Spanish default voice.
//
// This module keeps one hidden PowerShell process alive and talks to it with one JSON
// object per line. It has no Electron dependency, so it can be smoke-tested with plain Node.
const { spawn } = require('child_process');

const PS_SCRIPT = String.raw`
$ErrorActionPreference = 'Stop'
[Console]::InputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${'`'}1'
})[0]
function Await($op, [Type]$type) {
  $task = $asTask.MakeGenericMethod($type).Invoke($null, @($op))
  $null = $task.Wait(-1)
  $task.Result
}
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
function Send($obj) { [Console]::Out.WriteLine(($obj | ConvertTo-Json -Compress -Depth 4)); [Console]::Out.Flush() }
Send @{ id = 0; ok = $true; ready = $true }
while ($true) {
  $line = [Console]::In.ReadLine()
  if ($null -eq $line) { break }
  if (-not $line.Trim()) { continue }
  $req = $null
  try {
    $req = $line | ConvertFrom-Json
    if ($req.cmd -eq 'voices') {
      $list = @([Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | ForEach-Object {
        @{ id = $_.Id; name = $_.DisplayName; lang = $_.Language }
      })
      Send @{ id = $req.id; ok = $true; voices = $list }
    } elseif ($req.cmd -eq 'speak') {
      $text = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($req.text))
      $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Id -eq $req.voice } | Select-Object -First 1
      if ($null -eq $voice) { throw 'voice-not-found' }
      $synth.Voice = $voice
      try { $synth.Options.SpeakingRate = [double]$req.rate } catch { }
      $stream = Await ($synth.SynthesizeTextToStreamAsync($text)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
      $size = [uint32]$stream.Size
      $reader = New-Object Windows.Storage.Streams.DataReader($stream.GetInputStreamAt(0))
      $null = Await ($reader.LoadAsync($size)) ([uint32])
      $bytes = New-Object byte[] $size
      $reader.ReadBytes($bytes)
      $reader.Dispose(); $stream.Dispose()
      Send @{ id = $req.id; ok = $true; audio = [Convert]::ToBase64String($bytes) }
    } else {
      throw 'unknown-command'
    }
  } catch {
    $rid = 0; if ($req -and $req.id) { $rid = $req.id }
    Send @{ id = $rid; ok = $false; error = $_.Exception.Message }
  }
}
`;

function encodeCommand(script) {
  return Buffer.from(script, 'utf16le').toString('base64');
}

class WinTts {
  constructor() {
    this.proc = null;
    this.ready = null;
    this.nextId = 1;
    this.pending = new Map();
    this.buffer = '';
    this.failed = false;
  }

  start() {
    if (process.platform !== 'win32' || this.failed) return Promise.reject(new Error('unsupported'));
    if (this.ready) return this.ready;
    this.ready = new Promise((resolve, reject) => {
      let proc;
      try {
        proc = spawn('powershell.exe', ['-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', encodeCommand(PS_SCRIPT)], {
          windowsHide: true,
          stdio: ['pipe', 'pipe', 'pipe'],
        });
      } catch (err) {
        this.failed = true;
        return reject(err);
      }
      this.proc = proc;
      const timer = setTimeout(() => {
        this.failed = true;
        reject(new Error('timeout starting speech engine'));
        this.stop();
      }, 20000);
      this.pending.set(0, {
        resolve: () => { clearTimeout(timer); resolve(); },
        reject: (e) => { clearTimeout(timer); this.failed = true; reject(e); },
      });
      proc.stdout.setEncoding('utf8');
      proc.stdout.on('data', (chunk) => this.onData(chunk));
      proc.stderr.on('data', () => {});
      proc.on('error', (err) => this.onExit(err));
      proc.on('exit', () => this.onExit(new Error('speech engine stopped')));
    });
    return this.ready;
  }

  onData(chunk) {
    this.buffer += chunk;
    let nl;
    while ((nl = this.buffer.indexOf('\n')) >= 0) {
      const line = this.buffer.slice(0, nl).trim();
      this.buffer = this.buffer.slice(nl + 1);
      if (!line.startsWith('{')) continue;
      let msg;
      try { msg = JSON.parse(line); } catch { continue; }
      const p = this.pending.get(msg.id);
      if (!p) continue;
      this.pending.delete(msg.id);
      if (msg.ok) p.resolve(msg);
      else p.reject(new Error(msg.error || 'speech error'));
    }
  }

  onExit(err) {
    for (const p of this.pending.values()) p.reject(err);
    this.pending.clear();
    this.proc = null;
    this.ready = null;
  }

  async request(payload, timeoutMs = 20000) {
    await this.start();
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error('speech request timed out'));
      }, timeoutMs);
      this.pending.set(id, {
        resolve: (m) => { clearTimeout(timer); resolve(m); },
        reject: (e) => { clearTimeout(timer); reject(e); },
      });
      this.proc.stdin.write(JSON.stringify({ id, ...payload }) + '\n');
    });
  }

  /** @returns {Promise<{id:string,name:string,lang:string}[]>} */
  async voices() {
    const msg = await this.request({ cmd: 'voices' });
    const list = Array.isArray(msg.voices) ? msg.voices : msg.voices ? [msg.voices] : [];
    return list.filter((v) => v && v.id);
  }

  /** @returns {Promise<Buffer>} WAV bytes */
  async synthesize(text, voiceId, rate = 1) {
    const msg = await this.request({
      cmd: 'speak',
      text: Buffer.from(String(text), 'utf8').toString('base64'),
      voice: voiceId,
      rate: Math.min(3, Math.max(0.5, Number(rate) || 1)),
    });
    return Buffer.from(msg.audio, 'base64');
  }

  stop() {
    if (this.proc) {
      try { this.proc.stdin.end(); } catch { /* ignore */ }
      try { this.proc.kill(); } catch { /* ignore */ }
    }
    this.proc = null;
    this.ready = null;
  }
}

module.exports = { WinTts, PS_SCRIPT };
