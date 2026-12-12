import { useMemo, useState } from 'react';
import type { MatchExercise } from '../../content/types';
import { hashString, seeded, shuffle } from '../../lib/random';
import type { ExerciseProps } from './types';

export default function Match({ ex, seed, locked, reveal, checkLabel, onSubmit }: ExerciseProps<MatchExercise>) {
  const rnd = useMemo(() => seeded(seed ^ hashString(ex.pairs.map((p) => p[0]).join())), [ex, seed]);
  const left = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ t: p[0], i })), rnd), [ex, rnd]);
  const right = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })), rnd), [ex, rnd]);
  const [sel, setSel] = useState<number | null>(null); // left pair index
  const [links, setLinks] = useState<Record<number, number>>({}); // left pair idx -> right pair idx

  const linkedRight = new Map(Object.entries(links).map(([l, r]) => [r, Number(l)]));
  const order = Object.keys(links).map(Number);
  const tagOf = (leftIdx: number) => order.indexOf(leftIdx) + 1;
  const complete = Object.keys(links).length === ex.pairs.length;
  const allRight = Object.entries(links).every(([l, r]) => Number(l) === r);

  const clickLeft = (i: number) => {
    if (locked) return;
    if (links[i] !== undefined) {
      const n = { ...links };
      delete n[i];
      setLinks(n);
      setSel(i);
      return;
    }
    setSel(i === sel ? null : i);
  };
  const clickRight = (r: number) => {
    if (locked) return;
    const owner = linkedRight.get(r);
    if (owner !== undefined) {
      const n = { ...links };
      delete n[owner];
      setLinks(n);
      return;
    }
    if (sel === null) return;
    setLinks({ ...links, [sel]: r });
    setSel(null);
  };

  const stateCls = (isLeft: boolean, idx: number) => {
    const leftIdx = isLeft ? idx : linkedRight.get(idx);
    if (locked && reveal && leftIdx !== undefined && links[leftIdx] !== undefined) {
      return links[leftIdx] === leftIdx ? ' correct' : ' wrong';
    }
    if (isLeft && sel === idx) return ' selected';
    if (leftIdx !== undefined && links[leftIdx] !== undefined) return ' paired';
    return '';
  };

  return (
    <>
      <div className="exercise-q">{ex.q ?? 'Une cada elemento con su pareja'}</div>
      <div className="match-grid">
        <div className="stack" style={{ gap: 10 }}>
          {left.map((l) => (
            <button key={l.i} className={`match-item${stateCls(true, l.i)}`} disabled={locked} onClick={() => clickLeft(l.i)}>
              {links[l.i] !== undefined && <span className="pair-tag">{tagOf(l.i)}</span>}
              {l.t}
            </button>
          ))}
        </div>
        <div className="stack" style={{ gap: 10 }}>
          {right.map((r) => {
            const owner = linkedRight.get(r.i);
            return (
              <button key={r.i} className={`match-item${stateCls(false, r.i)}`} disabled={locked} onClick={() => clickRight(r.i)}>
                {owner !== undefined && <span className="pair-tag">{tagOf(owner)}</span>}
                {r.t}
              </button>
            );
          })}
        </div>
      </div>
      {!locked && (
        <div className="exercise-actions">
          <button className="btn btn-ghost" disabled={!order.length} onClick={() => { setLinks({}); setSel(null); }}>
            Borrar
          </button>
          <button
            className="btn btn-primary"
            disabled={!complete}
            onClick={() => onSubmit(allRight ? 1 : 0, Object.entries(links).map(([l, r]) => `${ex.pairs[+l][0]} → ${ex.pairs[r][1]}`).join(' · '))}
          >
            {checkLabel}
          </button>
        </div>
      )}
    </>
  );
}
