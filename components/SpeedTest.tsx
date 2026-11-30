'use client';

import { useEffect, useRef, useState } from 'react';
import type CloudflareSpeedTest from '@cloudflare/speedtest';
import type { ConfigOptions, MeasurementType, Results } from '@cloudflare/speedtest';
import SpeedReport from './SpeedReport';
import SpeedHistory from './SpeedHistory';
import {
  type NetworkMeta,
  type SpeedResult,
  EMPTY_META,
  bpsToMbps,
  clearHistory,
  fetchNetworkMeta,
  loadHistory,
  msValue,
  ratioValue,
  saveResult,
} from '@/lib/speedtest';

type Phase = 'idle' | 'running' | 'done' | 'error';
type Stage = 'idle' | 'latency' | 'download' | 'upload' | 'done';

type SpeedTestEngine = InstanceType<typeof CloudflareSpeedTest>;

const SCALE = 250;
const RING_MAX = 490;

const fmt = (value: number | null) => (value == null ? '—' : value.toFixed(1));

const toValue = (value: number | null | undefined) =>
  typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null;

const toMbps = (value: number | null | undefined) => {
  const normalized = toValue(value);
  return normalized == null ? null : normalized / 1e6;
};

const toMs = (value: number | null | undefined) => toValue(value);

const SPEEDTEST_LABELS: Record<Phase, string> = {
  idle: "Tap start when you're ready.",
  running: 'Cloudflare is measuring the connection…',
  done: 'All done — your full report and history are below.',
  error: 'The Cloudflare test could not complete. Try again.',
};

const SPEEDTEST_TAGS: Record<Phase, string> = {
  idle: 'idle',
  running: 'cloudflare test',
  done: 'complete ✓',
  error: 'error',
};

const TEST_CONFIG = {
  autoStart: false,
  // Loaded-latency passes power the report's under-load ping numbers.
  measureDownloadLoadedLatency: true,
  measureUploadLoadedLatency: true,
  measurements: [
    { type: 'latency', numPackets: 10 } as const,
    { type: 'download', bytes: 1e5, count: 1, bypassMinDuration: true } as const,
    { type: 'download', bytes: 1e6, count: 5 } as const,
    { type: 'download', bytes: 1e7, count: 3 } as const,
    { type: 'upload', bytes: 1e5, count: 1, bypassMinDuration: true } as const,
    { type: 'upload', bytes: 1e6, count: 5 } as const,
    { type: 'upload', bytes: 1e7, count: 3 } as const,
  ],
} satisfies ConfigOptions;

/**
 * Cloudflare's speedtest engine measures latency and throughput against its
 * edge network. The component listens to the library's live result object and
 * mirrors the latest values into the kinetic gauge, then on finish snapshots a
 * full result into the Ookla-style report and the visitor's local history.
 */
export default function SpeedTest() {
  const engineRef = useRef<SpeedTestEngine | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<NetworkMeta>(EMPTY_META);
  const [phase, setPhase] = useState<Phase>('idle');
  const [stage, setStage] = useState<Stage>('idle');
  const [down, setDown] = useState<number | null>(null);
  const [up, setUp] = useState<number | null>(null);
  const [ping, setPing] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [result, setResult] = useState<SpeedResult | null>(null);
  const [history, setHistory] = useState<SpeedResult[]>([]);

  // Load the visitor's saved history and prefetch their network metadata once,
  // client-side (localStorage + the meta endpoint only exist in the browser).
  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  useEffect(() => {
    let mounted = true;
    let engine: SpeedTestEngine | null = null;

    fetchNetworkMeta().then((meta) => {
      if (mounted) metaRef.current = meta;
    });

    const syncResults = (results: Results | undefined = engine?.results) => {
      if (!results || !mounted) return;

      setDown(toMbps(results.getDownloadBandwidth()));
      setUp(toMbps(results.getUploadBandwidth()));
      setPing(toMs(results.getUnloadedLatency()));
    };

    import('@cloudflare/speedtest').then(({ default: CloudflareSpeedTest }) => {
      if (!mounted) return;

      engine = new CloudflareSpeedTest(TEST_CONFIG) as SpeedTestEngine;
      engineRef.current = engine;
      setIsReady(true);

      engine.onRunningChange = (running) => {
        if (!mounted) return;
        setIsRunning(running);
        setPhase(running ? 'running' : engine?.isFinished ? 'done' : 'idle');
        syncResults();
      };

      engine.onResultsChange = ({ type }: { type: MeasurementType }) => {
        if (!mounted) return;
        if (type === 'latency' || type === 'download' || type === 'upload') {
          setStage(type);
        }
        syncResults();
      };

      engine.onFinish = (results) => {
        if (!mounted) return;
        syncResults(results);
        setStage('done');
        setPhase('done');
        setIsRunning(false);

        const summary = results.getSummary();
        const snapshot: SpeedResult = {
          id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
          at: Date.now(),
          downloadMbps: bpsToMbps(summary.download),
          uploadMbps: bpsToMbps(summary.upload),
          idleLatencyMs: msValue(summary.latency),
          downLatencyMs: msValue(summary.downLoadedLatency),
          upLatencyMs: msValue(summary.upLoadedLatency),
          jitterMs: msValue(summary.jitter),
          packetLoss: ratioValue(summary.packetLoss),
          ...metaRef.current,
        };
        setResult(snapshot);
        setHistory(saveResult(snapshot));
      };

      engine.onError = (message) => {
        if (!mounted) return;
        setError(message || 'Cloudflare speed test failed.');
        setPhase('error');
        setIsRunning(false);
      };

      syncResults();
    });

    return () => {
      mounted = false;
      engine?.pause();
      engineRef.current = null;
    };
  }, []);

  const activeValue =
    stage === 'latency'
      ? ping
      : stage === 'download'
        ? down
        : stage === 'upload'
          ? up
          : down ?? up ?? ping;

  const frac = Math.min(1, (activeValue ?? 0) / SCALE);
  const ringFill = (frac * RING_MAX).toFixed(1);
  const barW = `${(frac * 100).toFixed(1)}%`;
  const centerVal = fmt(activeValue);
  const centerUnit = stage === 'latency' ? 'ms · latency' : 'Mbps';
  const btnLabel = !isReady
    ? 'Loading Cloudflare…'
    : isRunning
      ? 'Testing…'
      : phase === 'done'
        ? 'Run again'
        : 'Start test';
  const statusText = error ?? SPEEDTEST_LABELS[phase];

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.width = barW;
    }
  }, [barW]);

  const start = () => {
    const engine = engineRef.current;
    if (!engine || isRunning) return;

    setError(null);
    setResult(null);
    setPhase('running');
    setStage('latency');
    setDown(null);
    setUp(null);
    setPing(null);
    setIsRunning(true);

    engine.restart();
    engine.play();
  };

  const onClearHistory = () => setHistory(clearHistory());

  return (
    <>
      <div className="speed-row">
        <div className="gauge">
          <svg viewBox="0 0 240 240">
            <defs>
              <linearGradient id="spdGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#2BE8AE" />
                <stop offset="0.55" stopColor="#5CFFD2" />
                <stop offset="1" stopColor="#FF5A3C" />
              </linearGradient>
            </defs>
            <circle
              cx="120"
              cy="120"
              r="104"
              fill="none"
              stroke="rgba(242,237,227,.1)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="490 654"
              transform="rotate(135 120 120)"
            />
            <circle
              cx="120"
              cy="120"
              r="104"
              fill="none"
              stroke="url(#spdGrad)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${ringFill} 654`}
              transform="rotate(135 120 120)"
              className="speed-ring-fill"
            />
          </svg>
          <div className="gauge-center">
            <div className="gauge-val">{centerVal}</div>
            <div className="gauge-unit">{centerUnit}</div>
          </div>
        </div>

        <div className="speed-panel">
          <div className="speed-stats">
            <div className="speed-stat speed-stat--down">
              <div className="speed-stat-label">download</div>
              <div className="speed-stat-val">
                {fmt(down)}
                <small> Mbps</small>
              </div>
            </div>
            <div className="speed-stat speed-stat--up">
              <div className="speed-stat-label">upload</div>
              <div className="speed-stat-val">
                {fmt(up)}
                <small> Mbps</small>
              </div>
            </div>
            <div className="speed-stat speed-stat--ping">
              <div className="speed-stat-label">latency</div>
              <div className="speed-stat-val">{ping == null ? '—' : `${ping.toFixed(1)} ms`}</div>
            </div>
          </div>

          <div className="speed-bar">
            <div ref={barRef} className="speed-bar-fill" />
          </div>

          <div className="speed-actions">
            <button type="button" className="btn-solid" onClick={start} disabled={!isReady || isRunning}>
              {btnLabel}
            </button>
            <span className="speed-phase">{SPEEDTEST_TAGS[phase]}</span>
          </div>

          <p className="speed-status">{statusText}</p>
        </div>
      </div>

      {result ? <SpeedReport result={result} /> : null}

      <SpeedHistory items={history} onClear={onClearHistory} />
    </>
  );
}
