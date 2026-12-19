import React, { useState } from 'react';
import { AlertCircle, Calculator, Check, Copy, RotateCcw } from 'lucide-react';

export const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'INR', symbol: '₹' },
  { code: 'GBP', symbol: '£' },
  { code: 'CAD', symbol: 'C$' },
  { code: 'AUD', symbol: 'A$' },
  { code: 'EUR', symbol: '€' },
  { code: 'AED', symbol: 'AED ' },
  { code: 'SGD', symbol: 'S$' },
  { code: 'JPY', symbol: '¥' },
] as const;

export function getCurrencySymbol(code: string): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? '$';
}

export function formatMoney(amount: number, currencyCode: string): string {
  const symbol = getCurrencySymbol(currencyCode);
  const absVal = Math.abs(amount);
  const decimals = currencyCode === 'JPY' ? 0 : 2;
  const formatted = absVal.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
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
  'w-full rounded-xl border border-[#DCE7F1] dark:border-[#1D3754] bg-[#F1F7FC]/75 dark:bg-[#0B1726] px-3.5 py-2.5 text-sm text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] transition-colors';

export const SELECT_CLASS =
  'rounded-xl border border-[#DCE7F1] dark:border-[#1D3754] bg-[#F1F7FC]/75 dark:bg-[#0B1726] px-3 py-2.5 text-sm text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] transition-colors';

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

export const CopyResultButton: React.FC<{ text: string; label?: string }> = ({
  text,
  label = 'Copy Result',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
        copied
          ? 'border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]'
          : 'border-[#DCE7F1] dark:border-[#1D3754] bg-white dark:bg-[#0B1726] text-[#075985] dark:text-[#38BDF8] hover:border-[#0284C7]'
      }`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
};

export const CalcActionButtons: React.FC<{
  onReset: () => void;
  submitLabel?: string;
  copyText?: string;
}> = ({ onReset, submitLabel = 'Calculate', copyText }) => (
  <div className="flex flex-wrap items-center gap-3 pt-2">
    <button
      type="submit"
      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#075985] hover:bg-[#0284C7] active:scale-[0.99] text-white font-display font-semibold text-sm shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
    >
      <Calculator className="w-4 h-4" />
      <span>{submitLabel}</span>
    </button>
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#DCE7F1] dark:border-[#1D3754] bg-white dark:bg-[#0B1726] hover:bg-[#F1F7FC] dark:hover:bg-[#162E4A] text-[#102A43] dark:text-slate-200 font-display font-semibold text-sm transition-colors cursor-pointer"
    >
      <RotateCcw className="w-4 h-4" />
      <span>Reset</span>
    </button>
    {copyText && <CopyResultButton text={copyText} />}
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
        ? 'bg-[#075985] text-white border-[#075985] dark:bg-[#0284C7] dark:border-[#0284C7]'
        : 'bg-[#F1F7FC] dark:bg-[#0B1726] border-[#DCE7F1] dark:border-[#1D3754]'
    }`}
  >
    <p
      className={`text-xs font-medium mb-1 ${
        highlight ? 'text-sky-100' : 'text-[#64748B] dark:text-[#94A3B8]'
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
          highlight ? 'text-[#FBBF24]' : 'text-[#64748B] dark:text-[#94A3B8]'
        }`}
      >
        {subtext}
      </p>
    )}
  </div>
);

export const EstimateDisclaimer: React.FC<{ note?: string }> = ({ note }) => (
  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed pt-3 border-t border-[#DCE7F1]/80 dark:border-[#1D3754]">
    {note ||
      'Note: Calculations are estimates based solely on your entered values and formulas. Actual carrier tariffs, taxes, customs assessments, and transit times vary by provider and destination regulations.'}
  </p>
);
