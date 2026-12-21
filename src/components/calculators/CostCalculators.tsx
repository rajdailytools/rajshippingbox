import React, { useState } from 'react';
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
  toCm,
  toKg,
} from './CalculatorShared';

/* -------------------------------------------------------------------------- */
/* 1. SHIPPING COST CALCULATOR                                                */
/* -------------------------------------------------------------------------- */
export const ShippingCostCalculator: React.FC = () => {
  const [origin, setOrigin] = useState('Mumbai, India');
  const [destination, setDestination] = useState('Bengaluru, India');
  const [method, setMethod] = useState<'express' | 'air' | 'road' | 'sea'>('express');
  const [weight, setWeight] = useState('6');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [length, setLength] = useState('50');
  const [width, setWidth] = useState('40');
  const [height, setHeight] = useState('30');
  const [dimUnit, setDimUnit] = useState<'cm' | 'in'>('cm');
  const [divisor, setDivisor] = useState('5000');
  const [ratePerKg, setRatePerKg] = useState('4.50');
  const [handlingFee, setHandlingFee] = useState('5');
  const [fuelPct, setFuelPct] = useState('10');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    actualKg: number;
    volKg: number;
    chargeableKg: number;
    basis: string;
    baseCost: number;
    fuelCost: number;
    handling: number;
    total: number;
  } | null>(null);

  const handleMethodChange = (val: 'express' | 'air' | 'road' | 'sea') => {
    setMethod(val);
    if (val === 'express') setDivisor('5000');
    else if (val === 'air') setDivisor('6000');
    else if (val === 'road') setDivisor('4000');
    else setDivisor('6000');
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const l = parseFloat(length);
    const wi = parseFloat(width);
    const h = parseFloat(height);
    const div = parseFloat(divisor);
    const rate = parseFloat(ratePerKg);
    const fee = parseFloat(handlingFee || '0');
    const fuel = parseFloat(fuelPct || '0');

    if ([w, l, wi, h, div, rate].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Please enter valid positive numbers for weight, dimensions, divisor, and rate.');
      setResult(null);
      return;
    }
    if (Number.isNaN(fee) || fee < 0 || Number.isNaN(fuel) || fuel < 0) {
      setError('Handling fee and fuel surcharge cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    const actualKg = toKg(w, weightUnit);
    const volKg = (toCm(l, dimUnit) * toCm(wi, dimUnit) * toCm(h, dimUnit)) / div;
    const chargeableKg = Math.max(actualKg, volKg);
    const basis = volKg > actualKg ? 'Volumetric Weight' : 'Actual Gross Weight';
    const baseCost = chargeableKg * rate;
    const fuelCost = baseCost * (fuel / 100);
    const total = baseCost + fuelCost + fee;

    setResult({ actualKg, volKg, chargeableKg, basis, baseCost, fuelCost, handling: fee, total });
  };

  const reset = () => {
    setOrigin('');
    setDestination('');
    setMethod('express');
    setWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setDivisor('5000');
    setRatePerKg('');
    setHandlingFee('0');
    setFuelPct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sc-origin" className={LABEL_CLASS}>Origin City / Port</label>
          <input id="sc-origin" type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="e.g., Mumbai" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sc-dest" className={LABEL_CLASS}>Destination City / Port</label>
          <input id="sc-dest" type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g., Bengaluru" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sc-method" className={LABEL_CLASS}>Shipping Method</label>
          <select id="sc-method" value={method} onChange={(e) => handleMethodChange(e.target.value as 'express' | 'air' | 'road' | 'sea')} className={`${SELECT_CLASS} w-full`}>
            <option value="express">Express Courier (Divisor 5000)</option>
            <option value="air">Standard Air Freight (Divisor 6000)</option>
            <option value="road">Road Surface Parcel (Divisor 4000)</option>
            <option value="sea">Consolidated Sea Parcel</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="sc-weight" className={LABEL_CLASS}>Actual Weight</label>
          <div className="flex gap-2">
            <input id="sc-weight" type="number" step="any" min="0.01" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="0.00" className={INPUT_CLASS} />
            <select aria-label="Weight unit" value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="sc-l" className={LABEL_CLASS}>Length ({dimUnit})</label>
          <input id="sc-l" type="number" step="any" min="0.1" value={length} onChange={(e) => setLength(e.target.value)} placeholder="Length" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sc-w" className={LABEL_CLASS}>Width ({dimUnit})</label>
          <input id="sc-w" type="number" step="any" min="0.1" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="Width" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sc-h" className={LABEL_CLASS}>Height & Unit</label>
          <div className="flex gap-2">
            <input id="sc-h" type="number" step="any" min="0.1" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="Height" className={INPUT_CLASS} />
            <select aria-label="Dimension unit" value={dimUnit} onChange={(e) => setDimUnit(e.target.value as 'cm' | 'in')} className={SELECT_CLASS}>
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="sc-rate" className={LABEL_CLASS}>User-Entered Rate (per kg)</label>
          <div className="flex gap-2">
            <input id="sc-rate" type="number" step="any" min="0.01" value={ratePerKg} onChange={(e) => setRatePerKg(e.target.value)} placeholder="e.g., 4.50" className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>{c.code}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="sc-div" className={LABEL_CLASS}>Volumetric Divisor (cm³/kg)</label>
          <input id="sc-div" type="number" step="any" min="100" value={divisor} onChange={(e) => setDivisor(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sc-fuel" className={LABEL_CLASS}>Fuel Surcharge (%)</label>
          <input id="sc-fuel" type="number" step="any" min="0" value={fuelPct} onChange={(e) => setFuelPct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sc-fee" className={LABEL_CLASS}>Handling / Pickup Fee</label>
          <input id="sc-fee" type="number" step="any" min="0" value={handlingFee} onChange={(e) => setHandlingFee(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Shipping Cost" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[#17113A] dark:text-white">
              Estimated Shipping Breakdown
            </h3>
            {(origin || destination) && (
              <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {origin || 'Origin'} → {destination || 'Destination'}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard
              label="Total Estimated Cost"
              value={formatMoney(result.total, currency)}
              subtext={`Billed on ${result.basis}`}
              highlight
            />
            <ResultMetricCard
              label="Chargeable Weight"
              value={`${formatNum(result.chargeableKg)} kg`}
              subtext={`Actual: ${formatNum(result.actualKg)} kg · Vol: ${formatNum(result.volKg)} kg`}
            />
            <ResultMetricCard
              label="Base Freight Charge"
              value={formatMoney(result.baseCost, currency)}
              subtext={`${formatNum(result.chargeableKg)} kg × ${formatMoney(parseFloat(ratePerKg), currency)}`}
            />
            <ResultMetricCard
              label="Fuel & Handling"
              value={formatMoney(result.fuelCost + result.handling, currency)}
              subtext={`Fuel: ${formatMoney(result.fuelCost, currency)} · Fee: ${formatMoney(result.handling, currency)}`}
            />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. INTERNATIONAL SHIPPING COST CALCULATOR                                  */
/* -------------------------------------------------------------------------- */
export const InternationalShippingCostCalculator: React.FC = () => {
  const [originCountry, setOriginCountry] = useState('India');
  const [destCountry, setDestCountry] = useState('United Kingdom');
  const [method, setMethod] = useState<'air-express' | 'air-freight' | 'sea-lcl' | 'postal'>('air-express');
  const [weight, setWeight] = useState('10');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [length, setLength] = useState('45');
  const [width, setWidth] = useState('35');
  const [height, setHeight] = useState('30');
  const [dimUnit, setDimUnit] = useState<'cm' | 'in'>('cm');
  const [ratePerKg, setRatePerKg] = useState('8.20');
  const [declaredValue, setDeclaredValue] = useState('600');
  const [insurancePct, setInsurancePct] = useState('1.5');
  const [customsHandling, setCustomsHandling] = useState('25');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    actualKg: number;
    volKg: number;
    chargeableKg: number;
    cbm: number;
    baseFreight: number;
    insuranceCost: number;
    handling: number;
    total: number;
  } | null>(null);

  const divisorByMethod: Record<typeof method, number> = {
    'air-express': 5000,
    'air-freight': 6000,
    'sea-lcl': 6000,
    postal: 5000,
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const l = parseFloat(length);
    const wi = parseFloat(width);
    const h = parseFloat(height);
    const rate = parseFloat(ratePerKg);
    const decl = parseFloat(declaredValue || '0');
    const ins = parseFloat(insurancePct || '0');
    const fee = parseFloat(customsHandling || '0');

    if ([w, l, wi, h, rate].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Enter valid positive values for weight, dimensions, and shipping rate.');
      setResult(null);
      return;
    }
    if ([decl, ins, fee].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Declared value, insurance percentage, and handling fee cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    const actualKg = toKg(w, weightUnit);
    const lCm = toCm(l, dimUnit);
    const wCm = toCm(wi, dimUnit);
    const hCm = toCm(h, dimUnit);
    const cbm = (lCm * wCm * hCm) / 1_000_000;
    const volKg = (lCm * wCm * hCm) / divisorByMethod[method];
    const chargeableKg = Math.max(actualKg, volKg);
    const baseFreight = chargeableKg * rate;
    const insuranceCost = decl * (ins / 100);
    const total = baseFreight + insuranceCost + fee;

    setResult({ actualKg, volKg, chargeableKg, cbm, baseFreight, insuranceCost, handling: fee, total });
  };

  const reset = () => {
    setOriginCountry('');
    setDestCountry('');
    setWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setRatePerKg('');
    setDeclaredValue('0');
    setInsurancePct('0');
    setCustomsHandling('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="isc-origin" className={LABEL_CLASS}>Origin Country</label>
          <input id="isc-origin" type="text" value={originCountry} onChange={(e) => setOriginCountry(e.target.value)} placeholder="e.g., India" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="isc-dest" className={LABEL_CLASS}>Destination Country</label>
          <input id="isc-dest" type="text" value={destCountry} onChange={(e) => setDestCountry(e.target.value)} placeholder="e.g., United Kingdom" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="isc-method" className={LABEL_CLASS}>International Method</label>
          <select id="isc-method" value={method} onChange={(e) => setMethod(e.target.value as typeof method)} className={`${SELECT_CLASS} w-full`}>
            <option value="air-express">Air Express Courier (÷5000)</option>
            <option value="air-freight">Commercial Air Freight (÷6000)</option>
            <option value="sea-lcl">Consolidated Sea LCL</option>
            <option value="postal">International Registered Post (÷5000)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="isc-weight" className={LABEL_CLASS}>Package Weight</label>
          <div className="flex gap-2">
            <input id="isc-weight" type="number" step="any" min="0.01" value={weight} onChange={(e) => setWeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Weight unit" value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="isc-l" className={LABEL_CLASS}>Length ({dimUnit})</label>
          <input id="isc-l" type="number" step="any" min="0.1" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="isc-w" className={LABEL_CLASS}>Width ({dimUnit})</label>
          <input id="isc-w" type="number" step="any" min="0.1" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="isc-h" className={LABEL_CLASS}>Height & Unit</label>
          <div className="flex gap-2">
            <input id="isc-h" type="number" step="any" min="0.1" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Dimension unit" value={dimUnit} onChange={(e) => setDimUnit(e.target.value as 'cm' | 'in')} className={SELECT_CLASS}>
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="isc-rate" className={LABEL_CLASS}>Quoted Rate (per kg)</label>
          <div className="flex gap-2">
            <input id="isc-rate" type="number" step="any" min="0.01" value={ratePerKg} onChange={(e) => setRatePerKg(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="isc-val" className={LABEL_CLASS}>Declared Goods Value</label>
          <input id="isc-val" type="number" step="any" min="0" value={declaredValue} onChange={(e) => setDeclaredValue(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="isc-ins" className={LABEL_CLASS}>Transit Insurance (%)</label>
          <input id="isc-ins" type="number" step="any" min="0" value={insurancePct} onChange={(e) => setInsurancePct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="isc-fee" className={LABEL_CLASS}>Export / Customs Handling</label>
          <input id="isc-fee" type="number" step="any" min="0" value={customsHandling} onChange={(e) => setCustomsHandling(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Estimate International Cost" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[#17113A] dark:text-white">
              International Shipping Estimate
            </h3>
            <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              {originCountry || 'Origin'} → {destCountry || 'Destination'} · {formatNum(result.cbm, 4)} CBM
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Estimated Total Cost" value={formatMoney(result.total, currency)} subtext="Excludes destination duties/VAT" highlight />
            <ResultMetricCard label="Chargeable Weight" value={`${formatNum(result.chargeableKg)} kg`} subtext={`Actual ${formatNum(result.actualKg)} kg · Vol ${formatNum(result.volKg)} kg`} />
            <ResultMetricCard label="International Freight" value={formatMoney(result.baseFreight, currency)} subtext="Based on entered per-kg rate" />
            <ResultMetricCard label="Insurance & Handling" value={formatMoney(result.insuranceCost + result.handling, currency)} subtext={`Ins: ${formatMoney(result.insuranceCost, currency)} · Fee: ${formatMoney(result.handling, currency)}`} />
          </div>
          <EstimateDisclaimer note="Live international carrier tariffs and destination customs duties are not fetched automatically. Verify final pricing with your freight forwarder or express courier." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. COURIER RATE CALCULATOR                                                 */
/* -------------------------------------------------------------------------- */
export const CourierRateCalculator: React.FC = () => {
  const [weight, setWeight] = useState('8');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [length, setLength] = useState('40');
  const [width, setWidth] = useState('30');
  const [height, setHeight] = useState('25');
  const [dimUnit, setDimUnit] = useState<'cm' | 'in'>('cm');
  const [distance, setDistance] = useState('280');
  const [distUnit, setDistUnit] = useState<'km' | 'mi'>('km');
  const [baseFee, setBaseFee] = useState('3.00');
  const [ratePerWeight, setRatePerWeight] = useState('1.40');
  const [ratePerDist, setRatePerDist] = useState('0.05');
  const [extraFee, setExtraFee] = useState('0');
  const [roundUp, setRoundUp] = useState(true);
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    actualKg: number;
    volKg: number;
    billedKg: number;
    weightCharge: number;
    distCharge: number;
    fixedFees: number;
    total: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const l = parseFloat(length);
    const wi = parseFloat(width);
    const h = parseFloat(height);
    const d = parseFloat(distance || '0');
    const b = parseFloat(baseFee || '0');
    const rw = parseFloat(ratePerWeight || '0');
    const rd = parseFloat(ratePerDist || '0');
    const ex = parseFloat(extraFee || '0');

    if ([w, l, wi, h].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Enter valid positive values for parcel weight and box dimensions.');
      setResult(null);
      return;
    }
    if ([d, b, rw, rd, ex].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Distance and rate inputs cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    const actualKg = toKg(w, weightUnit);
    const volKg = (toCm(l, dimUnit) * toCm(wi, dimUnit) * toCm(h, dimUnit)) / 5000;
    const rawChargeable = Math.max(actualKg, volKg);
    const billedKg = roundUp ? Math.ceil(rawChargeable) : rawChargeable;
    const weightCharge = billedKg * rw;
    const distCharge = d * rd;
    const fixedFees = b + ex;
    const total = weightCharge + distCharge + fixedFees;

    setResult({ actualKg, volKg, billedKg, weightCharge, distCharge, fixedFees, total });
  };

  const reset = () => {
    setWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setDistance('0');
    setBaseFee('0');
    setRatePerWeight('');
    setRatePerDist('0');
    setExtraFee('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="cr-w" className={LABEL_CLASS}>Parcel Weight</label>
          <div className="flex gap-2">
            <input id="cr-w" type="number" step="any" min="0.01" value={weight} onChange={(e) => setWeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Weight unit" value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cr-l" className={LABEL_CLASS}>Length ({dimUnit})</label>
          <input id="cr-l" type="number" step="any" min="0.1" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cr-wi" className={LABEL_CLASS}>Width ({dimUnit})</label>
          <input id="cr-wi" type="number" step="any" min="0.1" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cr-h" className={LABEL_CLASS}>Height & Unit</label>
          <div className="flex gap-2">
            <input id="cr-h" type="number" step="any" min="0.1" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Dimension unit" value={dimUnit} onChange={(e) => setDimUnit(e.target.value as 'cm' | 'in')} className={SELECT_CLASS}>
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="cr-base" className={LABEL_CLASS}>Base Courier Fee</label>
          <div className="flex gap-2">
            <input id="cr-base" type="number" step="any" min="0" value={baseFee} onChange={(e) => setBaseFee(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cr-rw" className={LABEL_CLASS}>Rate per kg</label>
          <input id="cr-rw" type="number" step="any" min="0" value={ratePerWeight} onChange={(e) => setRatePerWeight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cr-dist" className={LABEL_CLASS}>Distance (Optional)</label>
          <div className="flex gap-2">
            <input id="cr-dist" type="number" step="any" min="0" value={distance} onChange={(e) => setDistance(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Distance unit" value={distUnit} onChange={(e) => setDistUnit(e.target.value as 'km' | 'mi')} className={SELECT_CLASS}>
              <option value="km">km</option>
              <option value="mi">mi</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cr-rd" className={LABEL_CLASS}>Rate per {distUnit} (Optional)</label>
          <input id="cr-rd" type="number" step="any" min="0" value={ratePerDist} onChange={(e) => setRatePerDist(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div>
          <label htmlFor="cr-extra" className={LABEL_CLASS}>Additional Fee (COD / Remote Area)</label>
          <input id="cr-extra" type="number" step="any" min="0" value={extraFee} onChange={(e) => setExtraFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <label className="inline-flex items-center gap-2.5 text-sm text-[#17113A] dark:text-slate-200 pt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={roundUp}
            onChange={(e) => setRoundUp(e.target.checked)}
            className="w-4 h-4 rounded accent-[#5B21B6]"
          />
          <span>Round chargeable weight up to next whole kg</span>
        </label>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Courier Rate" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Estimated Courier Total" value={formatMoney(result.total, currency)} subtext="Based on entered courier tariff" highlight />
            <ResultMetricCard label="Billed Weight" value={`${formatNum(result.billedKg)} kg`} subtext={`Actual ${formatNum(result.actualKg)} · Vol ${formatNum(result.volKg)}`} />
            <ResultMetricCard label="Weight Charge" value={formatMoney(result.weightCharge, currency)} subtext="Chargeable kg × weight rate" />
            <ResultMetricCard label="Distance & Fixed Fees" value={formatMoney(result.distCharge + result.fixedFees, currency)} subtext={`Dist: ${formatMoney(result.distCharge, currency)} · Fixed: ${formatMoney(result.fixedFees, currency)}`} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. FREIGHT COST CALCULATOR                                                 */
/* -------------------------------------------------------------------------- */
export const FreightCostCalculator: React.FC = () => {
  const [mode, setMode] = useState<'sea-lcl' | 'sea-fcl' | 'air-freight' | 'road'>('sea-lcl');
  const [weightKg, setWeightKg] = useState('1800');
  const [volumeCbm, setVolumeCbm] = useState('3.6');
  const [unitsCount, setUnitsCount] = useState('1');
  const [freightRate, setFreightRate] = useState('85');
  const [terminalFees, setTerminalFees] = useState('190');
  const [fuelSurchargePct, setFuelSurchargePct] = useState('8');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    billableUnits: number;
    unitLabel: string;
    basisNote: string;
    baseFreight: number;
    fuelCost: number;
    terminal: number;
    total: number;
  } | null>(null);

  const rateLabelByMode: Record<typeof mode, string> = {
    'sea-lcl': 'Rate per W/M (CBM or Metric Tonne)',
    'sea-fcl': 'Rate per Full Container (FCL)',
    'air-freight': 'Rate per Chargeable kg',
    road: 'Rate per Load / Truck / Shipment',
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const wKg = parseFloat(weightKg);
    const cbm = parseFloat(volumeCbm);
    const cnt = parseFloat(unitsCount || '1');
    const rate = parseFloat(freightRate);
    const term = parseFloat(terminalFees || '0');
    const fuel = parseFloat(fuelSurchargePct || '0');

    if ([wKg, cbm, rate].some((n) => Number.isNaN(n) || n <= 0) || Number.isNaN(cnt) || cnt <= 0) {
      setError('Enter valid positive values for weight, volume, and freight rate.');
      setResult(null);
      return;
    }
    if (Number.isNaN(term) || term < 0 || Number.isNaN(fuel) || fuel < 0) {
      setError('Terminal fees and fuel surcharge cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    let billableUnits = 0;
    let unitLabel = '';
    let basisNote = '';

    if (mode === 'sea-lcl') {
      const tonnes = wKg / 1000;
      billableUnits = Math.max(cbm, tonnes);
      unitLabel = 'W/M (Rev. Tons)';
      basisNote = cbm >= tonnes ? `Billed on Volume (${formatNum(cbm, 2)} CBM vs ${formatNum(tonnes, 2)} MT)` : `Billed on Weight (${formatNum(tonnes, 2)} MT vs ${formatNum(cbm, 2)} CBM)`;
    } else if (mode === 'air-freight') {
      const airVolKg = cbm * 166.67;
      billableUnits = Math.max(wKg, airVolKg);
      unitLabel = 'Chargeable kg';
      basisNote = airVolKg >= wKg ? `Volumetric (${formatNum(airVolKg, 1)} kg vs ${formatNum(wKg, 1)} kg actual)` : `Actual Weight (${formatNum(wKg, 1)} kg vs ${formatNum(airVolKg, 1)} kg vol)`;
    } else if (mode === 'sea-fcl') {
      billableUnits = cnt;
      unitLabel = cnt === 1 ? 'Container' : 'Containers';
      basisNote = `Cargo density: ${formatNum(wKg / cbm, 1)} kg/CBM`;
    } else {
      billableUnits = cnt;
      unitLabel = cnt === 1 ? 'Truck Load' : 'Truck Loads';
      basisNote = `Gross load: ${formatNum(wKg)} kg · ${formatNum(cbm, 2)} CBM`;
    }

    const baseFreight = billableUnits * rate;
    const fuelCost = baseFreight * (fuel / 100);
    const total = baseFreight + fuelCost + term;

    setResult({ billableUnits, unitLabel, basisNote, baseFreight, fuelCost, terminal: term, total });
  };

  const reset = () => {
    setWeightKg('');
    setVolumeCbm('');
    setUnitsCount('1');
    setFreightRate('');
    setTerminalFees('0');
    setFuelSurchargePct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="fc-mode" className={LABEL_CLASS}>Freight Transport Type</label>
          <select id="fc-mode" value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className={`${SELECT_CLASS} w-full`}>
            <option value="sea-lcl">Ocean Freight – Sea LCL (W/M Pricing)</option>
            <option value="sea-fcl">Ocean Freight – Full Container (FCL)</option>
            <option value="air-freight">Commercial Air Freight (1 CBM = 166.67 kg)</option>
            <option value="road">Road Freight – FTL / Dedicated Truck</option>
          </select>
        </div>
        <div>
          <label htmlFor="fc-weight" className={LABEL_CLASS}>Total Gross Weight (kg)</label>
          <input id="fc-weight" type="number" step="any" min="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="fc-cbm" className={LABEL_CLASS}>Total Volume (CBM / m³)</label>
          <input id="fc-cbm" type="number" step="any" min="0.001" value={volumeCbm} onChange={(e) => setVolumeCbm(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={mode === 'sea-fcl' || mode === 'road' ? '' : 'sm:col-span-2'}>
          <label htmlFor="fc-rate" className={LABEL_CLASS}>{rateLabelByMode[mode]}</label>
          <div className="flex gap-2">
            <input id="fc-rate" type="number" step="any" min="0.01" value={freightRate} onChange={(e) => setFreightRate(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        {(mode === 'sea-fcl' || mode === 'road') && (
          <div>
            <label htmlFor="fc-count" className={LABEL_CLASS}>
              {mode === 'sea-fcl' ? 'Number of Containers' : 'Number of Trucks'}
            </label>
            <input id="fc-count" type="number" step="1" min="1" value={unitsCount} onChange={(e) => setUnitsCount(e.target.value)} className={INPUT_CLASS} />
          </div>
        )}
        <div>
          <label htmlFor="fc-fuel" className={LABEL_CLASS}>Fuel / BAF Surcharge (%)</label>
          <input id="fc-fuel" type="number" step="any" min="0" value={fuelSurchargePct} onChange={(e) => setFuelSurchargePct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="fc-term" className={LABEL_CLASS}>Terminal / Doc Fees (THC, B/L)</label>
          <input id="fc-term" type="number" step="any" min="0" value={terminalFees} onChange={(e) => setTerminalFees(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Freight Cost" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Estimated Freight Total" value={formatMoney(result.total, currency)} subtext={result.basisNote} highlight />
            <ResultMetricCard label="Billable Quantity" value={`${formatNum(result.billableUnits)} ${result.unitLabel}`} subtext="Calculated per freight mode rules" />
            <ResultMetricCard label="Base Freight" value={formatMoney(result.baseFreight, currency)} subtext="Before surcharges & port fees" />
            <ResultMetricCard label="Fuel & Terminal Fees" value={formatMoney(result.fuelCost + result.terminal, currency)} subtext={`Fuel: ${formatMoney(result.fuelCost, currency)} · Fees: ${formatMoney(result.terminal, currency)}`} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 18. SHIPPING PROFIT CALCULATOR                                             */
/* -------------------------------------------------------------------------- */
export const ShippingProfitCalculator: React.FC = () => {
  const [revenuePerOrder, setRevenuePerOrder] = useState('9.50');
  const [carrierCost, setCarrierCost] = useState('6.80');
  const [packagingCost, setPackagingCost] = useState('1.10');
  const [handlingCost, setHandlingCost] = useState('0.40');
  const [insuranceCost, setInsuranceCost] = useState('0.20');
  const [orders, setOrders] = useState('150');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    expensePerOrder: number;
    netPerOrder: number;
    marginPct: number | null;
    totalRevenue: number;
    totalExpense: number;
    totalNet: number;
    orderCount: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rev = parseFloat(revenuePerOrder || '0');
    const car = parseFloat(carrierCost || '0');
    const pkg = parseFloat(packagingCost || '0');
    const hdl = parseFloat(handlingCost || '0');
    const ins = parseFloat(insuranceCost || '0');
    const qty = parseInt(orders || '1', 10);

    if ([rev, car, pkg, hdl, ins].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Revenue and cost values must be zero or positive numbers.');
      setResult(null);
      return;
    }
    if (Number.isNaN(qty) || qty < 1) {
      setError('Number of shipments must be at least 1.');
      setResult(null);
      return;
    }
    setError(null);

    const expensePerOrder = car + pkg + hdl + ins;
    const netPerOrder = rev - expensePerOrder;
    const marginPct = rev > 0 ? (netPerOrder / rev) * 100 : null;
    const totalRevenue = rev * qty;
    const totalExpense = expensePerOrder * qty;
    const totalNet = netPerOrder * qty;

    setResult({ expensePerOrder, netPerOrder, marginPct, totalRevenue, totalExpense, totalNet, orderCount: qty });
  };

  const reset = () => {
    setRevenuePerOrder('0');
    setCarrierCost('');
    setPackagingCost('0');
    setHandlingCost('0');
    setInsuranceCost('0');
    setOrders('1');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sp-rev" className={LABEL_CLASS}>Shipping Revenue Charged (per Order)</label>
          <div className="flex gap-2">
            <input id="sp-rev" type="number" step="any" min="0" value={revenuePerOrder} onChange={(e) => setRevenuePerOrder(e.target.value)} placeholder="0 for free shipping" className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="sp-car" className={LABEL_CLASS}>Carrier Shipping Expense (per Order)</label>
          <input id="sp-car" type="number" step="any" min="0" value={carrierCost} onChange={(e) => setCarrierCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sp-pkg" className={LABEL_CLASS}>Packaging Cost (Box, Tape, Labels)</label>
          <input id="sp-pkg" type="number" step="any" min="0" value={packagingCost} onChange={(e) => setPackagingCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sp-hdl" className={LABEL_CLASS}>Fulfillment / Pick & Pack Handling</label>
          <input id="sp-hdl" type="number" step="any" min="0" value={handlingCost} onChange={(e) => setHandlingCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sp-ins" className={LABEL_CLASS}>Insurance / Payment Surcharges</label>
          <input id="sp-ins" type="number" step="any" min="0" value={insuranceCost} onChange={(e) => setInsuranceCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="sp-qty" className={LABEL_CLASS}>Number of Shipments</label>
          <input id="sp-qty" type="number" step="1" min="1" value={orders} onChange={(e) => setOrders(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Shipping Profit" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard
              label={result.netPerOrder >= 0 ? 'Net Profit per Order' : 'Net Loss / Subsidy per Order'}
              value={formatMoney(result.netPerOrder, currency)}
              subtext={
                result.marginPct !== null
                  ? `Shipping Margin: ${formatNum(result.marginPct, 1)}%`
                  : 'Free-shipping subsidy per order'
              }
              highlight
            />
            <ResultMetricCard
              label="Total Cost per Order"
              value={formatMoney(result.expensePerOrder, currency)}
              subtext="Break-even shipping charge"
            />
            <ResultMetricCard
              label={`Batch Revenue (${result.orderCount})`}
              value={formatMoney(result.totalRevenue, currency)}
              subtext={`Total Expenses: ${formatMoney(result.totalExpense, currency)}`}
            />
            <ResultMetricCard
              label={`Total Batch ${result.totalNet >= 0 ? 'Profit' : 'Loss'}`}
              value={formatMoney(result.totalNet, currency)}
              subtext={result.totalNet >= 0 ? 'Positive shipping contribution' : 'Build into product margin'}
            />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};
