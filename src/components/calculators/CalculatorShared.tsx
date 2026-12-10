import React from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';

export const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'INR', symbol: '₹' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'AED', symbol: 'AED ' },
  { code: 'AUD', symbol: 'A$' },
  { code: 'CAD', symbol: 'C$' },
] as const;

export function getCurrencySymbol(code: string): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? '$';
}

export function formatMoney(amount: number, currencyCode: string): string {
  const symbol = getCurrencySymbol(currencyCode);
  const absVal = Math.abs(amount);
  const formatted = absVal.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return amount < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
}

export function formatNum(val: number, decimals = 2): string {
  return val.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function toCm(value: number, unit: string): number {
  switch (unit) {
    case 'm':
      return value * 100;
    case 'mm':
      return value / 10;
    case 'in':
      return value * 2.54;
    case 'ft':
      return value * 30.48;
    default:
      return value;
  }
}

export function toKg(value: number, unit: string): number {
  switch (unit) {
    case 'g':
      return value / 1000;
    case 'lb':
      return value * 0.45359237;
    case 'mt':
      return value * 1000;
    case 'oz':
      return value * 0.0283495231;
    default:
      return value;
  }
}

export const INPUT_CLASS =
  'w-full rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-[#F4F8FB]/70 dark:bg-[#081522] px-3.5 py-2.5 text-sm text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E] transition-colors';

export const SELECT_CLASS =
  'rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-[#F4F8FB]/70 dark:bg-[#081522] px-3 py-2.5 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E] transition-colors';

export const LABEL_CLASS =
  'block text-xs font-semibold text-[#102A43] dark:text-slate-200 mb-1.5';

export const CalcErrorBanner: React.FC<{ message: string | null }> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300"
    >
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      <span>{message}</span>
    </div>
  );
};

export const CalcActionButtons: React.FC<{
  onReset: () => void;
  submitLabel?: string;
}> = ({ onReset, submitLabel = 'Calculate' }) => (
  <div className="flex flex-wrap items-center gap-3 pt-2">
    <button
      type="submit"
      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D655E] active:scale-[0.99] text-white font-display font-semibold text-sm shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
    >
      <Calculator className="w-4 h-4" />
      <span>{submitLabel}</span>
    </button>
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-white dark:bg-[#081522] hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] text-[#172B3A] dark:text-slate-200 font-display font-semibold text-sm transition-colors cursor-pointer"
    >
      <RotateCcw className="w-4 h-4" />
      <span>Reset</span>
    </button>
  </div>
);

export const ResultMetricCard: React.FC<{
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
}> = ({ label, value, subtext, highlight = false }) => (
  <div
    className={`rounded-xl p-4 border ${
      highlight
        ? 'bg-[#102A43] text-white border-[#102A43] dark:bg-[#0F766E] dark:border-[#0F766E]'
        : 'bg-[#F4F8FB] dark:bg-[#081522] border-[#DCE6EE] dark:border-[#1E3A52]'
    }`}
  >
    <p
      className={`text-xs font-medium mb-1 ${
        highlight ? 'text-slate-200' : 'text-[#64748B] dark:text-[#94A3B8]'
      }`}
    >
      {label}
    </p>
    <p
      className={`font-display text-xl sm:text-2xl font-bold tabular-nums ${
        highlight ? 'text-white' : 'text-[#102A43] dark:text-white'
      }`}
    >
      {value}
    </p>
    {subtext && (
      <p
        className={`text-xs mt-1 ${
          highlight ? 'text-[#FCD34D]' : 'text-[#64748B] dark:text-[#94A3B8]'
        }`}
      >
        {subtext}
      </p>
    )}
  </div>
);

export const EstimateDisclaimer: React.FC<{ note?: string }> = ({ note }) => (
  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed pt-3 border-t border-[#DCE6EE]/80 dark:border-[#1E3A52]">
    {note ||
      'Note: Calculations are estimates based solely on your entered values and formulas. Actual carrier tariffs, taxes, customs assessments, and transit times vary by provider and destination regulations.'}
  </p>
);
