import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  Sparkles,
  ThumbsUp,
  X,
} from 'lucide-react';
import { InvestmentIdea } from '../types';
import { PRESET_MOMENTS } from '../data/mockUniverse';
import { SourceIcon, sourceBgClass } from './SourceIcon';

interface ForYouTabProps {
  ideas: InvestmentIdea[];
  fidelityCash: number;
  connectedCount: number;
  onApprove: (ideaId: string, dollars: number) => void;
  onSkip: (ideaId: string) => void;
  onSimulateMoment: (text: string) => { ok: boolean; message: string };
}

const AMOUNTS = [25, 50, 100, 250];

export function ForYouTab({
  ideas,
  fidelityCash,
  connectedCount,
  onApprove,
  onSkip,
  onSimulateMoment,
}: ForYouTabProps) {
  const [expandedId, setExpandedId] = useState<string | null>(ideas[0]?.id ?? null);
  const [amounts, setAmounts] = useState<Record<string, number>>({});
  const [showSimBox, setShowSimBox] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const pendingIdeas = ideas.filter((i) => i.status === 'pending');

  const getAmount = (id: string) => amounts[id] ?? 50;

  const triggerSim = (text: string) => {
    const res = onSimulateMoment(text);
    setFeedback(res.message);
    if (res.ok) {
      setCustomInput('');
      setShowSimBox(false);
    }
    setTimeout(() => setFeedback(null), 4000);
  };

  return (
    <div className="space-y-4">
      {/* Live Proactive Banner */}
      <div className="card-soft p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <div>
            <p className="text-sm font-bold">Proactive Radar is On</p>
            <p className="text-xs text-slate-500">
              Watching {connectedCount} sources • ${fidelityCash.toFixed(2)} cash ready
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowSimBox((v) => !v)}
          className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center gap-1 transition cursor-pointer shrink-0"
        >
          <Plus size={14} />
          New Activity
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className="rounded-2xl bg-slate-900 text-white px-4 py-3 text-xs font-medium flex items-center gap-2">
          <Sparkles size={15} className="text-emerald-400 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Quick Simulator Drawer */}
      {showSimBox && (
        <div className="card-soft p-4 space-y-3 border-emerald-200 bg-emerald-50/30">
          <p className="text-xs font-bold text-slate-700">
            Test Live Behavior (tap one or type yours):
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESET_MOMENTS.map((m) => (
              <button
                key={m.label}
                onClick={() => triggerSim(m.text)}
                className="text-xs bg-white hover:bg-emerald-50 border border-slate-200 px-3 py-1.5 rounded-full font-medium transition cursor-pointer"
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && triggerSim(customInput)}
              placeholder='Try: "Asked Claude about Starbucks" or "Bought Nike shoes"'
              className="flex-1 text-xs rounded-xl border border-slate-200 bg-white px-3 py-2.5 focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={() => triggerSim(customInput)}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              Spot It
            </button>
          </div>
        </div>
      )}

      {/* Pending Approvals */}
      {pendingIdeas.length === 0 ? (
        <div className="card-soft p-8 text-center space-y-3">
          <div className="text-3xl">✨</div>
          <h3 className="font-bold text-base">You are all caught up!</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            NicheInvest is watching your apps and AI chats. Tap <b>New Activity</b> above to test a new moment.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingIdeas.map((idea) => {
            const isOpen = expandedId === idea.id;
            const chosenDollars = getAmount(idea.id);
            const estShares = (chosenDollars / idea.price).toFixed(3);
            const cantAfford = chosenDollars > fidelityCash;

            return (
              <div key={idea.id} className="card-soft p-5 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl">
                      {idea.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg leading-tight">{idea.company}</h3>
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          {idea.ticker}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        ${idea.price.toFixed(2)} / share{' '}
                        <span
                          className={
                            idea.changePct >= 0
                              ? 'text-emerald-600 font-semibold'
                              : 'text-rose-600 font-semibold'
                          }
                        >
                          ({idea.changePct >= 0 ? '+' : ''}
                          {idea.changePct}% today)
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Score Pill */}
                  <div className="text-right">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {idea.score}/100
                    </div>
                    {idea.thesisMatch && (
                      <p className="text-[10px] font-semibold text-emerald-700 mt-1">
                        {idea.thesisMatch}
                      </p>
                    )}
                  </div>
                </div>

                {/* Why we spotted it */}
                <div className="rounded-2xl bg-slate-50 p-3.5 flex items-start gap-2.5">
                  <div className="flex -space-x-1 mt-0.5 shrink-0">
                    {idea.sourcesUsed.map((s) => (
                      <span
                        key={s}
                        className={`w-6 h-6 rounded-full border border-white flex items-center justify-center ${sourceBgClass(
                          s
                        )}`}
                      >
                        <SourceIcon source={s} size={12} />
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-800 font-medium leading-snug">
                    {idea.whyPicked}
                  </p>
                </div>

                {/* Simple Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {idea.pills.map((pill) => (
                    <span
                      key={pill}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Expandable Math & Qualitative Notes */}
                <button
                  onClick={() => setExpandedId(isOpen ? null : idea.id)}
                  className="w-full flex items-center justify-between text-xs font-bold text-slate-600 hover:text-slate-900 py-1 cursor-pointer"
                >
                  <span>Simple Math & Research</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {isOpen && (
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-2 gap-2.5">
                      {idea.mathChecks.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-medium text-slate-500">
                              {m.label}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full ${
                                m.status === 'good'
                                  ? 'bg-emerald-500'
                                  : m.status === 'ok'
                                  ? 'bg-amber-400'
                                  : 'bg-rose-400'
                              }`}
                            />
                          </div>
                          <p className="font-bold text-sm mt-0.5">{m.value}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{m.tip}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-emerald-50/70 p-3 border border-emerald-100">
                        <p className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                          <ThumbsUp size={12} /> What’s good
                        </p>
                        <p className="text-xs text-slate-700 mt-1">{idea.goodNote}</p>
                      </div>
                      <div className="rounded-2xl bg-amber-50/70 p-3 border border-amber-100">
                        <p className="text-[11px] font-bold text-amber-800">
                          ⚠️ Watch out
                        </p>
                        <p className="text-xs text-slate-700 mt-1">{idea.riskNote}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Amount Picker + Approve / Skip */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Pick amount:
                    </span>
                    <div className="flex gap-1.5">
                      {AMOUNTS.map((amt) => (
                        <button
                          key={amt}
                          onClick={() =>
                            setAmounts((prev) => ({ ...prev, [idea.id]: amt }))
                          }
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                            chosenDollars === amt
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          ${amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      onClick={() => onSkip(idea.id)}
                      className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <X size={16} />
                      Skip
                    </button>
                    <button
                      disabled={cantAfford}
                      onClick={() => onApprove(idea.id, chosenDollars)}
                      className="flex-1 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Check size={16} />
                      {cantAfford
                        ? 'Not enough cash'
                        : `Approve & Buy $${chosenDollars} (~${estShares} sh)`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
