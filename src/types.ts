export type DataSourceId = 'apple' | 'retail' | 'finance' | 'ai';

export interface DataSource {
  id: DataSourceId;
  name: string;
  shortDesc: string;
  examples: string;
  connected: boolean;
}

export interface ActivitySignal {
  id: string;
  source: DataSourceId;
  appLabel: string;
  summary: string;
  timeAgo: string;
  ticker: string;
}

export interface MathCheck {
  label: string;
  value: string;
  status: 'good' | 'ok' | 'watch';
  tip: string;
}

export interface InvestmentIdea {
  id: string;
  ticker: string;
  company: string;
  emoji: string;
  price: number;
  changePct: number;
  score: number;
  whyPicked: string;
  sourcesUsed: DataSourceId[];
  pills: string[];
  mathChecks: MathCheck[];
  goodNote: string;
  riskNote: string;
  thesisMatch?: string;
  status: 'pending' | 'approved' | 'skipped';
  category: string;
}

export interface FidelityHolding {
  ticker: string;
  company: string;
  emoji: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
}

export interface FidelityOrder {
  id: string;
  ticker: string;
  company: string;
  emoji: string;
  side: 'BUY' | 'SELL';
  dollars: number;
  shares: number;
  price: number;
  timeLabel: string;
  reason: string;
}

export interface AppState {
  onboardingDone: boolean;
  fidelityConnected: boolean;
  fidelityAccount: string;
  fidelityCash: number;
  holdings: FidelityHolding[];
  orders: FidelityOrder[];
  thesisText: string;
  thesisTags: string[];
  sources: DataSource[];
  signals: ActivitySignal[];
  ideas: InvestmentIdea[];
}
