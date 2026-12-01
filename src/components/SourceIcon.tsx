import { Bot, CreditCard, LineChart, Smartphone } from 'lucide-react';
import { DataSourceId } from '../types';

export function SourceIcon({
  source,
  size = 15,
}: {
  source: DataSourceId;
  size?: number;
}) {
  switch (source) {
    case 'apple':
      return <Smartphone size={size} className="text-slate-700" />;
    case 'retail':
      return <CreditCard size={size} className="text-blue-600" />;
    case 'finance':
      return <LineChart size={size} className="text-purple-600" />;
    case 'ai':
      return <Bot size={size} className="text-amber-600" />;
  }
}

export function sourceBgClass(source: DataSourceId): string {
  switch (source) {
    case 'apple':
      return 'bg-slate-100 text-slate-700';
    case 'retail':
      return 'bg-blue-50 text-blue-700';
    case 'finance':
      return 'bg-purple-50 text-purple-700';
    case 'ai':
      return 'bg-amber-50 text-amber-700';
  }
}
