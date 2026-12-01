import { ActivitySignal, AppState, DataSource, DataSourceId, InvestmentIdea, MathCheck } from '../types';

export interface CompanyTemplate {
  ticker: string;
  company: string;
  emoji: string;
  price: number;
  changePct: number;
  baseScore: number;
  category: string;
  keywords: string[];
  pills: string[];
  mathChecks: MathCheck[];
  goodNote: string;
  riskNote: string;
}

export const COMPANY_UNIVERSE: CompanyTemplate[] = [
  {
    ticker: 'NKE',
    company: 'Nike',
    emoji: '👟',
    price: 78.4,
    changePct: 1.6,
    baseScore: 84,
    category: 'Everyday Brands',
    keywords: ['nike', 'shoe', 'shoes', 'sneaker', 'sneakers', 'running', 'pegasus', 'jordan'],
    pills: ['Top Brand', 'Makes Profit', 'Fair Price'],
    mathChecks: [
      { label: 'Stock Price', value: '$78.40', status: 'good', tip: 'Cheaper than last year' },
      { label: 'Sales Growth', value: '+4% / yr', status: 'ok', tip: 'Steady, not super fast' },
      { label: 'Profit Kept', value: '$11 per $100', status: 'good', tip: 'Keeps healthy cash' },
      { label: 'Debt Check', value: 'Low Debt', status: 'good', tip: 'Has more cash than short bills' },
    ],
    goodNote: 'Kids and athletes still love wearing Nike every day.',
    riskNote: 'New shoe brands like Hoka and On are fighting for buyers.',
  },
  {
    ticker: 'GRMN',
    company: 'Garmin',
    emoji: '⌚',
    price: 212.5,
    changePct: 2.3,
    baseScore: 91,
    category: 'Healthy Living',
    keywords: ['garmin', 'watch', 'smartwatch', 'gps', 'forerunner', 'fitness'],
    pills: ['Growing Fast', 'Zero Debt', 'Loyal Fans'],
    mathChecks: [
      { label: 'Stock Price', value: '$212.50', status: 'ok', tip: 'Up a lot, priced fairly' },
      { label: 'Sales Growth', value: '+18% / yr', status: 'good', tip: 'Lots more people buying' },
      { label: 'Profit Kept', value: '$23 per $100', status: 'good', tip: 'Keeps lots of profit' },
      { label: 'Debt Check', value: 'No Debt', status: 'good', tip: 'Owes $0 in long-term debt' },
    ],
    goodNote: 'Runners and hikers love the long battery life.',
    riskNote: 'Apple Watch is always a tough rival.',
  },
  {
    ticker: 'SPOT',
    company: 'Spotify',
    emoji: '🎧',
    price: 468.2,
    changePct: 1.9,
    baseScore: 88,
    category: 'Cool Tech',
    keywords: ['spotify', 'music', 'podcast', 'podcasts', 'playlist', 'songs'],
    pills: ['Daily Habit', 'Growing Fast', 'Popular'],
    mathChecks: [
      { label: 'Stock Price', value: '$468.20', status: 'watch', tip: 'Price jumped a lot recently' },
      { label: 'Sales Growth', value: '+19% / yr', status: 'good', tip: 'More paid listeners every month' },
      { label: 'Profit Kept', value: '$9 per $100', status: 'good', tip: 'Finally making solid profit' },
      { label: 'Debt Check', value: 'Safe Cash', status: 'good', tip: 'Plenty of cash in the bank' },
    ],
    goodNote: 'Once you build playlists, it is hard to switch away.',
    riskNote: 'Music labels charge high fees to play songs.',
  },
  {
    ticker: 'DUOL',
    company: 'Duolingo',
    emoji: '🦉',
    price: 334.0,
    changePct: 3.1,
    baseScore: 89,
    category: 'Cool Tech',
    keywords: ['duolingo', 'language', 'spanish', 'french', 'streak', 'owl'],
    pills: ['Super Sticky', 'Fast Growth', 'Safe Cash'],
    mathChecks: [
      { label: 'Stock Price', value: '$334.00', status: 'watch', tip: 'Priced high because it grows fast' },
      { label: 'Sales Growth', value: '+40% / yr', status: 'good', tip: 'Growing super fast!' },
      { label: 'Profit Kept', value: '$12 per $100', status: 'good', tip: 'Making real money now' },
      { label: 'Debt Check', value: 'No Debt', status: 'good', tip: 'Very clean balance sheet' },
    ],
    goodNote: 'Streaks keep millions of learners opening the app daily.',
    riskNote: 'AI translators could make learning languages less urgent.',
  },
  {
    ticker: 'CMG',
    company: 'Chipotle',
    emoji: '🌯',
    price: 61.8,
    changePct: 0.9,
    baseScore: 86,
    category: 'Everyday Brands',
    keywords: ['chipotle', 'burrito', 'bowl', 'tacos', 'lunch', 'dinner'],
    pills: ['Busy Lines', 'Strong Profit', 'Clean Cash'],
    mathChecks: [
      { label: 'Stock Price', value: '$61.80', status: 'ok', tip: 'Normal price for a strong brand' },
      { label: 'Sales Growth', value: '+14% / yr', status: 'good', tip: 'Opening lots of new stores' },
      { label: 'Profit Kept', value: '$13 per $100', status: 'good', tip: 'Great profit for a restaurant' },
      { label: 'Debt Check', value: 'Low Debt', status: 'good', tip: 'Healthy cash pile' },
    ],
    goodNote: 'Simple menu makes lines move fast and keeps food fresh.',
    riskNote: 'Avocado and beef prices can jump and squeeze profits.',
  },
  {
    ticker: 'CELH',
    company: 'Celsius',
    emoji: '⚡',
    price: 31.4,
    changePct: 2.8,
    baseScore: 80,
    category: 'Healthy Living',
    keywords: ['celsius', 'energy', 'drink', 'workout', 'gym', 'preworkout'],
    pills: ['Seen Everywhere', 'Fast Growth', 'Good Price'],
    mathChecks: [
      { label: 'Stock Price', value: '$31.40', status: 'good', tip: 'Down from highs — cheaper entry' },
      { label: 'Sales Growth', value: '+22% / yr', status: 'good', tip: 'Taking shelf space in stores' },
      { label: 'Profit Kept', value: '$15 per $100', status: 'good', tip: 'Strong profit per can' },
      { label: 'Debt Check', value: 'No Debt', status: 'good', tip: 'Lots of cash on hand' },
    ],
    goodNote: 'Super popular with students and gym-goers.',
    riskNote: 'Lots of copycat energy drinks are showing up.',
  },
  {
    ticker: 'AAPL',
    company: 'Apple',
    emoji: '🍎',
    price: 234.5,
    changePct: 0.7,
    baseScore: 90,
    category: 'Cool Tech',
    keywords: ['apple', 'iphone', 'mac', 'macbook', 'airpods', 'ipad', 'ios'],
    pills: ['You Use It', 'Huge Cash', 'Trusted'],
    mathChecks: [
      { label: 'Stock Price', value: '$234.50', status: 'ok', tip: 'Fair price for a giant' },
      { label: 'Sales Growth', value: '+6% / yr', status: 'ok', tip: 'Steady growth from services' },
      { label: 'Profit Kept', value: '$25 per $100', status: 'good', tip: 'Profit machine' },
      { label: 'Debt Check', value: 'Safe Cash', status: 'good', tip: 'Tons of cash in reserve' },
    ],
    goodNote: 'Your iPhone, Mac, and AirPods all work together smoothly.',
    riskNote: 'Phone upgrades are slower since old iPhones still work well.',
  },
  {
    ticker: 'COST',
    company: 'Costco',
    emoji: '🛒',
    price: 924.0,
    changePct: 0.5,
    baseScore: 87,
    category: 'Everyday Brands',
    keywords: ['costco', 'kirkland', 'groceries', 'bulk', 'shopping'],
    pills: ['Loyal Shoppers', 'Steady', 'Safe'],
    mathChecks: [
      { label: 'Stock Price', value: '$924.00', status: 'watch', tip: 'Expensive stock tag, very steady' },
      { label: 'Sales Growth', value: '+8% / yr', status: 'good', tip: 'People renew memberships 93% of the time' },
      { label: 'Profit Kept', value: '$3 per $100', status: 'ok', tip: 'Keeps prices super low on purpose' },
      { label: 'Debt Check', value: 'Safe Cash', status: 'good', tip: 'More cash than debt' },
    ],
    goodNote: 'Membership fees bring steady money every single year.',
    riskNote: 'Stock price is already pretty pricey.',
  },
  {
    ticker: 'NFLX',
    company: 'Netflix',
    emoji: '🎬',
    price: 882.0,
    changePct: 1.2,
    baseScore: 85,
    category: 'Cool Tech',
    keywords: ['netflix', 'movie', 'show', 'tv', 'stream', 'streaming'],
    pills: ['Watched Daily', 'Profitable', 'Leader'],
    mathChecks: [
      { label: 'Stock Price', value: '$882.00', status: 'ok', tip: 'High price, strong momentum' },
      { label: 'Sales Growth', value: '+15% / yr', status: 'good', tip: 'Ad plan brought new viewers' },
      { label: 'Profit Kept', value: '$22 per $100', status: 'good', tip: 'Great profit margins' },
      { label: 'Debt Check', value: 'Manageable', status: 'ok', tip: 'Paying down older debt' },
    ],
    goodNote: 'Most families keep Netflix even when cutting other apps.',
    riskNote: 'Making hit shows costs billions of dollars.',
  },
  {
    ticker: 'SBUX',
    company: 'Starbucks',
    emoji: '☕',
    price: 99.2,
    changePct: -0.4,
    baseScore: 76,
    category: 'Everyday Brands',
    keywords: ['starbucks', 'coffee', 'latte', 'matcha', 'cafe'],
    pills: ['Daily Habit', 'Fix-Up Mode', 'Famous'],
    mathChecks: [
      { label: 'Stock Price', value: '$99.20', status: 'good', tip: 'Reasonable price during turnaround' },
      { label: 'Sales Growth', value: '+2% / yr', status: 'watch', tip: 'Traffic slowed down a bit' },
      { label: 'Profit Kept', value: '$10 per $100', status: 'ok', tip: 'Still profitable' },
      { label: 'Debt Check', value: 'Medium Debt', status: 'watch', tip: 'Carries store lease debt' },
    ],
    goodNote: 'Millions of people grab coffee there every morning.',
    riskNote: 'Drinks got pricey and wait times frustrated buyers.',
  },
];

export const INITIAL_SOURCES: DataSource[] = [
  {
    id: 'apple',
    name: 'Apple Devices',
    shortDesc: 'iPhone & Mac top apps',
    examples: 'Screen Time • Top daily apps',
    connected: true,
  },
  {
    id: 'retail',
    name: 'Shopping & Bank',
    shortDesc: 'Stores & brands you buy',
    examples: 'Nike • Chipotle • Card buys',
    connected: true,
  },
  {
    id: 'finance',
    name: 'Yahoo Finance',
    shortDesc: 'Prices & simple numbers',
    examples: 'Stock price • Sales • Debt',
    connected: true,
  },
  {
    id: 'ai',
    name: 'AI Chats',
    shortDesc: 'Products you ask Claude about',
    examples: 'Claude • ChatGPT product chats',
    connected: true,
  },
];

export const INITIAL_SIGNALS: ActivitySignal[] = [
  {
    id: 'sig-1',
    source: 'ai',
    appLabel: 'Claude Chat',
    summary: 'You asked Claude 4 times about Garmin running watches',
    timeAgo: '18m ago',
    ticker: 'GRMN',
  },
  {
    id: 'sig-2',
    source: 'retail',
    appLabel: 'Nike App + Card',
    summary: 'Bought Nike Pegasus shoes ($138) + checked Nike app 3x',
    timeAgo: '2h ago',
    ticker: 'NKE',
  },
  {
    id: 'sig-3',
    source: 'apple',
    appLabel: 'iPhone & Mac',
    summary: 'Spotify was your #1 used app this week (14 hrs)',
    timeAgo: 'Today',
    ticker: 'SPOT',
  },
  {
    id: 'sig-4',
    source: 'retail',
    appLabel: 'Bank Card',
    summary: 'Ordered Chipotle 3 times this week ($48 total)',
    timeAgo: 'Yesterday',
    ticker: 'CMG',
  },
  {
    id: 'sig-5',
    source: 'finance',
    appLabel: 'Yahoo Finance',
    summary: 'Duolingo (DUOL) sales jumped +40% this year',
    timeAgo: 'Yesterday',
    ticker: 'DUOL',
  },
];

function buildIdeaFromTemplate(
  tpl: CompanyTemplate,
  whyPicked: string,
  sourcesUsed: DataSourceId[],
  thesisText: string,
  thesisTags: string[],
  idSuffix: string
): InvestmentIdea {
  const thesisMatch =
    thesisTags.includes(tpl.category) ||
    (thesisText.trim().length > 2 &&
      (tpl.company.toLowerCase().includes(thesisText.toLowerCase()) ||
        tpl.category.toLowerCase().includes(thesisText.toLowerCase())))
      ? `Fits "${thesisTags.includes(tpl.category) ? tpl.category : 'Your Plan'}"`
      : undefined;

  return {
    id: `idea-${tpl.ticker}-${idSuffix}`,
    ticker: tpl.ticker,
    company: tpl.company,
    emoji: tpl.emoji,
    price: tpl.price,
    changePct: tpl.changePct,
    score: Math.min(98, tpl.baseScore + (thesisMatch ? 4 : 0)),
    whyPicked,
    sourcesUsed,
    pills: tpl.pills,
    mathChecks: tpl.mathChecks,
    goodNote: tpl.goodNote,
    riskNote: tpl.riskNote,
    thesisMatch,
    status: 'pending',
    category: tpl.category,
  };
}

export function createInitialIdeas(thesisText: string, thesisTags: string[]): InvestmentIdea[] {
  const grmn = COMPANY_UNIVERSE.find((c) => c.ticker === 'GRMN')!;
  const nke = COMPANY_UNIVERSE.find((c) => c.ticker === 'NKE')!;
  const spot = COMPANY_UNIVERSE.find((c) => c.ticker === 'SPOT')!;

  return [
    buildIdeaFromTemplate(
      grmn,
      'You asked Claude about Garmin watches 4 times this week.',
      ['ai', 'finance'],
      thesisText,
      thesisTags,
      'init1'
    ),
    buildIdeaFromTemplate(
      nke,
      'You bought Nike shoes ($138) and opened the Nike app 3 times.',
      ['retail', 'apple', 'finance'],
      thesisText,
      thesisTags,
      'init2'
    ),
    buildIdeaFromTemplate(
      spot,
      'Spotify is your #1 app on iPhone & Mac (14 hours this week).',
      ['apple', 'finance'],
      thesisText,
      thesisTags,
      'init3'
    ),
  ];
}

export const INITIAL_STATE: AppState = {
  onboardingDone: false,
  fidelityConnected: true,
  fidelityAccount: 'Fidelity Individual •••• 4821',
  fidelityCash: 2500.0,
  holdings: [
    {
      ticker: 'AAPL',
      company: 'Apple',
      emoji: '🍎',
      shares: 3.0,
      avgCost: 215.0,
      currentPrice: 234.5,
    },
    {
      ticker: 'COST',
      company: 'Costco',
      emoji: '🛒',
      shares: 0.5,
      avgCost: 870.0,
      currentPrice: 924.0,
    },
  ],
  orders: [
    {
      id: 'ord-1',
      ticker: 'AAPL',
      company: 'Apple',
      emoji: '🍎',
      side: 'BUY',
      dollars: 645.0,
      shares: 3.0,
      price: 215.0,
      timeLabel: 'Last week',
      reason: 'Used MacBook & iPhone 6+ hrs/day',
    },
  ],
  thesisText: '',
  thesisTags: ['Everyday Brands', 'Cool Tech'],
  sources: INITIAL_SOURCES,
  signals: INITIAL_SIGNALS,
  ideas: createInitialIdeas('', ['Everyday Brands', 'Cool Tech']),
};

export const PRESET_MOMENTS = [
  {
    label: '🦉 Asked Claude about Duolingo',
    text: 'I asked Claude how Duolingo makes money and practiced Spanish 10 days straight',
  },
  {
    label: '⚡ Bought Celsius at the store',
    text: 'Bought 2 cans of Celsius energy drink on my bank card after the gym',
  },
  {
    label: '🌯 Ordered Chipotle 3x',
    text: 'Bought Chipotle burrito bowls 3 times this week',
  },
  {
    label: '🎬 Binged Netflix on Mac',
    text: 'Watched Netflix 9 hours on my MacBook this weekend',
  },
];

export function analyzeBehaviorSignal(
  rawText: string,
  sources: DataSource[],
  thesisText: string,
  thesisTags: string[]
): {
  ok: boolean;
  message: string;
  signal?: ActivitySignal;
  idea?: InvestmentIdea;
} {
  const text = rawText.trim();
  const lower = text.toLowerCase();

  if (!text) {
    return { ok: false, message: 'Type something you used, bought, or asked AI about.' };
  }

  // Detect which source saw it
  let detectedSource: DataSourceId = 'apple';
  let appLabel = 'iPhone & Mac';
  if (lower.includes('claude') || lower.includes('chatgpt') || lower.includes('asked') || lower.includes('ai')) {
    detectedSource = 'ai';
    appLabel = 'Claude Chat';
  } else if (
    lower.includes('bought') ||
    lower.includes('buy') ||
    lower.includes('ordered') ||
    lower.includes('card') ||
    lower.includes('store') ||
    lower.includes('shop') ||
    lower.includes('$')
  ) {
    detectedSource = 'retail';
    appLabel = 'Bank & Shopping';
  } else if (lower.includes('yahoo') || lower.includes('stock') || lower.includes('price')) {
    detectedSource = 'finance';
    appLabel = 'Yahoo Finance';
  }

  const sourceObj = sources.find((s) => s.id === detectedSource);
  if (sourceObj && !sourceObj.connected) {
    return {
      ok: false,
      message: `${sourceObj.name} is turned off. Turn it on in Setup to track this.`,
    };
  }

  // Match company
  const matched = COMPANY_UNIVERSE.find(
    (c) =>
      c.ticker.toLowerCase() === lower ||
      c.company.toLowerCase() === lower ||
      c.keywords.some((kw) => lower.includes(kw))
  );

  if (!matched) {
    return {
      ok: false,
      message:
        'Could not match a public stock yet. Try Nike, Garmin, Duolingo, Celsius, Spotify, Chipotle, Netflix, or Starbucks!',
    };
  }

  const nowId = `${Date.now()}`;
  const signal: ActivitySignal = {
    id: `sig-${nowId}`,
    source: detectedSource,
    appLabel,
    summary: text,
    timeAgo: 'Just now',
    ticker: matched.ticker,
  };

  const sourcesUsed: DataSourceId[] =
    detectedSource === 'finance' ? ['finance'] : [detectedSource, 'finance'];

  const idea = buildIdeaFromTemplate(
    matched,
    `Spotted on ${appLabel}: "${text}"`,
    sourcesUsed,
    thesisText,
    thesisTags,
    nowId
  );

  return {
    ok: true,
    message: `Spotted ${matched.company} (${matched.ticker}) and finished simple research!`,
    signal,
    idea,
  };
}
