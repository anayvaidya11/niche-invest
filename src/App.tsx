import { useEffect, useState } from 'react';
import { Activity, CheckCircle2, Landmark, Settings, Sparkles } from 'lucide-react';
import { AppState, DataSourceId } from './types';
import { analyzeBehaviorSignal, INITIAL_STATE } from './data/mockUniverse';
import { OnboardingWizard } from './components/OnboardingWizard';
import { ForYouTab } from './components/ForYouTab';
import { ActivityTab } from './components/ActivityTab';
import { FidelityTab } from './components/FidelityTab';
import { SetupTab } from './components/SetupTab';

const STORAGE_KEY = 'nicheinvest_state_v1';

type TabId = 'foryou' | 'activity' | 'fidelity' | 'setup';

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    return JSON.parse(raw) as AppState;
  } catch {
    return INITIAL_STATE;
  }
}

export function App() {
  const [state, setState] = useState<AppState>(loadState);
  const [tab, setTab] = useState<TabId>('foryou');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const toggleSource = (id: DataSourceId) => {
    setState((prev) => ({
      ...prev,
      sources: prev.sources.map((s) =>
        s.id === id ? { ...s, connected: !s.connected } : s
      ),
    }));
  };

  const finishOnboarding = (thesisText: string, thesisTags: string[]) => {
    setState((prev) => ({
      ...prev,
      onboardingDone: true,
      thesisText,
      thesisTags,
      ideas: prev.ideas.map((idea) => {
        const matchesTag = thesisTags.includes(idea.category);
        const matchesText =
          thesisText.trim().length > 2 &&
          (idea.company.toLowerCase().includes(thesisText.toLowerCase()) ||
            idea.category.toLowerCase().includes(thesisText.toLowerCase()));
        return {
          ...idea,
          thesisMatch:
            matchesTag || matchesText
              ? `Fits "${matchesTag ? idea.category : 'Your Plan'}"`
              : undefined,
        };
      }),
    }));
  };

  const handleApprove = (ideaId: string, dollars: number) => {
    setState((prev) => {
      const idea = prev.ideas.find((i) => i.id === ideaId);
      if (!idea || dollars > prev.fidelityCash) return prev;

      const sharesBought = dollars / idea.price;
      const existing = prev.holdings.find((h) => h.ticker === idea.ticker);

      const nextHoldings = existing
        ? prev.holdings.map((h) => {
            if (h.ticker !== idea.ticker) return h;
            const totalShares = h.shares + sharesBought;
            const totalCost = h.shares * h.avgCost + dollars;
            return {
              ...h,
              shares: totalShares,
              avgCost: totalCost / totalShares,
              currentPrice: idea.price,
            };
          })
        : [
            {
              ticker: idea.ticker,
              company: idea.company,
              emoji: idea.emoji,
              shares: sharesBought,
              avgCost: idea.price,
              currentPrice: idea.price,
            },
            ...prev.holdings,
          ];

      const nextOrder = {
        id: `ord-${Date.now()}`,
        ticker: idea.ticker,
        company: idea.company,
        emoji: idea.emoji,
        side: 'BUY' as const,
        dollars,
        shares: sharesBought,
        price: idea.price,
        timeLabel: 'Just now',
        reason: idea.whyPicked,
      };

      return {
        ...prev,
        fidelityCash: prev.fidelityCash - dollars,
        holdings: nextHoldings,
        orders: [nextOrder, ...prev.orders],
        ideas: prev.ideas.map((i) =>
          i.id === ideaId ? { ...i, status: 'approved' } : i
        ),
      };
    });
    showToast(`Bought $${dollars} in your simulated Fidelity account!`);
  };

  const handleSkip = (ideaId: string) => {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.map((i) =>
        i.id === ideaId ? { ...i, status: 'skipped' } : i
      ),
    }));
  };

  const handleSimulateMoment = (text: string) => {
    const res = analyzeBehaviorSignal(
      text,
      state.sources,
      state.thesisText,
      state.thesisTags
    );
    if (!res.ok || !res.signal || !res.idea) {
      return { ok: false, message: res.message };
    }
    setState((prev) => ({
      ...prev,
      signals: [res.signal!, ...prev.signals],
      ideas: [res.idea!, ...prev.ideas],
    }));
    return { ok: true, message: res.message };
  };

  const handleAddFakeCash = () => {
    setState((prev) => ({
      ...prev,
      fidelityCash: prev.fidelityCash + 500,
    }));
    showToast('Added $500 test cash to Fidelity');
  };

  const handleSellPosition = (ticker: string) => {
    setState((prev) => {
      const target = prev.holdings.find((h) => h.ticker === ticker);
      if (!target) return prev;
      const proceeds = target.shares * target.currentPrice;
      const order = {
        id: `ord-${Date.now()}`,
        ticker: target.ticker,
        company: target.company,
        emoji: target.emoji,
        side: 'SELL' as const,
        dollars: proceeds,
        shares: target.shares,
        price: target.currentPrice,
        timeLabel: 'Just now',
        reason: 'Sold from Fidelity page',
      };
      return {
        ...prev,
        fidelityCash: prev.fidelityCash + proceeds,
        holdings: prev.holdings.filter((h) => h.ticker !== ticker),
        orders: [order, ...prev.orders],
      };
    });
    showToast(`Sold ${ticker} into Fidelity cash`);
  };

  if (!state.onboardingDone) {
    return (
      <OnboardingWizard
        sources={state.sources}
        thesisText={state.thesisText}
        thesisTags={state.thesisTags}
        onToggleSource={toggleSource}
        onFinish={finishOnboarding}
      />
    );
  }

  const connectedSet = new Set(
    state.sources.filter((s) => s.connected).map((s) => s.id)
  );
  const activeIdeas = state.ideas.filter((idea) => {
    const triggers = idea.sourcesUsed.filter((s) => s !== 'finance');
    return triggers.length === 0
      ? connectedSet.has('finance')
      : triggers.some((s) => connectedSet.has(s));
  });
  const pendingCount = activeIdeas.filter((i) => i.status === 'pending').length;
  const connectedCount = connectedSet.size;

  return (
    <div className="min-h-screen bg-[#F6F8F7] pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-[#F6F8F7]/90 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-base shadow-xs">
              N
            </div>
            <div>
              <h1 className="font-bold text-base leading-none">NicheInvest</h1>
              <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                Invest Unique
              </p>
            </div>
          </div>

          <button
            onClick={() => setTab('fidelity')}
            className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold flex items-center gap-1.5 hover:border-emerald-400 transition cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#2E7D32]" />
            Fidelity • ${state.fidelityCash.toFixed(0)}
          </button>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-30 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 pt-4">
        {tab === 'foryou' && (
          <ForYouTab
            ideas={activeIdeas}
            fidelityCash={state.fidelityCash}
            connectedCount={connectedCount}
            onApprove={handleApprove}
            onSkip={handleSkip}
            onSimulateMoment={handleSimulateMoment}
          />
        )}
        {tab === 'activity' && (
          <ActivityTab
            signals={state.signals}
            sources={state.sources}
            onSimulateMoment={handleSimulateMoment}
            onGoToForYou={() => setTab('foryou')}
          />
        )}
        {tab === 'fidelity' && (
          <FidelityTab
            connected={state.fidelityConnected}
            accountName={state.fidelityAccount}
            cash={state.fidelityCash}
            holdings={state.holdings}
            orders={state.orders}
            onAddFakeCash={handleAddFakeCash}
            onSellOneShare={handleSellPosition}
          />
        )}
        {tab === 'setup' && (
          <SetupTab
            sources={state.sources}
            thesisText={state.thesisText}
            thesisTags={state.thesisTags}
            onToggleSource={toggleSource}
            onUpdateThesis={(text, tags) =>
              setState((prev) => ({
                ...prev,
                thesisText: text,
                thesisTags: tags,
              }))
            }
            onReplayOnboarding={() =>
              setState((prev) => ({ ...prev, onboardingDone: false }))
            }
            onResetDemo={() => {
              localStorage.removeItem(STORAGE_KEY);
              setState(INITIAL_STATE);
            }}
          />
        )}
      </main>

      {/* Bottom Tab Bar */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-20">
        <div className="max-w-xl mx-auto px-2 py-2 grid grid-cols-4 gap-1">
          <button
            onClick={() => setTab('foryou')}
            className={`py-2 rounded-2xl flex flex-col items-center gap-1 text-[11px] font-bold transition cursor-pointer relative ${
              tab === 'foryou' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500'
            }`}
          >
            <Sparkles size={19} />
            <span>For You</span>
            {pendingCount > 0 && (
              <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setTab('activity')}
            className={`py-2 rounded-2xl flex flex-col items-center gap-1 text-[11px] font-bold transition cursor-pointer ${
              tab === 'activity' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500'
            }`}
          >
            <Activity size={19} />
            <span>Radar</span>
          </button>

          <button
            onClick={() => setTab('fidelity')}
            className={`py-2 rounded-2xl flex flex-col items-center gap-1 text-[11px] font-bold transition cursor-pointer ${
              tab === 'fidelity' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500'
            }`}
          >
            <Landmark size={19} />
            <span>Fidelity</span>
          </button>

          <button
            onClick={() => setTab('setup')}
            className={`py-2 rounded-2xl flex flex-col items-center gap-1 text-[11px] font-bold transition cursor-pointer ${
              tab === 'setup' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500'
            }`}
          >
            <Settings size={19} />
            <span>Setup</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
