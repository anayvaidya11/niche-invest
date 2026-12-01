import { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';
import { ActivitySignal, DataSource, DataSourceId } from '../types';
import { PRESET_MOMENTS } from '../data/mockUniverse';
import { SourceIcon, sourceBgClass } from './SourceIcon';

interface ActivityTabProps {
  signals: ActivitySignal[];
  sources: DataSource[];
  onSimulateMoment: (text: string) => { ok: boolean; message: string };
  onGoToForYou: () => void;
}

export function ActivityTab({
  signals,
  sources,
  onSimulateMoment,
  onGoToForYou,
}: ActivityTabProps) {
  const [filter, setFilter] = useState<DataSourceId | 'all'>('all');
  const [input, setInput] = useState('');
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const activeSourceIds = new Set(
    sources.filter((s) => s.connected).map((s) => s.id)
  );

  const visibleSignals = signals.filter(
    (sig) =>
      activeSourceIds.has(sig.source) &&
      (filter === 'all' || sig.source === filter)
  );

  const handleSend = (text: string) => {
    const res = onSimulateMoment(text);
    setNotice({ ok: res.ok, text: res.message });
    if (res.ok) setInput('');
  };

  return (
    <div className="space-y-4">
      {/* Live AI & Ecosystem Tester */}
      <div className="card-soft p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-emerald-600" />
          <h2 className="font-bold text-base">Try Live Radar</h2>
        </div>
        <p className="text-xs text-slate-500">
          Type something you did on your phone, bought, or asked Claude. We will spot the company and run the math.
        </p>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder='e.g. "Asked Claude about Nike Pegasus"'
            className="flex-1 text-sm rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={() => handleSend(input)}
            className="px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Send size={15} />
            Go
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESET_MOMENTS.map((p) => (
            <button
              key={p.label}
              onClick={() => handleSend(p.text)}
              className="text-[11px] font-medium bg-slate-100 hover:bg-emerald-50 text-slate-700 px-2.5 py-1 rounded-full transition cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        {notice && (
          <div
            className={`rounded-xl px-3.5 py-2.5 text-xs font-medium flex items-center justify-between gap-2 ${
              notice.ok
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            <span>{notice.text}</span>
            {notice.ok && (
              <button
                onClick={onGoToForYou}
                className="underline font-bold shrink-0 cursor-pointer"
              >
                See Card →
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setFilter('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
            filter === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-600'
          }`}
        >
          All ({signals.filter((s) => activeSourceIds.has(s.source)).length})
        </button>
        {sources.map((src) => (
          <button
            key={src.id}
            onClick={() => setFilter(src.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer ${
              filter === src.id
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600'
            } ${!src.connected ? 'opacity-50' : ''}`}
          >
            <span>{src.name}</span>
          </button>
        ))}
      </div>

      {/* Signal Feed */}
      <div className="space-y-2.5">
        {visibleSignals.length === 0 ? (
          <div className="card-soft p-6 text-center text-xs text-slate-500">
            No live signals here right now. Turn on sources in <b>Setup</b> or test one above!
          </div>
        ) : (
          visibleSignals.map((sig) => (
            <div
              key={sig.id}
              className="card-soft p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${sourceBgClass(
                    sig.source
                  )}`}
                >
                  <SourceIcon source={sig.source} size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500">
                      {sig.appLabel}
                    </span>
                    <span className="text-[10px] text-slate-400">• {sig.timeAgo}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 mt-0.5">
                    {sig.summary}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg shrink-0">
                {sig.ticker}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
