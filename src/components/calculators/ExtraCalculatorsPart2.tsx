import React, { useState } from 'react';
import { ArrowRightLeft, Printer } from 'lucide-react';
import {
  CURRENCIES,
  CalcActionButtons,
  CalcErrorBanner,
  CopyResultButton,
  EstimateDisclaimer,
  INPUT_CLASS,
  LABEL_CLASS,
  ResultMetricCard,
  SELECT_CLASS,
  formatMoney,
  formatNum,
} from './CalculatorShared';

/* -------------------------------------------------------------------------- */
/* 24. DELIVERY COST PER KILOMETER CALCULATOR                                 */
/* -------------------------------------------------------------------------- */
export const DeliveryCostPerKmCalculator: React.FC = () => {
  const [distance, setDistance] = useState('420');
  const [unit, setUnit] = useState<'km' | 'mi'>('km');
  const [fuelCost, setFuelCost] = useState('68');
  const [driverWage, setDriverWage] = useState('95');
  const [tollsParking, setTollsParking] = useState('22');
  const [maintenance, setMaintenance] = useState('35');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ total: number; perUnit: number; per100: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const d = parseFloat(distance);
    const f = parseFloat(fuelCost || '0');
    const w = parseFloat(driverWage || '0');
    const t = parseFloat(tollsParking || '0');
    const m = parseFloat(maintenance || '0');
    if (Number.isNaN(d) || d <= 0 || [f, w, t, m].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Enter a valid positive distance and non-negative expense figures.');
      setResult(null);
      return;
    }
    setError(null);
    const total = f + w + t + m;
    const perUnit = total / d;
    setResult({ total, perUnit, per100: perUnit * 100 });
  };

  const reset = () => {
    setDistance('');
    setFuelCost('0');
    setDriverWage('0');
    setTollsParking('0');
    setMaintenance('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cpk-d" className={LABEL_CLASS}>Total Trip Distance</label>
          <div className="flex gap-2">
            <input id="cpk-d" type="number" step="any" min="0.1" value={distance} onChange={(e) => setDistance(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Distance unit" value={unit} onChange={(e) => setUnit(e.target.value as 'km' | 'mi')} className={SELECT_CLASS}>
              <option value="km">km</option>
              <option value="mi">mi</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cpk-f" className={LABEL_CLASS}>Fuel Expense</label>
          <div className="flex gap-2">
            <input id="cpk-f" type="number" step="any" min="0" value={fuelCost} onChange={(e) => setFuelCost(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cpk-w" className={LABEL_CLASS}>Driver Wage / Labor</label>
          <input id="cpk-w" type="number" step="any" min="0" value={driverWage} onChange={(e) => setDriverWage(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cpk-t" className={LABEL_CLASS}>Tolls, Permits & Parking</label>
          <input id="cpk-t" type="number" step="any" min="0" value={tollsParking} onChange={(e) => setTollsParking(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cpk-m" className={LABEL_CLASS}>Maintenance / Wear Allowance</label>
          <input id="cpk-m" type="number" step="any" min="0" value={maintenance} onChange={(e) => setMaintenance(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel={`Calculate Cost / ${unit}`}
        copyText={result ? `Delivery Cost: ${formatMoney(result.perUnit, currency)}/${unit} (Total ${formatMoney(result.total, currency)})` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ResultMetricCard label={`Cost per ${unit}`} value={`${formatMoney(result.perUnit, currency)}/${unit}`} highlight />
          <ResultMetricCard label="Total Trip Cost" value={formatMoney(result.total, currency)} subtext={`Over ${distance} ${unit}`} />
          <ResultMetricCard label={`Cost per 100 ${unit}`} value={formatMoney(result.per100, currency)} />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 25. FUEL COST FOR DELIVERY CALCULATOR                                      */
/* -------------------------------------------------------------------------- */
export const FuelCostForDeliveryCalculator: React.FC = () => {
  const [distance, setDistance] = useState('320');
  const [efficiency, setEfficiency] = useState('11');
  const [effMode, setEffMode] = useState<'kmpl' | 'l100km' | 'mpg'>('kmpl');
  const [fuelPrice, setFuelPrice] = useState('1.15');
  const [roundTrip, setRoundTrip] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ totalDist: number; fuelNeeded: number; fuelUnit: string; totalCost: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const d = parseFloat(distance);
    const eff = parseFloat(efficiency);
    const price = parseFloat(fuelPrice);
    if ([d, eff, price].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Enter valid positive values for distance, vehicle efficiency, and fuel price.');
      setResult(null);
      return;
    }
    setError(null);
    const totalDist = roundTrip ? d * 2 : d;
    let fuelNeeded = 0;
    let fuelUnit = 'L';
    if (effMode === 'kmpl') fuelNeeded = totalDist / eff;
    else if (effMode === 'l100km') fuelNeeded = (totalDist / 100) * eff;
    else {
      fuelNeeded = totalDist / eff;
      fuelUnit = 'gal';
    }
    setResult({ totalDist, fuelNeeded, fuelUnit, totalCost: fuelNeeded * price });
  };

  const reset = () => {
    setDistance('');
    setEfficiency('');
    setFuelPrice('');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="fc-dist" className={LABEL_CLASS}>One-Way Distance ({effMode === 'mpg' ? 'mi' : 'km'})</label>
          <input id="fc-dist" type="number" step="any" min="0.1" value={distance} onChange={(e) => setDistance(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="fc-eff" className={LABEL_CLASS}>Fuel Efficiency</label>
          <div className="flex gap-2">
            <input id="fc-eff" type="number" step="any" min="0.1" value={efficiency} onChange={(e) => setEfficiency(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Efficiency unit" value={effMode} onChange={(e) => setEffMode(e.target.value as typeof effMode)} className={SELECT_CLASS}>
              <option value="kmpl">km/L</option>
              <option value="l100km">L/100km</option>
              <option value="mpg">MPG</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="fc-price" className={LABEL_CLASS}>Fuel Price per {effMode === 'mpg' ? 'gallon' : 'litre'}</label>
          <div className="flex gap-2">
            <input id="fc-price" type="number" step="any" min="0.01" value={fuelPrice} onChange={(e) => setFuelPrice(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-[#17113A] dark:text-slate-200 pt-6 cursor-pointer">
          <input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} className="w-4 h-4 rounded accent-[#5B21B6]" />
          <span>Include return trip (×2)</span>
        </label>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Fuel Cost"
        copyText={result ? `Fuel Cost: ${formatMoney(result.totalCost, currency)} (${formatNum(result.fuelNeeded, 2)} ${result.fuelUnit} for ${formatNum(result.totalDist, 1)} ${effMode === 'mpg' ? 'mi' : 'km'})` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ResultMetricCard label="Estimated Fuel Cost" value={formatMoney(result.totalCost, currency)} highlight />
          <ResultMetricCard label="Fuel Required" value={`${formatNum(result.fuelNeeded, 2)} ${result.fuelUnit}`} />
          <ResultMetricCard label="Total Route Distance" value={`${formatNum(result.totalDist, 1)} ${effMode === 'mpg' ? 'mi' : 'km'}`} subtext={roundTrip ? 'Round trip' : 'One way'} />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 26. WAREHOUSE STORAGE COST CALCULATOR                                      */
/* -------------------------------------------------------------------------- */
export const WarehouseStorageCostCalculator: React.FC = () => {
  const [pallets, setPallets] = useState('24');
  const [ratePerPalletMonth, setRatePerPalletMonth] = useState('18');
  const [months, setMonths] = useState('3');
  const [inboundFee, setInboundFee] = useState('6');
  const [outboundFee, setOutboundFee] = useState('6');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ storageTotal: number; handlingTotal: number; grandTotal: number; perPalletAllIn: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(pallets);
    const r = parseFloat(ratePerPalletMonth);
    const m = parseFloat(months);
    const inF = parseFloat(inboundFee || '0');
    const outF = parseFloat(outboundFee || '0');
    if ([p, r, m].some((n) => Number.isNaN(n) || n <= 0) || inF < 0 || outF < 0) {
      setError('Enter valid positive pallet count, monthly rate, and duration.');
      setResult(null);
      return;
    }
    setError(null);
    const storageTotal = p * r * m;
    const handlingTotal = p * (inF + outF);
    const grandTotal = storageTotal + handlingTotal;
    setResult({ storageTotal, handlingTotal, grandTotal, perPalletAllIn: grandTotal / p });
  };

  const reset = () => {
    setPallets('');
    setRatePerPalletMonth('');
    setMonths('1');
    setInboundFee('0');
    setOutboundFee('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="wh-p" className={LABEL_CLASS}>Pallets / CBM Units Stored</label>
          <input id="wh-p" type="number" step="any" min="0.1" value={pallets} onChange={(e) => setPallets(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="wh-r" className={LABEL_CLASS}>Storage Rate per Unit / Month</label>
          <div className="flex gap-2">
            <input id="wh-r" type="number" step="any" min="0.01" value={ratePerPalletMonth} onChange={(e) => setRatePerPalletMonth(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="wh-m" className={LABEL_CLASS}>Storage Duration (Months)</label>
          <input id="wh-m" type="number" step="any" min="0.1" value={months} onChange={(e) => setMonths(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="wh-in" className={LABEL_CLASS}>Inbound Handling per Unit</label>
          <input id="wh-in" type="number" step="any" min="0" value={inboundFee} onChange={(e) => setInboundFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="wh-out" className={LABEL_CLASS}>Outbound Handling per Unit</label>
          <input id="wh-out" type="number" step="any" min="0" value={outboundFee} onChange={(e) => setOutboundFee(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Storage Cost"
        copyText={result ? `Warehouse Storage Total: ${formatMoney(result.grandTotal, currency)} (${formatMoney(result.perPalletAllIn, currency)}/unit)` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ResultMetricCard label="Total Warehouse Cost" value={formatMoney(result.grandTotal, currency)} highlight />
          <ResultMetricCard label="Storage Rent Total" value={formatMoney(result.storageTotal, currency)} />
          <ResultMetricCard label="In/Out Handling Total" value={formatMoney(result.handlingTotal, currency)} />
          <ResultMetricCard label="All-In Cost per Unit" value={formatMoney(result.perPalletAllIn, currency)} />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 27. INVENTORY HOLDING COST CALCULATOR                                      */
/* -------------------------------------------------------------------------- */
export const InventoryHoldingCostCalculator: React.FC = () => {
  const [avgInventoryValue, setAvgInventoryValue] = useState('50000');
  const [storagePct, setStoragePct] = useState('6');
  const [capitalPct, setCapitalPct] = useState('8');
  const [insurancePct, setInsurancePct] = useState('2');
  const [shrinkagePct, setShrinkagePct] = useState('3');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ annualPct: number; annualCost: number; monthlyCost: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(avgInventoryValue);
    const s = parseFloat(storagePct || '0');
    const c = parseFloat(capitalPct || '0');
    const i = parseFloat(insurancePct || '0');
    const sh = parseFloat(shrinkagePct || '0');
    if (Number.isNaN(val) || val <= 0 || [s, c, i, sh].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Enter a positive average inventory value and non-negative percentage components.');
      setResult(null);
      return;
    }
    setError(null);
    const annualPct = s + c + i + sh;
    const annualCost = val * (annualPct / 100);
    setResult({ annualPct, annualCost, monthlyCost: annualCost / 12 });
  };

  const reset = () => {
    setAvgInventoryValue('');
    setStoragePct('0');
    setCapitalPct('0');
    setInsurancePct('0');
    setShrinkagePct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ih-val" className={LABEL_CLASS}>Average Inventory Value</label>
          <div className="flex gap-2">
            <input id="ih-val" type="number" step="any" min="1" value={avgInventoryValue} onChange={(e) => setAvgInventoryValue(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="ih-s" className={LABEL_CLASS}>Storage & Space (% / year)</label>
          <input id="ih-s" type="number" step="any" min="0" value={storagePct} onChange={(e) => setStoragePct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ih-c" className={LABEL_CLASS}>Cost of Capital / Interest (% / year)</label>
          <input id="ih-c" type="number" step="any" min="0" value={capitalPct} onChange={(e) => setCapitalPct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ih-i" className={LABEL_CLASS}>Insurance & Taxes (% / year)</label>
          <input id="ih-i" type="number" step="any" min="0" value={insurancePct} onChange={(e) => setInsurancePct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ih-sh" className={LABEL_CLASS}>Shrinkage / Obsolescence (% / year)</label>
          <input id="ih-sh" type="number" step="any" min="0" value={shrinkagePct} onChange={(e) => setShrinkagePct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Holding Cost"
        copyText={result ? `Holding Cost: ${formatMoney(result.annualCost, currency)}/year (${formatNum(result.annualPct, 1)}%), ${formatMoney(result.monthlyCost, currency)}/month` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ResultMetricCard label="Annual Holding Cost" value={formatMoney(result.annualCost, currency)} subtext={`${formatNum(result.annualPct, 1)}% carrying rate`} highlight />
          <ResultMetricCard label="Monthly Holding Cost" value={formatMoney(result.monthlyCost, currency)} />
          <ResultMetricCard label="Daily Carrying Cost" value={formatMoney(result.annualCost / 365, currency)} />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 28. CURRENCY CONVERSION CALCULATOR (USER-ENTERED RATE ESTIMATE)            */
/* -------------------------------------------------------------------------- */
export const CurrencyConversionCalculator: React.FC = () => {
  const [amount, setAmount] = useState('1000');
  const [fromCur, setFromCur] = useState('USD');
  const [toCur, setToCur] = useState('INR');
  const [rate, setRate] = useState('84.00');
  const [fxFeePct, setFxFeePct] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ gross: number; fee: number; net: number } | null>(null);

  const swap = () => {
    setFromCur(toCur);
    setToCur(fromCur);
    const numRate = parseFloat(rate);
    if (!Number.isNaN(numRate) && numRate > 0) {
      setRate((1 / numRate).toFixed(6).replace(/\.?0+$/, ''));
    }
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseFloat(amount);
    const r = parseFloat(rate);
    const fee = parseFloat(fxFeePct || '0');
    if (Number.isNaN(a) || a < 0 || Number.isNaN(r) || r <= 0 || fee < 0) {
      setError('Enter a valid amount, positive user-entered exchange rate, and non-negative FX fee.');
      setResult(null);
      return;
    }
    setError(null);
    const gross = a * r;
    const feeAmt = gross * (fee / 100);
    setResult({ gross, fee: feeAmt, net: gross - feeAmt });
  };

  const reset = () => {
    setAmount('');
    setRate('');
    setFxFeePct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div>
          <label htmlFor="cc-amt" className={LABEL_CLASS}>Amount</label>
          <input id="cc-amt" type="number" step="any" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cc-from" className={LABEL_CLASS}>From Currency</label>
          <select id="cc-from" value={fromCur} onChange={(e) => setFromCur(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div className="flex justify-center">
          <button type="button" onClick={swap} className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E9DDFB] dark:border-[#331D5E] text-xs font-semibold text-[#5B21B6] dark:text-[#C4B5FD] hover:bg-[#FAF8FF] dark:hover:bg-[#162E4A] cursor-pointer">
            <ArrowRightLeft className="w-4 h-4" />
            <span>Swap</span>
          </button>
        </div>
        <div>
          <label htmlFor="cc-to" className={LABEL_CLASS}>To Currency</label>
          <select id="cc-to" value={toCur} onChange={(e) => setToCur(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cc-rate" className={LABEL_CLASS}>Exchange Rate (1 {fromCur} = ? {toCur})</label>
          <input id="cc-rate" type="number" step="any" min="0.000001" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="User-entered rate" className={INPUT_CLASS} />
        </div>
      </div>

      <div className="max-w-xs">
        <label htmlFor="cc-fee" className={LABEL_CLASS}>Bank / FX Spread Fee (% Optional)</label>
        <input id="cc-fee" type="number" step="any" min="0" value={fxFeePct} onChange={(e) => setFxFeePct(e.target.value)} className={INPUT_CLASS} />
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Convert Amount"
        copyText={result ? `${amount} ${fromCur} ≈ ${formatMoney(result.net, toCur)} (at user-entered rate ${rate})` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ResultMetricCard label={`Estimated Net (${toCur})`} value={formatMoney(result.net, toCur)} subtext={`User-entered rate: 1 ${fromCur} = ${rate} ${toCur}`} highlight />
            <ResultMetricCard label="Gross Converted" value={formatMoney(result.gross, toCur)} />
            <ResultMetricCard label={`FX Fee (${fxFeePct}%)`} value={formatMoney(result.fee, toCur)} />
          </div>
          <EstimateDisclaimer note="Important: Exchange rates are user-entered estimates—no live FX feed is connected. Confirm official settlement or customs exchange rates with your bank or customs authority." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 29. INCOTERMS REFERENCE HELPER                                             */
/* -------------------------------------------------------------------------- */
const INCOTERMS_DATA = [
  { code: 'EXW', name: 'Ex Works', modes: 'Any Mode', seller: 'Goods packed at seller premises', buyer: 'All transport, export/import customs & risk', risk: 'At seller warehouse/factory' },
  { code: 'FCA', name: 'Free Carrier', modes: 'Any Mode', seller: 'Export clearance + handover to carrier', buyer: 'Main carriage, insurance, import customs', risk: 'When handed to buyer’s carrier' },
  { code: 'CPT', name: 'Carriage Paid To', modes: 'Any Mode', seller: 'Export clearance + main freight cost', buyer: 'Risk during transit + import clearance', risk: 'When handed to first carrier' },
  { code: 'CIP', name: 'Carriage & Insurance Paid To', modes: 'Any Mode', seller: 'Export + freight + cargo insurance', buyer: 'Import clearance, duties & destination haulage', risk: 'When handed to first carrier' },
  { code: 'DAP', name: 'Delivered At Place', modes: 'Any Mode', seller: 'Transport & risk to named destination', buyer: 'Unloading, import customs clearance & duties', risk: 'At destination ready for unloading' },
  { code: 'DPU', name: 'Delivered At Place Unloaded', modes: 'Any Mode', seller: 'Transport, risk & unloading at destination', buyer: 'Import customs clearance & duties', risk: 'After unloading at named place' },
  { code: 'DDP', name: 'Delivered Duty Paid', modes: 'Any Mode', seller: 'Everything incl. import duties & taxes', buyer: 'Unloading at final premises', risk: 'At destination ready for unloading' },
  { code: 'FAS', name: 'Free Alongside Ship', modes: 'Sea / Inland Waterway', seller: 'Export clearance + alongside vessel', buyer: 'Loading, ocean freight, import clearance', risk: 'Alongside ship at origin port' },
  { code: 'FOB', name: 'Free On Board', modes: 'Sea / Inland Waterway', seller: 'Export clearance + loaded on vessel', buyer: 'Ocean freight, insurance, import customs', risk: 'Once loaded on board vessel' },
  { code: 'CFR', name: 'Cost and Freight', modes: 'Sea / Inland Waterway', seller: 'Export clearance + ocean freight cost', buyer: 'Transit risk, insurance, import customs', risk: 'Once loaded on board vessel' },
  { code: 'CIF', name: 'Cost, Insurance & Freight', modes: 'Sea / Inland Waterway', seller: 'Export + ocean freight + min. insurance', buyer: 'Import customs, duties & local delivery', risk: 'Once loaded on board vessel' },
];

export const IncotermsReferenceHelper: React.FC = () => {
  const [selected, setSelected] = useState('FOB');
  const [modeFilter, setModeFilter] = useState<'ALL' | 'Any Mode' | 'Sea / Inland Waterway'>('ALL');

  const filtered = INCOTERMS_DATA.filter((t) => modeFilter === 'ALL' || t.modes === modeFilter);
  const current = INCOTERMS_DATA.find((t) => t.code === selected) || INCOTERMS_DATA[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'Any Mode', 'Sea / Inland Waterway'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                modeFilter === m
                  ? 'bg-[#5B21B6] text-white'
                  : 'bg-[#FAF8FF] dark:bg-[#100722] text-[#64748B] dark:text-[#94A3B8] hover:text-[#17113A] dark:hover:text-white'
              }`}
            >
              {m === 'ALL' ? 'All 11 Terms' : m}
            </button>
          ))}
        </div>
        <CopyResultButton text={`${current.code} (${current.name}) — Risk Transfer: ${current.risk} | Seller: ${current.seller} | Buyer: ${current.buyer}`} label="Copy Summary" />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-11 gap-2">
        {filtered.map((term) => (
          <button
            key={term.code}
            type="button"
            onClick={() => setSelected(term.code)}
            className={`py-2.5 px-2 rounded-xl border text-sm font-display font-bold transition-colors cursor-pointer ${
              selected === term.code
                ? 'bg-[#F97316] text-white border-[#F97316]'
                : 'bg-[#FAF8FF] dark:bg-[#100722] text-[#17113A] dark:text-white border-[#E9DDFB] dark:border-[#331D5E] hover:border-[#7C3AED]'
            }`}
          >
            {term.code}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] bg-[#FAF8FF]/70 dark:bg-[#100722] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E9DDFB] dark:border-[#331D5E] pb-3">
          <h3 className="font-display text-2xl font-extrabold text-[#17113A] dark:text-white">
            {current.code} – {current.name}
          </h3>
          <span className="text-xs font-semibold text-[#5B21B6] dark:text-[#C4B5FD]">{current.modes}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl bg-white dark:bg-[#102238] border border-[#E9DDFB] dark:border-[#331D5E] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B21B6] dark:text-[#C4B5FD] mb-1">Seller Responsibility</p>
            <p className="text-[#17113A] dark:text-slate-200">{current.seller}</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#102238] border border-[#E9DDFB] dark:border-[#331D5E] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F97316] mb-1">Buyer Responsibility</p>
            <p className="text-[#17113A] dark:text-slate-200">{current.buyer}</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#102238] border border-[#E9DDFB] dark:border-[#331D5E] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#16A34A] mb-1">Risk Transfer Point</p>
            <p className="text-[#17113A] dark:text-slate-200">{current.risk}</p>
          </div>
        </div>
        <EstimateDisclaimer note="Quick reference summary based on ICC Incoterms® 2020 categories. Always specify the exact named port/place and consult your freight contract for legal obligations." />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 30. SHIPPING DOCUMENTATION CHECKLIST GENERATOR                             */
/* -------------------------------------------------------------------------- */
export const ShippingDocChecklistGenerator: React.FC = () => {
  const [shipmentType, setShipmentType] = useState<'domestic' | 'international-air' | 'international-sea'>('international-sea');
  const [containsWood, setContainsWood] = useState(false);
  const [hazardous, setHazardous] = useState(false);
  const [claimFta, setClaimFta] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const items: { id: string; label: string; note: string }[] = [
    { id: 'label', label: 'Shipping / Address Label', note: 'Clear sender & recipient details attached flat' },
    { id: 'inv', label: shipmentType === 'domestic' ? 'Tax Invoice / Delivery Challan' : 'Commercial Invoice', note: 'Includes values, currency, Incoterms & HS codes' },
    { id: 'pkl', label: 'Packing List', note: 'Carton counts, net/gross weights & dimensions' },
  ];

  if (shipmentType === 'international-air') {
    items.push({ id: 'awb', label: 'Air Waybill (AWB)', note: 'Master/House AWB issued by airline or forwarder' });
    items.push({ id: 'exp', label: 'Export Customs Declaration', note: 'Filed prior to air cargo security handover' });
  }
  if (shipmentType === 'international-sea') {
    items.push({ id: 'bol', label: 'Bill of Lading (B/L) or Sea Waybill', note: 'Verify shipper, consignee & notify party spelling' });
    items.push({ id: 'vgm', label: 'Verified Gross Mass (VGM) Declaration', note: 'Required for packed export containers under SOLAS' });
    items.push({ id: 'exp', label: 'Export Customs Declaration', note: 'Cleared prior to port gate-in cutoff' });
  }
  if (shipmentType !== 'domestic') {
    items.push({ id: 'ins', label: 'Cargo Insurance Certificate (Optional)', note: 'Required for CIF/CIP or when insured separately' });
  }
  if (claimFta) {
    items.push({ id: 'coo', label: 'Certificate of Origin (COO)', note: 'Required to verify origin or claim preferential tariff' });
  }
  if (containsWood) {
    items.push({ id: 'ispm', label: 'ISPM-15 Heat-Treatment Mark / Certificate', note: 'Applies to solid wood pallets and crates' });
  }
  if (hazardous) {
    items.push({ id: 'sds', label: 'SDS / MSDS & Dangerous Goods Declaration', note: 'IATA/IMDG documentation for batteries/chemicals' });
  }

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const completedCount = items.filter((i) => checked[i.id]).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="sm:col-span-2">
          <label htmlFor="sd-type" className={LABEL_CLASS}>Shipment Type</label>
          <select id="sd-type" value={shipmentType} onChange={(e) => setShipmentType(e.target.value as typeof shipmentType)} className={`${SELECT_CLASS} w-full`}>
            <option value="domestic">Domestic Parcel / Road Freight</option>
            <option value="international-air">International Air Freight / Courier</option>
            <option value="international-sea">International Ocean Freight (LCL / FCL)</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B21B6] hover:bg-[#7C3AED] text-white font-display font-semibold text-sm cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print Checklist</span>
        </button>
        <button
          type="button"
          onClick={() => setChecked({})}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDFB] dark:border-[#331D5E] text-sm font-semibold text-[#17113A] dark:text-slate-200 cursor-pointer"
        >
          Clear Ticks
        </button>
      </div>

      <div className="flex flex-wrap gap-5 text-sm text-[#17113A] dark:text-slate-200">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={claimFta} onChange={(e) => setClaimFta(e.target.checked)} className="w-4 h-4 accent-[#5B21B6]" />
          <span>Claiming Origin / Trade Agreement</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={containsWood} onChange={(e) => setContainsWood(e.target.checked)} className="w-4 h-4 accent-[#5B21B6]" />
          <span>Solid Wood Pallets / Crates</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={hazardous} onChange={(e) => setHazardous(e.target.checked)} className="w-4 h-4 accent-[#5B21B6]" />
          <span>Batteries / Regulated / Dangerous Goods</span>
        </label>
      </div>

      <div id="printable-checklist" className="rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] bg-[#FAF8FF]/70 dark:bg-[#100722] p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-[#E9DDFB] dark:border-[#331D5E] pb-2.5">
          <h3 className="font-display font-bold text-[#17113A] dark:text-white">
            Dispatch Documentation Checklist ({completedCount}/{items.length} Checked)
          </h3>
        </div>
        <div className="space-y-2">
          {items.map((item) => (
            <label key={item.id} className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-[#102238] border border-[#E9DDFB] dark:border-[#331D5E] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(checked[item.id])}
                onChange={() => toggle(item.id)}
                className="w-4 h-4 mt-0.5 accent-[#16A34A]"
              />
              <div>
                <div className={`text-sm font-semibold ${checked[item.id] ? 'line-through text-[#64748B]' : 'text-[#17113A] dark:text-white'}`}>
                  {item.label}
                </div>
                <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">{item.note}</div>
              </div>
            </label>
          ))}
        </div>
        <EstimateDisclaimer note="Confirm commodity-specific permits and destination import requirements with your customs broker prior to dispatch." />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 31. SHIPPING RATE COMPARISON CALCULATOR                                    */
/* -------------------------------------------------------------------------- */
interface QuoteRow {
  carrier: string;
  base: string;
  surcharges: string;
  transitDays: string;
}

export const ShippingRateComparisonCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [quotes, setQuotes] = useState<QuoteRow[]>([
    { carrier: 'Carrier Quote A (Ground)', base: '24', surcharges: '4', transitDays: '6' },
    { carrier: 'Carrier Quote B (Express)', base: '38', surcharges: '5', transitDays: '2' },
    { carrier: 'Carrier Quote C (Economy)', base: '19', surcharges: '6', transitDays: '8' },
  ]);

  const update = (idx: number, field: keyof QuoteRow, val: string) => {
    setQuotes((prev) => prev.map((q, i) => (i === idx ? { ...q, [field]: val } : q)));
  };

  const parsed = quotes
    .map((q, idx) => {
      const b = parseFloat(q.base || '0');
      const s = parseFloat(q.surcharges || '0');
      const d = parseFloat(q.transitDays || '0');
      return {
        idx,
        carrier: q.carrier.trim() || `Quote ${idx + 1}`,
        total: (Number.isNaN(b) ? 0 : b) + (Number.isNaN(s) ? 0 : s),
        days: Number.isNaN(d) ? 0 : d,
      };
    })
    .filter((q) => q.total > 0);

  const lowestCost = parsed.length ? Math.min(...parsed.map((p) => p.total)) : 0;
  const fastest = parsed.filter((p) => p.days > 0).length ? Math.min(...parsed.filter((p) => p.days > 0).map((p) => p.days)) : 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
          Enter your own quoted carrier base prices, surcharges, and transit days to compare side by side.
        </p>
        <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
          {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {quotes.map((q, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#FAF8FF]/75 dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E]">
            <div>
              <label className={LABEL_CLASS}>Carrier / Service Label</label>
              <input type="text" value={q.carrier} onChange={(e) => update(idx, 'carrier', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Base Quote ({currency})</label>
              <input type="number" step="any" min="0" value={q.base} onChange={(e) => update(idx, 'base', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Surcharges & Fees</label>
              <input type="number" step="any" min="0" value={q.surcharges} onChange={(e) => update(idx, 'surcharges', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Est. Transit Days</label>
              <input type="number" step="1" min="1" value={q.transitDays} onChange={(e) => update(idx, 'transitDays', e.target.value)} className={INPUT_CLASS} />
            </div>
          </div>
        ))}
      </div>

      {parsed.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-[#E9DDFB] dark:border-[#331D5E]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8FF] dark:bg-[#100722] text-xs font-semibold text-[#64748B] border-b border-[#E9DDFB] dark:border-[#331D5E]">
              <tr>
                <th className="px-4 py-3">Carrier Quote</th>
                <th className="px-4 py-3 text-right">All-In Total</th>
                <th className="px-4 py-3 text-right">Difference vs Lowest</th>
                <th className="px-4 py-3 text-right">Est. Transit</th>
                <th className="px-4 py-3">Highlight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9DDFB] dark:divide-[#331D5E]">
              {parsed.sort((a, b) => a.total - b.total).map((p) => (
                <tr key={p.idx} className="bg-white dark:bg-[#102238]">
                  <td className="px-4 py-3 font-semibold text-[#17113A] dark:text-white">{p.carrier}</td>
                  <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-[#5B21B6] dark:text-[#C4B5FD]">{formatMoney(p.total, currency)}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#64748B]">
                    {p.total === lowestCost ? '—' : `+${formatMoney(p.total - lowestCost, currency)}`}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-[#17113A] dark:text-slate-200">{p.days > 0 ? `${p.days} days` : '—'}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-[#16A34A]">
                    {[
                      p.total === lowestCost ? 'Lowest Cost' : '',
                      p.days > 0 && p.days === fastest ? 'Fastest' : '',
                    ].filter(Boolean).join(' · ') || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <EstimateDisclaimer note="This comparison uses strictly your entered carrier quotes—no live carrier rates are fetched or invented." />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 32. ORDER FULFILLMENT COST CALCULATOR                                      */
/* -------------------------------------------------------------------------- */
export const OrderFulfillmentCostCalculator: React.FC = () => {
  const [pickPack, setPickPack] = useState('2.20');
  const [packaging, setPackaging] = useState('1.15');
  const [postage, setPostage] = useState('6.40');
  const [storageAlloc, setStorageAlloc] = useState('0.55');
  const [returnsReserve, setReturnsReserve] = useState('0.70');
  const [monthlyOrders, setMonthlyOrders] = useState('300');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ perOrder: number; monthlyTotal: number; nonShippingOps: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const nums = [pickPack, packaging, postage, storageAlloc, returnsReserve].map((v) => parseFloat(v || '0'));
    const orders = parseInt(monthlyOrders || '1', 10);
    if (nums.some((n) => Number.isNaN(n) || n < 0) || Number.isNaN(orders) || orders < 1) {
      setError('Enter non-negative cost figures and at least 1 monthly order.');
      setResult(null);
      return;
    }
    setError(null);
    const perOrder = nums.reduce((acc, n) => acc + n, 0);
    const nonShippingOps = nums[0] + nums[1] + nums[3] + nums[4];
    setResult({ perOrder, monthlyTotal: perOrder * orders, nonShippingOps });
  };

  const reset = () => {
    setPickPack('0');
    setPackaging('0');
    setPostage('0');
    setStorageAlloc('0');
    setReturnsReserve('0');
    setMonthlyOrders('1');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="of-pp" className={LABEL_CLASS}>Pick & Pack Fee / Labor</label>
          <div className="flex gap-2">
            <input id="of-pp" type="number" step="any" min="0" value={pickPack} onChange={(e) => setPickPack(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="of-pkg" className={LABEL_CLASS}>Box, Tape & Label Supplies</label>
          <input id="of-pkg" type="number" step="any" min="0" value={packaging} onChange={(e) => setPackaging(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="of-post" className={LABEL_CLASS}>Average Carrier Postage</label>
          <input id="of-post" type="number" step="any" min="0" value={postage} onChange={(e) => setPostage(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="of-st" className={LABEL_CLASS}>Allocated Storage Cost / Order</label>
          <input id="of-st" type="number" step="any" min="0" value={storageAlloc} onChange={(e) => setStorageAlloc(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="of-ret" className={LABEL_CLASS}>Returns / Damage Reserve</label>
          <input id="of-ret" type="number" step="any" min="0" value={returnsReserve} onChange={(e) => setReturnsReserve(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="of-ord" className={LABEL_CLASS}>Monthly Order Volume</label>
          <input id="of-ord" type="number" step="1" min="1" value={monthlyOrders} onChange={(e) => setMonthlyOrders(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Fulfillment Cost"
        copyText={result ? `Order Fulfillment Cost: ${formatMoney(result.perOrder, currency)}/order (${formatMoney(result.monthlyTotal, currency)}/month)` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ResultMetricCard label="All-In Cost per Order" value={formatMoney(result.perOrder, currency)} highlight />
          <ResultMetricCard label={`Monthly Total (${monthlyOrders} orders)`} value={formatMoney(result.monthlyTotal, currency)} />
          <ResultMetricCard label="Non-Postage Ops Cost" value={formatMoney(result.nonShippingOps, currency)} subtext="Pick/pack, box, storage & returns" />
        </div>
      )}
    </form>
  );
};
