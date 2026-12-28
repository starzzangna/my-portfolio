'use client';

import { useState, useSyncExternalStore } from 'react';
import { traces } from '@/lib/traceview';

const scale = Math.max(...traces.map(t => t.span));
const percent = (ms: number) => (100 * ms / scale) + '%';

// 정적 HTML에서도 비교표는 읽을 수 있고, 이벤트가 연결된 뒤 버튼이 활성화됩니다.
const subscribe = () => () => {};
export function TraceViewExample() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [index, setIndex] = useState(0);
  const trace = traces[index];
  return (
    <div className="min-w-0 rounded-xl border bg-[var(--card)] p-4 sm:p-5">
      <div role="group" aria-label="요청 타임라인 기록 선택" className="flex gap-2">
        {traces.map(({ label }, i) => (
          <button type="button" disabled={!ready} key={label} aria-pressed={index === i} onClick={() => setIndex(i)}
            className="min-h-11 flex-1 cursor-pointer disabled:cursor-wait disabled:opacity-70 rounded-lg border font-bold aria-pressed:bg-[var(--cta-bg)] aria-pressed:text-[var(--cta-fg)]">
            {label}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-1 text-sm">
        <span>0 ms</span><span className="font-semibold">공통 시간축</span><span>{scale.toFixed(2)} ms</span>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <span className="sr-only">{trace.label} 대표 요청 3건</span>
        <ul aria-label={trace.label + ' 대표 요청'}>
          {trace.rows.map(row => (
            <li key={row.name} className="border-t py-2">
              <div className="flex flex-wrap items-center justify-between gap-x-2 tabular-nums">
                <strong>{row.name}</strong>
                <span className="text-sm">HTTP {row.status} · {row.duration.toFixed(2)} ms</span>
              </div>
              <div className="my-1 h-2 overflow-hidden rounded-full bg-[var(--surface)]" aria-hidden="true">
                <div className="h-full rounded-full bg-[var(--accent)]" style={{ marginLeft: percent(row.start), width: percent(row.duration) }} />
              </div>
              <div className="text-sm text-[var(--muted-foreground)]">
                시작 +{row.start} · 대기 {row.wait.toFixed(2)} · 수신 {row.receive.toFixed(2)} ms
              </div>
            </li>
          ))}
        </ul>
      </div>
      <table className="mt-2 w-full text-right text-sm tabular-nums">
        <caption className="pb-1 text-left font-bold">전체 요청 비교 · 각 5건</caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="py-1 text-left">지표</th>
            {traces.map(t => <th key={t.label} scope="col">{t.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {[
            ['기록 구간', ...traces.map(t => t.span.toFixed(2) + ' ms')],
            ['요청 P95', ...traces.map(t => t.p95.toFixed(2) + ' ms')],
            ['실패', ...traces.map(t => t.errors + '건')],
            ['응답 본문', ...traces.map(t => (t.bytes / 1000).toFixed(2) + ' KB')],
          ].map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row" className="py-1 text-left font-medium">{label}</th>
              {cells.map((value, i) => (
                <td key={traces[i].label} className={index === i ? 'bg-[var(--surface)] font-bold text-[var(--accent)]' : ''}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
