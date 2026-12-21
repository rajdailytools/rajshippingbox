import React, { useState } from 'react';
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
  toCm,
  toKg,
} from './CalculatorShared';

/* -------------------------------------------------------------------------- */
/* 19. DOMESTIC SHIPPING COST CALCULATOR                                      */
/* -------------------------------------------------------------------------- */
export const DomesticShippingCostCalculator: React.FC = () => {
  const [zone, setZone] = useState<'local' | 'regional' | 'national'>('regional');
  const [weight, setWeight] = useState('4');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [length, setLength] = useState('35');
  const [width, setWidth] = useState('25');
  const [height, setHeight] = useState('20');
  const [dimUnit, setDimUnit] = useState<'cm' | 'in'>('cm');
  const [divisor, setDivisor] = useState('4000');
  const [baseRate, setBaseRate] = useState('3.50');
  const [perUnitRate, setPerUnitRate] = useState('1.80');
  const [codFee, setCodFee] = useState('1.50');
  const [taxPct, setTaxPct] = useState('18');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    actualKg: number;
    volKg: number;
    chargeableKg: number;
    subtotal: number;
    taxAmount: number;
    total: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const l = parseFloat(length);
    const wi = parseFloat(width);
    const h = parseFloat(height);
    const div = parseFloat(divisor);
    const base = parseFloat(baseRate || '0');
    const rate = parseFloat(perUnitRate || '0');
    const cod = parseFloat(codFee || '0');
    const tax = parseFloat(taxPct || '0');

    if ([w, l, wi, h, div].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Enter valid positive numbers for weight, dimensions, and divisor.');
      setResult(null);
      return;
    }
    if ([base, rate, cod, tax].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Rates, COD fee, and tax percentage cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    const actualKg = toKg(w, weightUnit);
    const volKg = (toCm(l, dimUnit) * toCm(wi, dimUnit) * toCm(h, dimUnit)) / div;
    const chargeableKg = Math.max(actualKg, volKg);
    const subtotal = base + chargeableKg * rate + cod;
    const taxAmount = subtotal * (tax / 100);
    setResult({ actualKg, volKg, chargeableKg, subtotal, taxAmount, total: subtotal + taxAmount });
  };

  const reset = () => {
    setWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setBaseRate('0');
    setPerUnitRate('');
    setCodFee('0');
    setTaxPct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="dsc-zone" className={LABEL_CLASS}>Domestic Delivery Zone</label>
          <select id="dsc-zone" value={zone} onChange={(e) => setZone(e.target.value as typeof zone)} className={`${SELECT_CLASS} w-full`}>
            <option value="local">Local / Intra-City</option>
            <option value="regional">Regional / State</option>
            <option value="national">National / Cross-Zone</option>
          </select>
        </div>
        <div>
          <label htmlFor="dsc-wt" className={LABEL_CLASS}>Actual Weight</label>
          <div className="flex gap-2">
            <input id="dsc-wt" type="number" step="any" min="0.01" value={weight} onChange={(e) => setWeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Weight unit" value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="dsc-div" className={LABEL_CLASS}>DIM Factor (cm³/kg)</label>
          <select id="dsc-div" value={divisor} onChange={(e) => setDivisor(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            <option value="4000">4000 (Surface / Road)</option>
            <option value="5000">5000 (Express Courier)</option>
            <option value="6000">6000 (Air Cargo)</option>
          </select>
        </div>
        <div>
          <label htmlFor="dsc-cur" className={LABEL_CLASS}>Currency</label>
          <select id="dsc-cur" value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="dsc-l" className={LABEL_CLASS}>Length ({dimUnit})</label>
          <input id="dsc-l" type="number" step="any" min="0.1" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="dsc-w" className={LABEL_CLASS}>Width ({dimUnit})</label>
          <input id="dsc-w" type="number" step="any" min="0.1" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="dsc-h" className={LABEL_CLASS}>Height & Unit</label>
          <div className="flex gap-2">
            <input id="dsc-h" type="number" step="any" min="0.1" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Dimension unit" value={dimUnit} onChange={(e) => setDimUnit(e.target.value as 'cm' | 'in')} className={SELECT_CLASS}>
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="dsc-base" className={LABEL_CLASS}>Base Pickup Fee</label>
          <input id="dsc-base" type="number" step="any" min="0" value={baseRate} onChange={(e) => setBaseRate(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="dsc-rate" className={LABEL_CLASS}>Rate per Chargeable kg</label>
          <input id="dsc-rate" type="number" step="any" min="0" value={perUnitRate} onChange={(e) => setPerUnitRate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="dsc-cod" className={LABEL_CLASS}>COD / Residential Surcharge</label>
          <input id="dsc-cod" type="number" step="any" min="0" value={codFee} onChange={(e) => setCodFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="dsc-tax" className={LABEL_CLASS}>GST / VAT / Sales Tax (%)</label>
          <input id="dsc-tax" type="number" step="any" min="0" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Domestic Cost"
        copyText={result ? `Domestic Shipping (${zone}): ${formatMoney(result.total, currency)} (Chargeable: ${formatNum(result.chargeableKg)} kg)` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Total Domestic Estimate" value={formatMoney(result.total, currency)} subtext={`Zone: ${zone.charAt(0).toUpperCase() + zone.slice(1)}`} highlight />
            <ResultMetricCard label="Chargeable Weight" value={`${formatNum(result.chargeableKg)} kg`} subtext={`Actual ${formatNum(result.actualKg)} · Vol ${formatNum(result.volKg)}`} />
            <ResultMetricCard label="Pre-Tax Subtotal" value={formatMoney(result.subtotal, currency)} subtext="Base + Weight + Surcharge" />
            <ResultMetricCard label={`Tax (${taxPct}%)`} value={formatMoney(result.taxAmount, currency)} subtext="User-entered tax rate" />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 20. EXPRESS SHIPPING COST CALCULATOR                                       */
/* -------------------------------------------------------------------------- */
export const ExpressShippingCostCalculator: React.FC = () => {
  const [tier, setTier] = useState<'standard-express' | 'next-day' | 'same-day'>('next-day');
  const [weightKg, setWeightKg] = useState('2.5');
  const [baseRate, setBaseRate] = useState('12');
  const [perKgRate, setPerKgRate] = useState('6.50');
  const [priorityFee, setPriorityFee] = useState('8');
  const [fuelPct, setFuelPct] = useState('12');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    basePlusWeight: number;
    fuelCost: number;
    total: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weightKg);
    const b = parseFloat(baseRate || '0');
    const r = parseFloat(perKgRate || '0');
    const p = parseFloat(priorityFee || '0');
    const f = parseFloat(fuelPct || '0');

    if (Number.isNaN(w) || w <= 0 || [b, r, p, f].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Enter a positive weight and non-negative express rate inputs.');
      setResult(null);
      return;
    }
    setError(null);
    const basePlusWeight = b + w * r + p;
    const fuelCost = basePlusWeight * (f / 100);
    setResult({ basePlusWeight, fuelCost, total: basePlusWeight + fuelCost });
  };

  const reset = () => {
    setWeightKg('');
    setBaseRate('0');
    setPerKgRate('');
    setPriorityFee('0');
    setFuelPct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="esc-tier" className={LABEL_CLASS}>Express Service Tier</label>
          <select id="esc-tier" value={tier} onChange={(e) => setTier(e.target.value as typeof tier)} className={`${SELECT_CLASS} w-full`}>
            <option value="standard-express">Standard Express</option>
            <option value="next-day">Next-Day Priority Air</option>
            <option value="same-day">Same-Day Urgent Courier</option>
          </select>
        </div>
        <div>
          <label htmlFor="esc-w" className={LABEL_CLASS}>Chargeable Weight (kg)</label>
          <input id="esc-w" type="number" step="any" min="0.01" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="esc-cur" className={LABEL_CLASS}>Currency</label>
          <select id="esc-cur" value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="esc-b" className={LABEL_CLASS}>Base Express Fee</label>
          <input id="esc-b" type="number" step="any" min="0" value={baseRate} onChange={(e) => setBaseRate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="esc-r" className={LABEL_CLASS}>Per-kg Express Rate</label>
          <input id="esc-r" type="number" step="any" min="0" value={perKgRate} onChange={(e) => setPerKgRate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="esc-p" className={LABEL_CLASS}>Urgent / Priority Surcharge</label>
          <input id="esc-p" type="number" step="any" min="0" value={priorityFee} onChange={(e) => setPriorityFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="esc-f" className={LABEL_CLASS}>Fuel Surcharge (%)</label>
          <input id="esc-f" type="number" step="any" min="0" value={fuelPct} onChange={(e) => setFuelPct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Estimate Express Cost"
        copyText={result ? `Express Shipping Estimate (${tier}): ${formatMoney(result.total, currency)}` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ResultMetricCard label="Total Express Estimate" value={formatMoney(result.total, currency)} subtext={tier.replace('-', ' ').toUpperCase()} highlight />
            <ResultMetricCard label="Freight & Priority Base" value={formatMoney(result.basePlusWeight, currency)} subtext="Before fuel adjustment" />
            <ResultMetricCard label={`Fuel Surcharge (${fuelPct}%)`} value={formatMoney(result.fuelCost, currency)} />
          </div>
          <EstimateDisclaimer note="This tool models user-entered express rate assumptions and does not guarantee next-day or same-day delivery commitments." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 21. SHIPPING INSURANCE COST CALCULATOR                                     */
/* -------------------------------------------------------------------------- */
export const ShippingInsuranceCostCalculator: React.FC = () => {
  const [goodsValue, setGoodsValue] = useState('5000');
  const [freightValue, setFreightValue] = useState('450');
  const [upliftPct, setUpliftPct] = useState('10');
  const [premiumRatePct, setPremiumRatePct] = useState('0.85');
  const [minPremium, setMinPremium] = useState('25');
  const [deductiblePct, setDeductiblePct] = useState('1');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    insuredSum: number;
    rawPremium: number;
    appliedPremium: number;
    deductibleAmount: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(goodsValue);
    const f = parseFloat(freightValue || '0');
    const u = parseFloat(upliftPct || '0');
    const r = parseFloat(premiumRatePct);
    const m = parseFloat(minPremium || '0');
    const d = parseFloat(deductiblePct || '0');

    if (Number.isNaN(g) || g <= 0 || Number.isNaN(r) || r < 0 || [f, u, m, d].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Enter a valid positive cargo value and non-negative percentages/fees.');
      setResult(null);
      return;
    }
    setError(null);
    const insuredSum = (g + f) * (1 + u / 100);
    const rawPremium = insuredSum * (r / 100);
    const appliedPremium = Math.max(rawPremium, m);
    const deductibleAmount = insuredSum * (d / 100);
    setResult({ insuredSum, rawPremium, appliedPremium, deductibleAmount });
  };

  const reset = () => {
    setGoodsValue('');
    setFreightValue('0');
    setUpliftPct('10');
    setPremiumRatePct('');
    setMinPremium('0');
    setDeductiblePct('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ins-g" className={LABEL_CLASS}>Declared Goods Value</label>
          <div className="flex gap-2">
            <input id="ins-g" type="number" step="any" min="0.01" value={goodsValue} onChange={(e) => setGoodsValue(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT_CLASS}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="ins-f" className={LABEL_CLASS}>Freight / Shipping Value</label>
          <input id="ins-f" type="number" step="any" min="0" value={freightValue} onChange={(e) => setFreightValue(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ins-u" className={LABEL_CLASS}>Valuation Uplift % (Commonly 10% for CIF+10%)</label>
          <input id="ins-u" type="number" step="any" min="0" value={upliftPct} onChange={(e) => setUpliftPct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ins-r" className={LABEL_CLASS}>Insurance Rate (%)</label>
          <input id="ins-r" type="number" step="any" min="0" value={premiumRatePct} onChange={(e) => setPremiumRatePct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ins-m" className={LABEL_CLASS}>Minimum Policy Premium</label>
          <input id="ins-m" type="number" step="any" min="0" value={minPremium} onChange={(e) => setMinPremium(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ins-d" className={LABEL_CLASS}>Deductible / Excess (%)</label>
          <input id="ins-d" type="number" step="any" min="0" value={deductiblePct} onChange={(e) => setDeductiblePct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Insurance Cost"
        copyText={result ? `Insured Sum: ${formatMoney(result.insuredSum, currency)} | Est. Premium: ${formatMoney(result.appliedPremium, currency)}` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Estimated Premium" value={formatMoney(result.appliedPremium, currency)} subtext={result.appliedPremium > result.rawPremium ? 'Minimum policy fee applied' : `Rate: ${premiumRatePct}%`} highlight />
            <ResultMetricCard label="Total Insured Value" value={formatMoney(result.insuredSum, currency)} subtext={`Includes +${upliftPct}% uplift`} />
            <ResultMetricCard label="Calculated Raw Premium" value={formatMoney(result.rawPremium, currency)} />
            <ResultMetricCard label="Est. Claim Deductible" value={formatMoney(result.deductibleAmount, currency)} subtext={`${deductiblePct}% excess`} />
          </div>
          <EstimateDisclaimer note="Actual cargo insurance quotes depend on commodity risk class, route, packaging, ICC clause coverage, and insurer underwriting terms." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 22. PACKAGE DIMENSION CONVERTER                                            */
/* -------------------------------------------------------------------------- */
export const PackageDimensionConverter: React.FC = () => {
  const [length, setLength] = useState('60');
  const [width, setWidth] = useState('40');
  const [height, setHeight] = useState('30');
  const [unit, setUnit] = useState<'cm' | 'in' | 'mm' | 'm' | 'ft'>('cm');
  const [error, setError] = useState<string | null>(null);

  const l = parseFloat(length);
  const w = parseFloat(width);
  const h = parseFloat(height);
  const valid = !Number.isNaN(l) && !Number.isNaN(w) && !Number.isNaN(h) && l > 0 && w > 0 && h > 0;

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) setError('Enter valid positive package Length, Width, and Height.');
    else setError(null);
  };

  const reset = () => {
    setLength('');
    setWidth('');
    setHeight('');
    setError(null);
  };

  const lCm = valid ? toCm(l, unit) : 0;
  const wCm = valid ? toCm(w, unit) : 0;
  const hCm = valid ? toCm(h, unit) : 0;
  const cbm = (lCm * wCm * hCm) / 1_000_000;
  const lIn = lCm / 2.54;
  const wIn = wCm / 2.54;
  const hIn = hCm / 2.54;
  const girthCm = lCm + 2 * (wCm + hCm);

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="pdc-l" className={LABEL_CLASS}>Length</label>
          <input id="pdc-l" type="number" step="any" min="0.01" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pdc-w" className={LABEL_CLASS}>Width</label>
          <input id="pdc-w" type="number" step="any" min="0.01" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pdc-h" className={LABEL_CLASS}>Height</label>
          <input id="pdc-h" type="number" step="any" min="0.01" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pdc-u" className={LABEL_CLASS}>Input Unit</label>
          <select id="pdc-u" value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className={`${SELECT_CLASS} w-full`}>
            <option value="cm">Centimetres (cm)</option>
            <option value="in">Inches (in)</option>
            <option value="mm">Millimetres (mm)</option>
            <option value="m">Metres (m)</option>
            <option value="ft">Feet (ft)</option>
          </select>
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Convert Dimensions"
        copyText={valid ? `${formatNum(lCm, 1)}×${formatNum(wCm, 1)}×${formatNum(hCm, 1)} cm | ${formatNum(lIn, 2)}×${formatNum(wIn, 2)}×${formatNum(hIn, 2)} in | ${formatNum(cbm, 4)} CBM` : undefined}
      />

      {valid && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ResultMetricCard label="Centimetres (cm)" value={`${formatNum(lCm, 1)} × ${formatNum(wCm, 1)} × ${formatNum(hCm, 1)}`} subtext={`L+Girth: ${formatNum(girthCm, 1)} cm`} highlight />
          <ResultMetricCard label="Inches (in)" value={`${formatNum(lIn, 2)} × ${formatNum(wIn, 2)} × ${formatNum(hIn, 2)}`} subtext={`L+Girth: ${formatNum(girthCm / 2.54, 1)} in`} />
          <ResultMetricCard label="Millimetres (mm)" value={`${formatNum(lCm * 10, 0)} × ${formatNum(wCm * 10, 0)} × ${formatNum(hCm * 10, 0)}`} />
          <ResultMetricCard label="Metres (m)" value={`${formatNum(lCm / 100, 3)} × ${formatNum(wCm / 100, 3)} × ${formatNum(hCm / 100, 3)}`} />
          <ResultMetricCard label="Volume (CBM)" value={`${formatNum(cbm, 4)} m³`} subtext={`${formatNum(cbm * 35.3147, 2)} CFT`} />
          <ResultMetricCard label="Cubic Inches" value={`${formatNum(lIn * wIn * hIn, 1)} in³`} subtext={`${formatNum((lIn * wIn * hIn) / 1728, 3)} ft³`} />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 23. PALLET LOAD CALCULATOR                                                 */
/* -------------------------------------------------------------------------- */
const PALLET_PRESETS = {
  euro: { name: 'EUR / EPAL Pallet (120 × 80 cm)', l: 120, w: 80, tareKg: 25 },
  us: { name: 'US GMA Pallet (121.9 × 101.6 cm)', l: 121.9, w: 101.6, tareKg: 22 },
  uk: { name: 'UK Standard Pallet (120 × 100 cm)', l: 120, w: 100, tareKg: 24 },
  custom: { name: 'Custom Pallet Base (cm)', l: 120, w: 100, tareKg: 20 },
};

export const PalletLoadCalculator: React.FC = () => {
  const [preset, setPreset] = useState<keyof typeof PALLET_PRESETS>('euro');
  const [pL, setPL] = useState('120');
  const [pW, setPW] = useState('80');
  const [maxHeight, setMaxHeight] = useState('150');
  const [palletHeight, setPalletHeight] = useState('14.4');
  const [tareKg, setTareKg] = useState('25');
  const [boxL, setBoxL] = useState('40');
  const [boxW, setBoxW] = useState('30');
  const [boxH, setBoxH] = useState('25');
  const [boxKg, setBoxKg] = useState('8');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    perLayer: number;
    layers: number;
    totalBoxes: number;
    loadedHeightCm: number;
    grossKg: number;
    palletCbm: number;
    arrangement: string;
  } | null>(null);

  const handlePreset = (key: keyof typeof PALLET_PRESETS) => {
    setPreset(key);
    setPL(String(PALLET_PRESETS[key].l));
    setPW(String(PALLET_PRESETS[key].w));
    setTareKg(String(PALLET_PRESETS[key].tareKg));
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const pl = parseFloat(pL);
    const pw = parseFloat(pW);
    const mh = parseFloat(maxHeight);
    const ph = parseFloat(palletHeight || '0');
    const tare = parseFloat(tareKg || '0');
    const bl = parseFloat(boxL);
    const bw = parseFloat(boxW);
    const bh = parseFloat(boxH);
    const bkg = parseFloat(boxKg || '0');

    if ([pl, pw, mh, bl, bw, bh].some((n) => Number.isNaN(n) || n <= 0) || mh <= ph) {
      setError('Enter valid positive dimensions and ensure max pallet height exceeds base pallet height.');
      setResult(null);
      return;
    }
    setError(null);

    const optA = Math.floor(pl / bl) * Math.floor(pw / bw);
    const optB = Math.floor(pl / bw) * Math.floor(pw / bl);
    const perLayer = Math.max(optA, optB);
    const arrangement =
      optA >= optB
        ? `${Math.floor(pl / bl)} × ${Math.floor(pw / bw)} per layer`
        : `${Math.floor(pl / bw)} × ${Math.floor(pw / bl)} per layer (rotated 90°)`;
    const usableH = mh - ph;
    const layers = Math.floor(usableH / bh);
    const totalBoxes = perLayer * layers;
    const loadedHeightCm = ph + layers * bh;
    const grossKg = tare + totalBoxes * bkg;
    const palletCbm = (pl * pw * loadedHeightCm) / 1_000_000;

    setResult({ perLayer, layers, totalBoxes, loadedHeightCm, grossKg, palletCbm, arrangement });
  };

  const reset = () => {
    handlePreset('euro');
    setBoxL('');
    setBoxW('');
    setBoxH('');
    setBoxKg('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="pl-preset" className={LABEL_CLASS}>Standard Pallet Preset</label>
          <select id="pl-preset" value={preset} onChange={(e) => handlePreset(e.target.value as keyof typeof PALLET_PRESETS)} className={`${SELECT_CLASS} w-full`}>
            {Object.entries(PALLET_PRESETS).map(([k, v]) => (
              <option key={k} value={k}>{v.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pl-l" className={LABEL_CLASS}>Pallet Length (cm)</label>
          <input id="pl-l" type="number" step="any" min="10" value={pL} onChange={(e) => { setPreset('custom'); setPL(e.target.value); }} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pl-w" className={LABEL_CLASS}>Pallet Width (cm)</label>
          <input id="pl-w" type="number" step="any" min="10" value={pW} onChange={(e) => { setPreset('custom'); setPW(e.target.value); }} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div>
          <label htmlFor="pl-bl" className={LABEL_CLASS}>Box L (cm)</label>
          <input id="pl-bl" type="number" step="any" min="1" value={boxL} onChange={(e) => setBoxL(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pl-bw" className={LABEL_CLASS}>Box W (cm)</label>
          <input id="pl-bw" type="number" step="any" min="1" value={boxW} onChange={(e) => setBoxW(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pl-bh" className={LABEL_CLASS}>Box H (cm)</label>
          <input id="pl-bh" type="number" step="any" min="1" value={boxH} onChange={(e) => setBoxH(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pl-bkg" className={LABEL_CLASS}>Box Wt (kg)</label>
          <input id="pl-bkg" type="number" step="any" min="0" value={boxKg} onChange={(e) => setBoxKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pl-mh" className={LABEL_CLASS}>Max Load H (cm)</label>
          <input id="pl-mh" type="number" step="any" min="20" value={maxHeight} onChange={(e) => setMaxHeight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="pl-tare" className={LABEL_CLASS}>Pallet Tare (kg)</label>
          <input id="pl-tare" type="number" step="any" min="0" value={tareKg} onChange={(e) => setTareKg(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Calculate Pallet Load"
        copyText={result ? `Pallet Fit: ${result.totalBoxes} boxes (${result.perLayer}/layer × ${result.layers} layers), Gross: ${formatNum(result.grossKg, 1)} kg, ${formatNum(result.palletCbm, 3)} CBM` : undefined}
      />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Total Cartons / Pallet" value={result.totalBoxes.toLocaleString()} subtext={result.arrangement} highlight />
            <ResultMetricCard label="Layers × Boxes/Layer" value={`${result.layers} × ${result.perLayer}`} subtext={`Total height: ${formatNum(result.loadedHeightCm, 1)} cm`} />
            <ResultMetricCard label="Gross Pallet Weight" value={`${formatNum(result.grossKg, 1)} kg`} subtext={`Includes ${tareKg} kg pallet tare`} />
            <ResultMetricCard label="Pallet Volume (CBM)" value={`${formatNum(result.palletCbm, 3)} m³`} subtext="Footprint × stacked height" />
          </div>
          <EstimateDisclaimer note="Real palletizing also depends on overhang limits, carton compression strength, wrap tension, and racking/air-cargo height caps." />
        </div>
      )}
    </form>
  );
};
