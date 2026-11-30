'use client';

import type { SpeedResult } from '@/lib/speedtest';
import { fmtMbps, fmtMs, fmtWhen } from '@/lib/speedtest';

/**
 * The visitor's own run history, read from localStorage by the parent. Purely
 * presentational — the parent owns the list and the clear handler.
 */
export default function SpeedHistory({
  items,
  onClear,
}: {
  items: SpeedResult[];
  onClear: () => void;
}) {
  return (
    <section className="speed-history">
      <div className="speed-history-head">
        <h3 className="speed-history-title">Your test history</h3>
        {items.length > 0 ? (
          <button type="button" className="speed-history-clear" onClick={onClear}>
            Clear
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <p className="speed-history-empty">
          No tests yet. Run one above — results are saved privately in this browser,
          just for you.
        </p>
      ) : (
        <ol className="speed-history-list">
          <li className="speed-history-row speed-history-row--head" aria-hidden="true">
            <span>when</span>
            <span>↓ down</span>
            <span>↑ up</span>
            <span>ping</span>
          </li>
          {items.map((h) => (
            <li className="speed-history-row" key={h.id}>
              <span className="speed-history-when">{fmtWhen(h.at)}</span>
              <span className="speed-history-num">{fmtMbps(h.downloadMbps)}</span>
              <span className="speed-history-num">{fmtMbps(h.uploadMbps)}</span>
              <span className="speed-history-num">{fmtMs(h.idleLatencyMs)} ms</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
