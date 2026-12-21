import React, { useState } from 'react';
import { Info } from 'lucide-react';
import {
  CURRENCIES,
  CalcActionButtons,
  CalcErrorBanner,
  EstimateDisclaimer,
  INPUT_CLASS,
  LABEL_CLASS,
  ResultMetricCard,
  SELECT_CLASS,
  formatMoney,
  formatNum,
} from './CalculatorShared';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysIso(baseIso: string, days: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatReadableDate(dt: Date): string {
  return dt.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/* -------------------------------------------------------------------------- */
/* 10. DELIVERY DATE ESTIMATOR                                                */
/* -------------------------------------------------------------------------- */
export const DeliveryDateEstimator: React.FC = () => {
  const [dispatchDate, setDispatchDate] = useState(getTodayIso());
  const [transitDays, setTransitDays] = useState('5');
  const [skipSunday, setSkipSunday] = useState(true);
  const [skipSaturday, setSkipSaturday] = useState(true);
  const [customHolidays, setCustomHolidays] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    deliveryDate: string;
    calendarDays: number;
    skippedDays: number;
    skippedList: string[];
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const days = parseInt(transitDays, 10);
    if (!dispatchDate || Number.isNaN(days) || days < 1 || days > 365) {
      setError('Select a valid dispatch date and enter transit days between 1 and 365.');
      setResult(null);
      return;
    }
    setError(null);

    const holidaySet = new Set(
      customHolidays
        .split(/[,\n]+/)
        .map((s) => s.trim())
        .filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s)),
    );

    const cursor = parseLocalDate(dispatchDate);
    let counted = 0;
    let calendarDays = 0;
    const skippedList: string[] = [];

    while (counted < days && calendarDays < 1000) {
      cursor.setDate(cursor.getDate() + 1);
      calendarDays += 1;
      const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
      const dow = cursor.getDay();
      const isSkipped =
        (skipSunday && dow === 0) ||
        (skipSaturday && dow === 6) ||
        holidaySet.has(iso);

      if (isSkipped) {
        skippedList.push(formatReadableDate(new Date(cursor)));
      } else {
        counted += 1;
      }
    }

    setResult({
      deliveryDate: formatReadableDate(cursor),
      calendarDays,
      skippedDays: skippedList.length,
      skippedList,
    });
  };

  const reset = () => {
    setDispatchDate(getTodayIso());
    setTransitDays('5');
    setSkipSunday(true);
    setSkipSaturday(true);
    setCustomHolidays('');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dde-date" className={LABEL_CLASS}>Dispatch Date</label>
          <input id="dde-date" type="date" value={dispatchDate} onChange={(e) => setDispatchDate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="dde-days" className={LABEL_CLASS}>Estimated Transit Days (Active Delivery Days)</label>
          <input id="dde-days" type="number" step="1" min="1" max="365" value={transitDays} onChange={(e) => setTransitDays(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 pt-1">
        <label className="inline-flex items-center gap-2 text-sm text-[#17113A] dark:text-slate-200 cursor-pointer">
          <input type="checkbox" checked={skipSunday} onChange={(e) => setSkipSunday(e.target.checked)} className="w-4 h-4 rounded accent-[#5B21B6]" />
          <span>Exclude Sundays</span>
        </label>
        <label className="inline-flex items-center gap-2 text-sm text-[#17113A] dark:text-slate-200 cursor-pointer">
          <input type="checkbox" checked={skipSaturday} onChange={(e) => setSkipSaturday(e.target.checked)} className="w-4 h-4 rounded accent-[#5B21B6]" />
          <span>Exclude Saturdays</span>
        </label>
      </div>

      <div>
        <label htmlFor="dde-hol" className={LABEL_CLASS}>Manual Non-Delivery / Public Holiday Dates (Optional, YYYY-MM-DD separated by commas)</label>
        <input
          id="dde-hol"
          type="text"
          value={customHolidays}
          onChange={(e) => setCustomHolidays(e.target.value)}
          placeholder="e.g., 2026-12-25, 2027-01-01"
          className={INPUT_CLASS}
        />
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Estimate Delivery Date" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ResultMetricCard label="Estimated Delivery Date" value={result.deliveryDate} subtext={`${transitDays} active transit day(s)`} highlight />
            <ResultMetricCard label="Total Calendar Span" value={`${result.calendarDays} days`} subtext="Includes non-delivery days" />
            <ResultMetricCard label="Non-Delivery Days Skipped" value={`${result.skippedDays} days`} subtext="Weekends & manual holidays" />
          </div>
          {result.skippedList.length > 0 && (
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] bg-[#FAF8FF] dark:bg-[#100722] rounded-xl p-3.5 border border-[#E9DDFB] dark:border-[#331D5E]">
              <strong className="text-[#17113A] dark:text-slate-200">Excluded dates:</strong>{' '}
              {result.skippedList.slice(0, 12).join(', ')}
              {result.skippedList.length > 12 ? ` (+${result.skippedList.length - 12} more)` : ''}
            </div>
          )}
          <EstimateDisclaimer note="Date projection is an estimate based on your entered transit days and non-delivery rules. Carriers do not guarantee delivery dates without an active guaranteed service contract." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 11. SHIPPING TIME CALCULATOR                                               */
/* -------------------------------------------------------------------------- */
export const ShippingTimeCalculator: React.FC = () => {
  const today = getTodayIso();
  const [dispatchDate, setDispatchDate] = useState(today);
  const [deliveryDate, setDeliveryDate] = useState(addDaysIso(today, 11));
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    calendarDays: number;
    weeks: number;
    remDays: number;
    businessDays: number;
    weekendDays: number;
    hours: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispatchDate || !deliveryDate) {
      setError('Please select both a dispatch date and a delivery date.');
      setResult(null);
      return;
    }
    const start = parseLocalDate(dispatchDate);
    const end = parseLocalDate(deliveryDate);
    if (end.getTime() < start.getTime()) {
      setError('Expected delivery date must be on or after the dispatch date.');
      setResult(null);
      return;
    }
    setError(null);

    const calendarDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    let businessDays = 0;
    let weekendDays = 0;
    const cursor = new Date(start);
    for (let i = 0; i < calendarDays; i++) {
      cursor.setDate(cursor.getDate() + 1);
      const dow = cursor.getDay();
      if (dow === 0 || dow === 6) weekendDays += 1;
      else businessDays += 1;
    }

    setResult({
      calendarDays,
      weeks: Math.floor(calendarDays / 7),
      remDays: calendarDays % 7,
      businessDays,
      weekendDays,
      hours: calendarDays * 24,
    });
  };

  const reset = () => {
    const t = getTodayIso();
    setDispatchDate(t);
    setDeliveryDate(addDaysIso(t, 7));
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="st-start" className={LABEL_CLASS}>Dispatch Date</label>
          <input id="st-start" type="date" value={dispatchDate} onChange={(e) => setDispatchDate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="st-end" className={LABEL_CLASS}>Expected / Actual Delivery Date</label>
          <input id="st-end" type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Transit Time" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard
              label="Total Transit Duration"
              value={`${result.calendarDays} days`}
              subtext={
                result.weeks > 0
                  ? `${result.weeks} week(s), ${result.remDays} day(s)`
                  : 'Under 1 week'
              }
              highlight
            />
            <ResultMetricCard label="Weekday Business Days" value={`${result.businessDays} days`} subtext="Mon–Fri excluding weekends" />
            <ResultMetricCard label="Weekend Days" value={`${result.weekendDays} days`} subtext="Saturdays & Sundays in span" />
            <ResultMetricCard label="Approximate Hours" value={`${result.hours.toLocaleString()} hrs`} subtext="Calendar elapsed hours" />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 12. DISTANCE CALCULATOR FOR SHIPPING                                       */
/* -------------------------------------------------------------------------- */
interface HubLocation {
  name: string;
  lat: number;
  lon: number;
}

const LOGISTICS_HUBS: HubLocation[] = [
  { name: 'Mumbai (Nhava Sheva Port), India', lat: 18.95, lon: 72.95 },
  { name: 'New Delhi (ICD Tughlakabad), India', lat: 28.51, lon: 77.28 },
  { name: 'Chennai Port, India', lat: 13.08, lon: 80.29 },
  { name: 'Singapore Port, Singapore', lat: 1.26, lon: 103.82 },
  { name: 'Dubai (Jebel Ali Port), UAE', lat: 25.01, lon: 55.06 },
  { name: 'Shanghai Port, China', lat: 31.23, lon: 121.47 },
  { name: 'Shenzhen (Yantian Port), China', lat: 22.57, lon: 114.27 },
  { name: 'Rotterdam Port, Netherlands', lat: 51.92, lon: 4.48 },
  { name: 'London (Felixstowe / Heathrow), UK', lat: 51.51, lon: -0.13 },
  { name: 'Hamburg Port, Germany', lat: 53.55, lon: 9.99 },
  { name: 'New York / Newark Port, USA', lat: 40.68, lon: -74.15 },
  { name: 'Los Angeles / Long Beach Port, USA', lat: 33.74, lon: -118.27 },
  { name: 'Sydney (Port Botany), Australia', lat: -33.97, lon: 151.22 },
  { name: 'Tokyo Port, Japan', lat: 35.63, lon: 139.78 },
];

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export const DistanceCalculatorForShipping: React.FC = () => {
  const [mode, setMode] = useState<'manual' | 'hub-estimate'>('manual');
  // Manual route mode
  const [originLabel, setOriginLabel] = useState('Mumbai');
  const [destLabel, setDestLabel] = useState('Hyderabad');
  const [manualDist, setManualDist] = useState('640');
  const [distUnit, setDistUnit] = useState<'km' | 'mi'>('km');
  const [avgSpeed, setAvgSpeed] = useState('55');
  const [ratePerUnit, setRatePerUnit] = useState('1.25');
  const [currency, setCurrency] = useState('USD');
  // Hub-to-hub estimate mode
  const [originHubIdx, setOriginHubIdx] = useState('0');
  const [destHubIdx, setDestHubIdx] = useState('4');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    km: number;
    miles: number;
    nauticalMiles: number;
    estHours: number | null;
    estCost: number | null;
    label: string;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'manual') {
      const d = parseFloat(manualDist);
      const spd = parseFloat(avgSpeed || '0');
      const rt = parseFloat(ratePerUnit || '0');
      if (Number.isNaN(d) || d <= 0) {
        setError('Enter a valid positive route distance.');
        setResult(null);
        return;
      }
      if (Number.isNaN(spd) || spd < 0 || Number.isNaN(rt) || rt < 0) {
        setError('Speed and rate cannot be negative.');
        setResult(null);
        return;
      }
      setError(null);
      const km = distUnit === 'mi' ? d * 1.609344 : d;
      const miles = distUnit === 'mi' ? d : d * 0.62137119;
      const nauticalMiles = km / 1.852;
      const estHours = spd > 0 ? d / spd : null;
      const estCost = rt > 0 ? d * rt : null;
      setResult({
        km,
        miles,
        nauticalMiles,
        estHours,
        estCost,
        label: `Manual Route Distance (${originLabel || 'Origin'} → ${destLabel || 'Destination'})`,
      });
    } else {
      const o = LOGISTICS_HUBS[parseInt(originHubIdx, 10)];
      const d = LOGISTICS_HUBS[parseInt(destHubIdx, 10)];
      if (!o || !d) {
        setError('Please select valid origin and destination logistics hubs.');
        setResult(null);
        return;
      }
      setError(null);
      const km = haversineKm(o.lat, o.lon, d.lat, d.lon);
      setResult({
        km,
        miles: km * 0.62137119,
        nauticalMiles: km / 1.852,
        estHours: null,
        estCost: null,
        label: `Straight-Line Great-Circle Estimate (${o.name} → ${d.name})`,
      });
    }
  };

  const reset = () => {
    setManualDist('');
    setAvgSpeed('55');
    setRatePerUnit('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      {/* Honest API integration-ready notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 dark:bg-[#F59E0B]/10 px-4 py-3 text-xs sm:text-sm text-[#17113A] dark:text-slate-200">
        <Info className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0 mt-0.5" />
        <p>
          <strong>Routing API Notice:</strong> Live turn-by-turn road and maritime routing is not connected in this offline browser build. Use <strong>Manual Route Distance</strong> for exact highway/sea mileage from your carrier, or use <strong>Hub-to-Hub Estimate</strong> for straight-line great-circle distance estimates.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8FF] dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E]">
        <button
          type="button"
          onClick={() => { setMode('manual'); setResult(null); setError(null); }}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            mode === 'manual'
              ? 'bg-[#17113A] text-white dark:bg-[#5B21B6]'
              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#17113A] dark:hover:text-white'
          }`}
        >
          Manual Route Distance
        </button>
        <button
          type="button"
          onClick={() => { setMode('hub-estimate'); setResult(null); setError(null); }}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            mode === 'hub-estimate'
              ? 'bg-[#17113A] text-white dark:bg-[#5B21B6]'
              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#17113A] dark:hover:text-white'
          }`}
        >
          Hub-to-Hub Estimate (Straight-Line)
        </button>
      </div>

      {mode === 'manual' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label htmlFor="dc-orig" className={LABEL_CLASS}>Origin Location</label>
            <input id="dc-orig" type="text" value={originLabel} onChange={(e) => setOriginLabel(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="dc-dest" className={LABEL_CLASS}>Destination Location</label>
            <input id="dc-dest" type="text" value={destLabel} onChange={(e) => setDestLabel(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="dc-dist" className={LABEL_CLASS}>Known Route Distance</label>
            <div className="flex gap-2">
              <input id="dc-dist" type="number" step="any" min="0.1" value={manualDist} onChange={(e) => setManualDist(e.target.value)} className={INPUT_CLASS} />
              <select aria-label="Distance unit" value={distUnit} onChange={(e) => setDistUnit(e.target.value as 'km' | 'mi')} className={SELECT_CLASS}>
                <option value="km">km</option>
                <option value="mi">mi</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="dc-spd" className={LABEL_CLASS}>Average Speed ({distUnit}/h, Optional)</label>
            <input id="dc-spd" type="number" step="any" min="0" value={avgSpeed} onChange={(e) => setAvgSpeed(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="dc-rate" className={LABEL_CLASS}>Freight Rate per {distUnit} (Optional)</label>
            <div className="flex gap-2">
              <input id="dc-rate" type="number" step="any" min="0" value={ratePerUnit} onChange={(e) => setRatePerUnit(e.target.value)} className={INPUT_CLASS} />
              <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
                {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
              </select>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dc-ohub" className={LABEL_CLASS}>Origin Major Port / Hub</label>
            <select id="dc-ohub" value={originHubIdx} onChange={(e) => setOriginHubIdx(e.target.value)} className={`${SELECT_CLASS} w-full`}>
              {LOGISTICS_HUBS.map((hub, i) => (
                <option key={hub.name} value={i}>{hub.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="dc-dhub" className={LABEL_CLASS}>Destination Major Port / Hub</label>
            <select id="dc-dhub" value={destHubIdx} onChange={(e) => setDestHubIdx(e.target.value)} className={`${SELECT_CLASS} w-full`}>
              {LOGISTICS_HUBS.map((hub, i) => (
                <option key={hub.name} value={i}>{hub.name}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Distance" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <p className="text-xs font-semibold text-[#5B21B6] dark:text-[#A78BFA]">{result.label}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Distance (Kilometres)" value={`${formatNum(result.km, 1)} km`} subtext={mode === 'hub-estimate' ? 'Great-circle estimate' : 'User-entered route'} highlight />
            <ResultMetricCard label="Statute Miles" value={`${formatNum(result.miles, 1)} mi`} subtext="1 km = 0.6214 mi" />
            <ResultMetricCard label="Nautical Miles" value={`${formatNum(result.nauticalMiles, 1)} NM`} subtext="Marine & air navigation unit" />
            <ResultMetricCard
              label={result.estCost !== null ? 'Est. Route Cost' : 'Est. Driving Time'}
              value={
                result.estCost !== null
                  ? formatMoney(result.estCost, currency)
                  : result.estHours !== null
                    ? `${formatNum(result.estHours, 1)} hrs`
                    : 'Estimate only'
              }
              subtext={
                result.estHours !== null && result.estCost !== null
                  ? `Est. driving: ${formatNum(result.estHours, 1)} hrs`
                  : 'Actual sea/road lanes are longer'
              }
            />
          </div>
          <EstimateDisclaimer note="Hub-to-hub calculations show straight-line great-circle estimates only. Actual truck routes and ocean shipping lanes vary significantly depending on highways, coastlines, canals, and port transshipments." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 13. CUSTOMS DUTY CALCULATOR                                                */
/* -------------------------------------------------------------------------- */
export const CustomsDutyCalculator: React.FC = () => {
  const [goodsValue, setGoodsValue] = useState('2000');
  const [freightCost, setFreightCost] = useState('250');
  const [insuranceCost, setInsuranceCost] = useState('30');
  const [valuationBasis, setValuationBasis] = useState<'cif' | 'fob'>('cif');
  const [dutyRate, setDutyRate] = useState('8');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    customsBasis: number;
    dutyAmount: number;
    totalWithDuty: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(goodsValue);
    const f = parseFloat(freightCost || '0');
    const ins = parseFloat(insuranceCost || '0');
    const dr = parseFloat(dutyRate);

    if (Number.isNaN(g) || g <= 0 || Number.isNaN(dr) || dr < 0 || f < 0 || ins < 0) {
      setError('Enter a valid positive goods value and non-negative freight, insurance, and duty rate.');
      setResult(null);
      return;
    }
    setError(null);

    const customsBasis = valuationBasis === 'cif' ? g + f + ins : g;
    const dutyAmount = customsBasis * (dr / 100);
    setResult({
      customsBasis,
      dutyAmount,
      totalWithDuty: customsBasis + dutyAmount,
    });
  };

  const reset = () => {
    setGoodsValue('');
    setFreightCost('0');
    setInsuranceCost('0');
    setDutyRate('');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cd-val" className={LABEL_CLASS}>Declared Goods Value</label>
          <div className="flex gap-2">
            <input id="cd-val" type="number" step="any" min="0.01" value={goodsValue} onChange={(e) => setGoodsValue(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cd-basis" className={LABEL_CLASS}>Customs Valuation Basis</label>
          <select id="cd-basis" value={valuationBasis} onChange={(e) => setValuationBasis(e.target.value as 'cif' | 'fob')} className={`${SELECT_CLASS} w-full`}>
            <option value="cif">CIF (Goods + Freight + Insurance)</option>
            <option value="fob">FOB (Goods Value Only)</option>
          </select>
        </div>
        <div>
          <label htmlFor="cd-rate" className={LABEL_CLASS}>User-Entered Customs Duty Rate (%)</label>
          <input id="cd-rate" type="number" step="any" min="0" value={dutyRate} onChange={(e) => setDutyRate(e.target.value)} placeholder="e.g., 8" className={INPUT_CLASS} />
        </div>
        {valuationBasis === 'cif' && (
          <>
            <div>
              <label htmlFor="cd-fr" className={LABEL_CLASS}>Shipping / Freight Cost</label>
              <input id="cd-fr" type="number" step="any" min="0" value={freightCost} onChange={(e) => setFreightCost(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="cd-ins" className={LABEL_CLASS}>Cargo Insurance Cost</label>
              <input id="cd-ins" type="number" step="any" min="0" value={insuranceCost} onChange={(e) => setInsuranceCost(e.target.value)} className={INPUT_CLASS} />
            </div>
          </>
        )}
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Estimate Customs Duty" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ResultMetricCard label="Estimated Customs Duty" value={formatMoney(result.dutyAmount, currency)} subtext={`${dutyRate}% on ${valuationBasis.toUpperCase()} basis`} highlight />
            <ResultMetricCard label={`Customs Value (${valuationBasis.toUpperCase()})`} value={formatMoney(result.customsBasis, currency)} subtext="Taxable customs assessment base" />
            <ResultMetricCard label="Total Value + Duty" value={formatMoney(result.totalWithDuty, currency)} subtext="Before local import VAT/GST" />
          </div>
          <EstimateDisclaimer note="Actual customs duty rates depend on destination country, exact HS product classification code, origin certificates, trade agreements, and local customs authority assessment." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 14. IMPORT DUTY & LANDED COST CALCULATOR                                   */
/* -------------------------------------------------------------------------- */
export const ImportDutyCalculator: React.FC = () => {
  const [goodsValue, setGoodsValue] = useState('4000');
  const [freight, setFreight] = useState('500');
  const [insurance, setInsurance] = useState('50');
  const [dutyPct, setDutyPct] = useState('10');
  const [vatPct, setVatPct] = useState('18');
  const [clearanceFee, setClearanceFee] = useState('120');
  const [quantity, setQuantity] = useState('200');
  const [vatOnDuty, setVatOnDuty] = useState(true);
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    cif: number;
    duty: number;
    vat: number;
    totalTaxesAndFees: number;
    landedCost: number;
    perUnitLanded: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(goodsValue);
    const f = parseFloat(freight || '0');
    const ins = parseFloat(insurance || '0');
    const dRate = parseFloat(dutyPct || '0');
    const vRate = parseFloat(vatPct || '0');
    const clr = parseFloat(clearanceFee || '0');
    const qty = parseInt(quantity || '1', 10);

    if (Number.isNaN(g) || g <= 0 || Number.isNaN(qty) || qty < 1) {
      setError('Enter a valid positive goods value and quantity of at least 1.');
      setResult(null);
      return;
    }
    if ([f, ins, dRate, vRate, clr].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Freight, insurance, tax rates, and clearance fees cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    const cif = g + f + ins;
    const duty = cif * (dRate / 100);
    const vatBase = vatOnDuty ? cif + duty : cif;
    const vat = vatBase * (vRate / 100);
    const totalTaxesAndFees = duty + vat + clr;
    const landedCost = cif + totalTaxesAndFees;

    setResult({
      cif,
      duty,
      vat,
      totalTaxesAndFees,
      landedCost,
      perUnitLanded: landedCost / qty,
    });
  };

  const reset = () => {
    setGoodsValue('');
    setFreight('0');
    setInsurance('0');
    setDutyPct('0');
    setVatPct('0');
    setClearanceFee('0');
    setQuantity('1');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="id-goods" className={LABEL_CLASS}>Product Value (FOB)</label>
          <div className="flex gap-2">
            <input id="id-goods" type="number" step="any" min="0.01" value={goodsValue} onChange={(e) => setGoodsValue(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="id-fr" className={LABEL_CLASS}>International Freight</label>
          <input id="id-fr" type="number" step="any" min="0" value={freight} onChange={(e) => setFreight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="id-ins" className={LABEL_CLASS}>Cargo Insurance</label>
          <input id="id-ins" type="number" step="any" min="0" value={insurance} onChange={(e) => setInsurance(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="id-qty" className={LABEL_CLASS}>Total Product Units</label>
          <input id="id-qty" type="number" step="1" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="id-duty" className={LABEL_CLASS}>Import Duty Rate (%)</label>
          <input id="id-duty" type="number" step="any" min="0" value={dutyPct} onChange={(e) => setDutyPct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="id-vat" className={LABEL_CLASS}>Import VAT / GST Rate (%)</label>
          <input id="id-vat" type="number" step="any" min="0" value={vatPct} onChange={(e) => setVatPct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="id-clr" className={LABEL_CLASS}>Brokerage / Customs Clearance Fees</label>
          <input id="id-clr" type="number" step="any" min="0" value={clearanceFee} onChange={(e) => setClearanceFee(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <label className="inline-flex items-center gap-2.5 text-sm text-[#17113A] dark:text-slate-200 cursor-pointer">
        <input type="checkbox" checked={vatOnDuty} onChange={(e) => setVatOnDuty(e.target.checked)} className="w-4 h-4 rounded accent-[#5B21B6]" />
        <span>Apply import VAT / GST on (CIF Value + Import Duty) — standard in most countries</span>
      </label>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Total Landed Cost" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Total Landed Cost" value={formatMoney(result.landedCost, currency)} subtext={`${formatMoney(result.perUnitLanded, currency)} per unit`} highlight />
            <ResultMetricCard label="CIF Valuation" value={formatMoney(result.cif, currency)} subtext="Goods + Freight + Insurance" />
            <ResultMetricCard label="Import Duty + VAT/GST" value={formatMoney(result.duty + result.vat, currency)} subtext={`Duty: ${formatMoney(result.duty, currency)} · Tax: ${formatMoney(result.vat, currency)}`} />
            <ResultMetricCard label="Total Duties & Fees" value={formatMoney(result.totalTaxesAndFees, currency)} subtext="Includes brokerage/clearance" />
          </div>
          <EstimateDisclaimer note="Import taxes, excise duties, social welfare surcharges, and customs brokerage fees vary by country and HS code. Confirm final import liability with a licensed customs broker." />
        </div>
      )}
    </form>
  );
};
