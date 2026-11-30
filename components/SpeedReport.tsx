import type { SpeedResult } from '@/lib/speedtest';
import { fmtMbps, fmtMs, fmtPct } from '@/lib/speedtest';

/**
 * The detailed post-test breakdown, laid out like a Speedtest/Ookla result:
 * big download + upload, a ping row split into idle / under-download-load /
 * under-upload-load latency, and the connection/server/ISP context lines.
 */
export default function SpeedReport({ result }: { result: SpeedResult }) {
  const location = [result.city, result.country].filter(Boolean).join(', ');

  return (
    <div className="speed-report" aria-live="polite">
      <div className="speed-report-top">
        <div className="speed-report-metric speed-report-metric--down">
          <div className="speed-report-metric-head">
            <span className="speed-report-arrow">↓</span> Download <em>Mbps</em>
          </div>
          <div className="speed-report-metric-val">{fmtMbps(result.downloadMbps)}</div>
        </div>
        <div className="speed-report-metric speed-report-metric--up">
          <div className="speed-report-metric-head">
            <span className="speed-report-arrow">↑</span> Upload <em>Mbps</em>
          </div>
          <div className="speed-report-metric-val">{fmtMbps(result.uploadMbps)}</div>
        </div>
      </div>

      <div className="speed-report-ping">
        <span className="speed-report-ping-label">
          Ping <em>ms</em>
        </span>
        <span className="speed-report-ping-item speed-report-ping-item--idle">
          <span className="speed-report-ping-num">{fmtMs(result.idleLatencyMs)}</span>
          <span className="speed-report-ping-cap">idle</span>
        </span>
        <span className="speed-report-ping-item speed-report-ping-item--down">
          <span className="speed-report-ping-num">{fmtMs(result.downLatencyMs)}</span>
          <span className="speed-report-ping-cap">download</span>
        </span>
        <span className="speed-report-ping-item speed-report-ping-item--up">
          <span className="speed-report-ping-num">{fmtMs(result.upLatencyMs)}</span>
          <span className="speed-report-ping-cap">upload</span>
        </span>
      </div>

      <p className="speed-report-explain">
        <strong>Idle</strong> is your latency at rest. <strong>Download</strong> and{' '}
        <strong>upload</strong> latency are measured while the line is fully loaded —
        a big jump there is bufferbloat: snappy at rest but stalling under heavy
        transfer (video calls, gaming). Lower is better across all three.
      </p>

      <dl className="speed-report-info">
        <div className="speed-report-info-row">
          <dt className="speed-report-info-key">Connections</dt>
          <dd className="speed-report-info-val">Multi</dd>
        </div>
        <div className="speed-report-info-row">
          <dt className="speed-report-info-key">Server</dt>
          <dd className="speed-report-info-val">
            Cloudflare{result.server ? ` · ${result.server}` : ''}
          </dd>
        </div>
        <div className="speed-report-info-row">
          <dt className="speed-report-info-key">ISP</dt>
          <dd className="speed-report-info-val">
            {result.isp ?? '—'}
            {result.ip ? ` · ${result.ip}` : ''}
          </dd>
        </div>
        {location ? (
          <div className="speed-report-info-row">
            <dt className="speed-report-info-key">Location</dt>
            <dd className="speed-report-info-val">{location}</dd>
          </div>
        ) : null}
        <div className="speed-report-info-row">
          <dt className="speed-report-info-key">Jitter · loss</dt>
          <dd className="speed-report-info-val">
            {fmtMs(result.jitterMs)} ms · {fmtPct(result.packetLoss)}
          </dd>
        </div>
      </dl>
    </div>
  );
}
