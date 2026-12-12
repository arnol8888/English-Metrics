import type { VocabItem } from '../content/types';
import Pron from './Pron';
import { SpeakButton } from './ui';

export default function VocabList({ items }: { items: VocabItem[] }) {
  return (
    <div className="vocab-grid fade-in">
      {items.map((v) => (
        <div key={v.en} className="vocab-item">
          <SpeakButton text={v.en} />
          <div>
            <div className="vocab-en">{v.en}</div>
            <Pron text={v.en} />
            <div className="vocab-es">{v.es}</div>
            {v.ex && <div className="vocab-ex">{v.ex}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
