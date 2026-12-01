import { Landmark, PlusCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { FidelityHolding, FidelityOrder } from '../types';

interface FidelityTabProps {
  connected: boolean;
  accountName: string;
  cash: number;
  holdings: FidelityHolding[];
  orders: FidelityOrder[];
  onAddFakeCash: () => void;
  onSellOneShare: (ticker: string) => void;
}

export function FidelityTab({
  connected,
  accountName,
  cash,
  holdings,
  orders,
  onAddFakeCash,
  onSellOneShare,
}: FidelityTabProps) {
  const stocksValue = holdings.reduce(
    (sum, h) => sum + h.shares * h.currentPrice,
    0
  );
  const costBasis = holdings.reduce((sum, h) => sum + h.shares * h.avgCost, 0);
  const totalValue = cash + stocksValue;
  const totalGain = stocksValue - costBasis;
  const gainPct = costBasis > 0 ? (totalGain / costBasis) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Simulated Fidelity Header Card */}
      <div className="rounded-3xl bg-[#1E5631] text-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Landmark size={19} />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">Fidelity (Simulated)</p>
              <p className="text-[11px] text-emerald-100">{accountName}</p>
            </div>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-400/20 text-emerald-100">
            {connected ? '● Connected' : 'Paused'}
          </span>
        </div>

        <div>
          <p className="text-xs text-emerald-100">Total Account Value</p>
          <p className="text-3xl font-bold tracking-tight mt-0.5">
            ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-200">
              {totalGain >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {totalGain >= 0 ? '+' : ''}${totalGain.toFixed(2)} ({gainPct.toFixed(1)}%)
            </span>
            <span className="text-emerald-100/80">•</span>
            <span className="text-emerald-100">
              Cash: <b>${cash.toFixed(2)}</b>
            </span>
          </div>
        </div>

        {/* Simple visual growth curve */}
        <svg viewBox="0 0 300 54" className="w-full h-12 opacity-85">
          <defs>
            <linearGradient id="fidGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 44 Q 45 40, 85 33 T 165 26 T 240 16 T 300 8 L 300 54 L 0 54 Z"
            fill="url(#fidGrad)"
          />
          <path
            d="M0 44 Q 45 40, 85 33 T 165 26 T 240 16 T 300 8"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        <button
          onClick={onAddFakeCash}
          className="w-full py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <PlusCircle size={15} />
          Add $500 Test Cash
        </button>
      </div>

      {/* Holdings */}
      <div className="card-soft p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base">Stocks You Own</h3>
          <span className="text-xs text-slate-500 font-medium">
            ${stocksValue.toFixed(2)} invested
          </span>
        </div>

        {holdings.length === 0 ? (
          <p className="text-xs text-slate-500 py-3 text-center">
            No stocks yet. Approve an idea in <b>For You</b>!
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {holdings.map((h) => {
              const val = h.shares * h.currentPrice;
              const diff = val - h.shares * h.avgCost;
              return (
                <div
                  key={h.ticker}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                      {h.emoji}
                    </div>
                    <div>
                      <p className="font-bold text-sm">
                        {h.company}{' '}
                        <span className="text-xs text-slate-400 font-semibold">
                          {h.ticker}
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {h.shares.toFixed(3)} shares @ ${h.currentPrice.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2.5">
                    <div>
                      <p className="font-bold text-sm">${val.toFixed(2)}</p>
                      <p
                        className={`text-[11px] font-semibold ${
                          diff >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {diff >= 0 ? '+' : ''}${diff.toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => onSellOneShare(h.ticker)}
                      title="Sell position"
                      className="text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 transition cursor-pointer"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="card-soft p-5 space-y-3">
        <h3 className="font-bold text-base">Recent Orders</h3>
        {orders.length === 0 ? (
          <p className="text-xs text-slate-500">No trades yet.</p>
        ) : (
          <div className="space-y-2.5">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="rounded-2xl bg-slate-50 p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{ord.emoji}</span>
                  <div>
                    <p className="text-xs font-bold">
                      {ord.side === 'BUY' ? 'Bought' : 'Sold'} {ord.company} ({ord.ticker})
                    </p>
                    <p className="text-[11px] text-slate-500">{ord.reason}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold">${ord.dollars.toFixed(2)}</p>
                  <p className="text-[10px] text-slate-400">{ord.timeLabel}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
