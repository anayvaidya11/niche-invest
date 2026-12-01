import { useState } from 'react';
import { ArrowRight, Check, Landmark, Sparkles } from 'lucide-react';
import { DataSource, DataSourceId } from '../types';
import { SourceIcon, sourceBgClass } from './SourceIcon';

interface OnboardingProps {
  sources: DataSource[];
  thesisText: string;
  thesisTags: string[];
  onToggleSource: (id: DataSourceId) => void;
  onFinish: (thesisText: string, thesisTags: string[]) => void;
}

const THESIS_CHIPS = ['Everyday Brands', 'Cool Tech', 'Healthy Living', 'Food & Drinks'];

export function OnboardingWizard({
  sources,
  thesisText: initialText,
  thesisTags: initialTags,
  onToggleSource,
  onFinish,
}: OnboardingProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fidelityLinked, setFidelityLinked] = useState(false);
  const [thesisText, setThesisText] = useState(initialText);
  const [thesisTags, setThesisTags] = useState<string[]>(initialTags);

  const toggleTag = (tag: string) => {
    setThesisTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F6F8F7]">
      <div className="w-full max-w-md card-soft p-7">
        {/* Progress Dots */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
              N
            </div>
            <div>
              <p className="font-bold text-sm leading-none">NicheInvest</p>
              <p className="text-[11px] text-emerald-700 font-medium">Invest Unique</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className={`h-2 rounded-full transition-all ${
                  dot === step
                    ? 'w-6 bg-emerald-600'
                    : dot < step
                    ? 'w-2 bg-emerald-300'
                    : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-white px-2.5 py-1 rounded-full mb-3">
                <Sparkles size={13} />
                Warren Buffett Rule
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Invest in what you see every day.
              </h1>
              <p className="text-sm text-slate-600 mt-2">
                We watch the apps, brands, and AI chats you already use — then ask before buying.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-slate-50">
                <div className="text-xl mb-1">👀</div>
                <p className="text-xs font-semibold">Spot Habits</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50">
                <div className="text-xl mb-1">🧮</div>
                <p className="text-xs font-semibold">Simple Math</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50">
                <div className="text-xl mb-1">👍</div>
                <p className="text-xs font-semibold">You Approve</p>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              Get Started
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Step 2: Simulated Fidelity Connection */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold">Connect your brokerage</h2>
              <p className="text-sm text-slate-500 mt-1">
                Simulated Fidelity account so you can test real-looking trades safely.
              </p>
            </div>

            <div
              className={`rounded-2xl p-5 border-2 transition ${
                fidelityLinked
                  ? 'border-emerald-500 bg-emerald-50/50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center">
                    <Landmark size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-base">Fidelity (Simulated)</p>
                    <p className="text-xs text-slate-500">Individual •••• 4821</p>
                  </div>
                </div>
                {fidelityLinked && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                    <Check size={13} /> Linked
                  </span>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
                <span className="text-slate-500">Cash ready to invest</span>
                <span className="font-bold text-slate-900">$2,500.00</span>
              </div>
            </div>

            {!fidelityLinked ? (
              <button
                onClick={() => setFidelityLinked(true)}
                className="w-full py-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#256628] text-white font-semibold transition cursor-pointer"
              >
                Connect Simulated Fidelity
              </button>
            ) : (
              <button
                onClick={() => setStep(3)}
                className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                Next: Connect Apps
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        )}

        {/* Step 3: Live Activity Permissions */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold">Let NicheInvest look around</h2>
              <p className="text-sm text-slate-500 mt-1">
                Pick what we can watch. You can turn any off later.
              </p>
            </div>

            <div className="space-y-2.5">
              {sources.map((src) => (
                <button
                  key={src.id}
                  onClick={() => onToggleSource(src.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border flex items-center justify-between transition cursor-pointer ${
                    src.connected
                      ? 'border-emerald-500 bg-emerald-50/40'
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
                      <p className="text-xs text-slate-500">{src.shortDesc}</p>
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

            <button
              onClick={() => setStep(4)}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              Next: Your Plan
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Step 4: Optional Investment Thesis */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Your money plan</h2>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  Optional
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1">
                Pick what you like, or write a quick rule.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {THESIS_CHIPS.map((tag) => {
                const active = thesisTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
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
              onChange={(e) => setThesisText(e.target.value)}
              placeholder='Example: "Only pick companies I actually use"'
              className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
            />

            <div className="flex gap-2.5">
              <button
                onClick={() => onFinish('', [])}
                className="w-1/3 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition cursor-pointer"
              >
                Skip
              </button>
              <button
                onClick={() => onFinish(thesisText, thesisTags)}
                className="w-2/3 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                Start NicheInvest
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
