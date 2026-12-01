import { RotateCcw, Sparkles } from 'lucide-react';
import { DataSource, DataSourceId } from '../types';
import { SourceIcon, sourceBgClass } from './SourceIcon';

interface SetupTabProps {
  sources: DataSource[];
  thesisText: string;
  thesisTags: string[];
  onToggleSource: (id: DataSourceId) => void;
  onUpdateThesis: (text: string, tags: string[]) => void;
  onReplayOnboarding: () => void;
  onResetDemo: () => void;
}

const ALL_TAGS = ['Everyday Brands', 'Cool Tech', 'Healthy Living', 'Food & Drinks'];

export function SetupTab({
  sources,
  thesisText,
  thesisTags,
  onToggleSource,
  onUpdateThesis,
  onReplayOnboarding,
  onResetDemo,
}: SetupTabProps) {
  const toggleTag = (tag: string) => {
    const next = thesisTags.includes(tag)
      ? thesisTags.filter((t) => t !== tag)
      : [...thesisTags, tag];
    onUpdateThesis(thesisText, next);
  };

  return (
    <div className="space-y-4">
      {/* Connected Sources */}
      <div className="card-soft p-5 space-y-3">
        <div>
          <h2 className="font-bold text-base">Live Connections</h2>
          <p className="text-xs text-slate-500">
            Choose what NicheInvest can look at.
          </p>
        </div>

        <div className="space-y-2.5">
          {sources.map((src) => (
            <button
              key={src.id}
              onClick={() => onToggleSource(src.id)}
              className={`w-full text-left p-3.5 rounded-2xl border flex items-center justify-between transition cursor-pointer ${
                src.connected
                  ? 'border-emerald-500 bg-emerald-50/35'
                  : 'border-slate-200 bg-white opacity-70'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${sourceBgClass(
                    src.id
                  )}`}
                >
                  <SourceIcon source={src.id} size={18} />
                </div>
                <div>
                  <p className="font-semibold text-sm">{src.name}</p>
                  <p className="text-[11px] text-slate-500">{src.examples}</p>
                </div>
              </div>
              <div
                className={`w-11 h-6 rounded-full p-0.5 transition ${
                  src.connected ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    src.connected ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Optional Investment Thesis */}
      <div className="card-soft p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-base">Your Money Plan</h2>
          <span className="text-[11px] font-medium text-slate-400">Optional</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((tag) => {
            const active = thesisTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
        <textarea
          rows={2}
          value={thesisText}
          onChange={(e) => onUpdateThesis(e.target.value, thesisTags)}
          placeholder='Optional rule, e.g. "Only buy things I actually use"'
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs focus:outline-none focus:border-emerald-500"
        />
      </div>

      {/* Demo Controls */}
      <div className="card-soft p-5 flex gap-2.5">
        <button
          onClick={onReplayOnboarding}
          className="flex-1 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles size={14} />
          Replay Setup
        </button>
        <button
          onClick={onResetDemo}
          className="flex-1 py-2.5 rounded-2xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RotateCcw size={14} />
          Reset Demo
        </button>
      </div>
    </div>
  );
}
