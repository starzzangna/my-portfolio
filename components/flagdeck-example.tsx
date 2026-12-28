'use client';

import { useState } from 'react';
import { flagdeck } from '@/lib/flagdeck';

export function FlagdeckExample() {
  const [percent, setPercent] = useState<35 | 75>(35);
  return (
    <figure className="min-w-0 rounded-xl border bg-[var(--card)] p-4 sm:p-6">
      <figcaption className="mb-3 font-bold">객실 비교 개편 · 공개 비율 바꿔 보기</figcaption>
      <div role="group" aria-label="예시 공개 비율" className="flex gap-2">
        {([35, 75] as const).map(value => (
          <button key={value} type="button" aria-pressed={value === percent} onClick={() => setPercent(value)}
            className="min-h-11 flex-1 cursor-pointer rounded-lg border font-bold aria-pressed:bg-[var(--cta-bg)] aria-pressed:text-[var(--cta-fg)]">
            {value}%
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true" className="text-sm tabular-nums">
        <div className="my-3">가상 사용자 1만 명 중 <strong className="text-[var(--accent)]">{flagdeck.counts[percent]}명</strong>에게 노출</div>
        {flagdeck.visitors.map(({ id, slot }) => {
          const shown = slot < percent * 100;
          return (
            <div key={id} className="flex flex-wrap justify-between gap-x-2 border-t py-2">
              <span>{id} · {(slot / 100).toFixed(2)}%</span>
              <strong className={shown ? 'text-[var(--accent)]' : ''}>{shown ? '노출' : '제외'}</strong>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
