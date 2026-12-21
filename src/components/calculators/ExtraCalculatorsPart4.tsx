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
/* 40. AIR FREIGHT CALCULATOR                                                 */
/* -------------------------------------------------------------------------- */
export const AirFreightCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [actualKg, setActualKg] = useState('85');
  const [length, setLength] = useState('60');
  const [width, setWidth] = useState('45');
  const [height, setHeight] = useState('40');
  const [qty, setQty] = useState('4');
  const [dimUnit, setDimUnit] = useState<'cm' | 'in'>('cm');
  const [ratePerKg, setRatePerKg] = useState('4.80');
  const [fscPerKg, setFscPerKg] = useState('0.65');
  const [sccPerKg, setSccPerKg] = useState('0.20');
  const [awbFee, setAwbFee] = useState('45');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    volKg: number;
    chargeableKg: number;
    baseAir: number;
    surcharges: number;
    total: number;
    basis: string;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const act = parseFloat(actualKg);
    const l = parseFloat(length);
    const w = parseFloat(width);
    const h = parseFloat(height);
    const q = parseFloat(qty);
    const rate = parseFloat(ratePerKg || '0');
    const fsc = parseFloat(fscPerKg || '0');
    const scc = parseFloat(sccPerKg || '0');
    const awb = parseFloat(awbFee || '0');

    if ([act, l, w, h, q].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Enter valid positive values for weight, dimensions, and quantity.');
      setResult(null);
      return;
    }
    setError(null);
    const lCm = toCm(l, dimUnit);
    const wCm = toCm(w, dimUnit);
    const hCm = toCm(h, dimUnit);
    const volKg = ((lCm * wCm * hCm) / 6000) * q;
    const chargeableKg = Math.ceil(Math.max(act, volKg) * 2) / 2;
    const baseAir = chargeableKg * rate;
    const surcharges = chargeableKg * (fsc + scc) + awb;
    setResult({
      volKg,
      chargeableKg,
      baseAir,
      surcharges,
      total: baseAir + surcharges,
      basis: volKg >= act ? 'Volumetric (IATA 6000)' : 'Actual Gross Weight',
    });
  };

  const reset = () => {
    setActualKg('85');
    setLength('60');
    setWidth('45');
    setHeight('40');
    setQty('4');
    setRatePerKg('4.80');
    setFscPerKg('0.65');
    setSccPerKg('0.20');
    setAwbFee('45');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Total Actual Weight (kg)</label>
          <input type="number" step="0.1" min="0" value={actualKg} onChange={(e) => setActualKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Count (Qty)</label>
          <input type="number" step="1" min="1" value={qty} onChange={(e) => setQty(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Dimension Unit</label>
          <select value={dimUnit} onChange={(e) => setDimUnit(e.target.value as 'cm' | 'in')} className={`${SELECT_CLASS} w-full`}>
            <option value="cm">Centimetres (cm)</option>
            <option value="in">Inches (in)</option>
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Length ({dimUnit})</label>
          <input type="number" step="0.1" min="0" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Width ({dimUnit})</label>
          <input type="number" step="0.1" min="0" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Height ({dimUnit})</label>
          <input type="number" step="0.1" min="0" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Air Freight Rate / kg</label>
          <input type="number" step="0.01" min="0" value={ratePerKg} onChange={(e) => setRatePerKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Fuel Surcharge (FSC / kg)</label>
          <input type="number" step="0.01" min="0" value={fscPerKg} onChange={(e) => setFscPerKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Security (SCC / kg)</label>
          <input type="number" step="0.01" min="0" value={sccPerKg} onChange={(e) => setSccPerKg(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>AWB &amp; Handling Fee</label>
          <input type="number" step="0.01" min="0" value={awbFee} onChange={(e) => setAwbFee(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Air Freight Estimate: ${formatMoney(result.total, currency)} (${formatNum(result.chargeableKg, 1)} kg chargeable — ${result.basis})` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Estimated Air Freight" value={formatMoney(result.total, currency)} highlight subtext={result.basis} />
            <ResultMetricCard label="Chargeable Weight" value={`${formatNum(result.chargeableKg, 1)} kg`} subtext={`Vol: ${formatNum(result.volKg, 2)} kg`} />
            <ResultMetricCard label="Base Air Charge" value={formatMoney(result.baseAir, currency)} />
            <ResultMetricCard label="FSC + SCC + AWB" value={formatMoney(result.surcharges, currency)} />
          </div>
          <EstimateDisclaimer note="Uses IATA standard 6000 cm³/kg volumetric divisor and 0.5 kg ceiling rounding. Verify contract rates with your air cargo forwarder." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 41. AIR CARGO CHARGEABLE WEIGHT CALCULATOR                                 */
/* -------------------------------------------------------------------------- */
export const AirCargoChargeableWeightCalculator: React.FC = () => {
  const [grossWeight, setGrossWeight] = useState('120');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [cbm, setCbm] = useState('0.95');
  const [ratio, setRatio] = useState<'6000' | '5000'>('6000');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    actualKg: number;
    volKg: number;
    chargeableKg: number;
    chargeableLb: number;
    governedBy: string;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(grossWeight);
    const v = parseFloat(cbm);
    if (Number.isNaN(w) || w <= 0 || Number.isNaN(v) || v <= 0) {
      setError('Enter valid positive values for gross weight and total CBM.');
      setResult(null);
      return;
    }
    setError(null);
    const actualKg = toKg(w, weightUnit);
    const multiplier = ratio === '6000' ? 166.6667 : 200;
    const volKg = v * multiplier;
    const rawCharge = Math.max(actualKg, volKg);
    const chargeableKg = Math.ceil(rawCharge * 2) / 2;
    setResult({
      actualKg,
      volKg,
      chargeableKg,
      chargeableLb: chargeableKg * 2.20462262,
      governedBy: volKg > actualKg ? 'Volumetric Weight' : 'Actual Gross Weight',
    });
  };

  const reset = () => {
    setGrossWeight('120');
    setCbm('0.95');
    setRatio('6000');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Gross Cargo Weight</label>
          <div className="flex gap-2">
            <input type="number" step="0.1" min="0" value={grossWeight} onChange={(e) => setGrossWeight(e.target.value)} className={INPUT_CLASS} />
            <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label className={LABEL_CLASS}>Total Shipment Volume (CBM)</label>
          <input type="number" step="0.01" min="0" value={cbm} onChange={(e) => setCbm(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Air Cargo Ratio</label>
          <select value={ratio} onChange={(e) => setRatio(e.target.value as '6000' | '5000')} className={`${SELECT_CLASS} w-full`}>
            <option value="6000">IATA Standard (1:6000 · 166.67 kg/CBM)</option>
            <option value="5000">Air Express (1:5000 · 200 kg/CBM)</option>
          </select>
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Air Chargeable Weight: ${formatNum(result.chargeableKg, 1)} kg (${formatNum(result.chargeableLb, 1)} lb) — ${result.governedBy}` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Chargeable Weight" value={`${formatNum(result.chargeableKg, 1)} kg`} highlight subtext={result.governedBy} />
            <ResultMetricCard label="Chargeable (lb)" value={`${formatNum(result.chargeableLb, 1)} lb`} />
            <ResultMetricCard label="Actual Weight" value={`${formatNum(result.actualKg, 2)} kg`} />
            <ResultMetricCard label="Volumetric Equivalent" value={`${formatNum(result.volKg, 2)} kg`} />
          </div>
          <EstimateDisclaimer note="Airlines round chargeable weight up to the next 0.5 kg increment. Confirm divisor with your carrier." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 42. TRUCK LOAD CAPACITY CALCULATOR                                         */
/* -------------------------------------------------------------------------- */
const TRUCKS = {
  '14ft': { label: '14ft Box Truck', l: 420, w: 195, h: 195, payloadKg: 3500 },
  '20ft': { label: '20ft Rigid Truck', l: 600, w: 225, h: 220, payloadKg: 9000 },
  '26ft': { label: '26ft Box Truck', l: 780, w: 240, h: 240, payloadKg: 11000 },
  '40ft': { label: '40ft Trailer', l: 1200, w: 240, h: 255, payloadKg: 24000 },
  '53ft': { label: '53ft Dry Van', l: 1615, w: 250, h: 270, payloadKg: 20400 },
} as const;

export const TruckLoadCapacityCalculator: React.FC = () => {
  const [truckKey, setTruckKey] = useState<keyof typeof TRUCKS>('26ft');
  const [boxL, setBoxL] = useState('60');
  const [boxW, setBoxW] = useState('40');
  const [boxH, setBoxH] = useState('40');
  const [boxKg, setBoxKg] = useState('16');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    geomCount: number;
    maxCount: number;
    cappedByWeight: boolean;
    volUtilPct: number;
    totalKg: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const l = parseFloat(boxL);
    const w = parseFloat(boxW);
    const h = parseFloat(boxH);
    const kg = parseFloat(boxKg || '0');
    if ([l, w, h].some((n) => Number.isNaN(n) || n <= 0) || kg < 0) {
      setError('Enter valid positive carton dimensions in cm.');
      setResult(null);
      return;
    }
    setError(null);
    const t = TRUCKS[truckKey];
    const fitA = Math.floor(t.l / l) * Math.floor(t.w / w) * Math.floor(t.h / h);
    const fitB = Math.floor(t.l / w) * Math.floor(t.w / l) * Math.floor(t.h / h);
    const geomCount = Math.max(fitA, fitB);
    const wtCap = kg > 0 ? Math.floor(t.payloadKg / kg) : geomCount;
    const maxCount = Math.min(geomCount, wtCap);
    const truckCbm = (t.l * t.w * t.h) / 1_000_000;
    const loadCbm = ((l * w * h) / 1_000_000) * maxCount;
    setResult({
      geomCount,
      maxCount,
      cappedByWeight: wtCap < geomCount,
      volUtilPct: truckCbm > 0 ? (loadCbm / truckCbm) * 100 : 0,
      totalKg: maxCount * kg,
    });
  };

  const reset = () => {
    setBoxL('60');
    setBoxW('40');
    setBoxH('40');
    setBoxKg('16');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <label className={LABEL_CLASS}>Truck Type</label>
          <select value={truckKey} onChange={(e) => setTruckKey(e.target.value as keyof typeof TRUCKS)} className={`${SELECT_CLASS} w-full`}>
            {Object.entries(TRUCKS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Length (cm)</label>
          <input type="number" step="0.5" min="1" value={boxL} onChange={(e) => setBoxL(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Width (cm)</label>
          <input type="number" step="0.5" min="1" value={boxW} onChange={(e) => setBoxW(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Box Height (cm)</label>
          <input type="number" step="0.5" min="1" value={boxH} onChange={(e) => setBoxH(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Weight per Box (kg)</label>
          <input type="number" step="0.1" min="0" value={boxKg} onChange={(e) => setBoxKg(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `${TRUCKS[truckKey].label}: up to ${result.maxCount} cartons (${result.totalKg.toLocaleString()} kg, ${formatNum(result.volUtilPct, 1)}% vol)` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Max Cartons Fit" value={result.maxCount.toLocaleString()} highlight subtext={result.cappedByWeight ? 'Payload capped' : 'Volume capped'} />
            <ResultMetricCard label="Total Cargo Weight" value={`${result.totalKg.toLocaleString()} kg`} subtext={`Max: ${TRUCKS[truckKey].payloadKg.toLocaleString()} kg`} />
            <ResultMetricCard label="Volume Utilization" value={`${formatNum(result.volUtilPct, 1)}%`} />
            <ResultMetricCard label="Geometric Space Fit" value={`${result.geomCount.toLocaleString()} boxes`} />
          </div>
          <EstimateDisclaimer note="Upright uniform-carton geometric estimate. Real loading must account for pallets, wheel wells, strapping, and axle weight distribution." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 43. ROAD FREIGHT CALCULATOR                                                */
/* -------------------------------------------------------------------------- */
export const RoadFreightCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [distance, setDistance] = useState('520');
  const [distUnit, setDistUnit] = useState<'km' | 'mi'>('km');
  const [ratePerDist, setRatePerDist] = useState('1.85');
  const [tolls, setTolls] = useState('65');
  const [loadingFee, setLoadingFee] = useState('80');
  const [driverStopFee, setDriverStopFee] = useState('45');
  const [fuelSurchargePct, setFuelSurchargePct] = useState('10');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    baseHaul: number;
    fuelSurcharge: number;
    extras: number;
    total: number;
    effPerDist: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const d = parseFloat(distance);
    const r = parseFloat(ratePerDist);
    const t = parseFloat(tolls || '0');
    const l = parseFloat(loadingFee || '0');
    const ds = parseFloat(driverStopFee || '0');
    const f = parseFloat(fuelSurchargePct || '0');
    if (Number.isNaN(d) || d <= 0 || Number.isNaN(r) || r < 0) {
      setError('Enter valid positive distance and rate values.');
      setResult(null);
      return;
    }
    setError(null);
    const baseHaul = d * r;
    const fuelSurcharge = baseHaul * (f / 100);
    const extras = t + l + ds;
    const total = baseHaul + fuelSurcharge + extras;
    setResult({ baseHaul, fuelSurcharge, extras, total, effPerDist: total / d });
  };

  const reset = () => {
    setDistance('520');
    setRatePerDist('1.85');
    setTolls('65');
    setLoadingFee('80');
    setDriverStopFee('45');
    setFuelSurchargePct('10');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Route Distance</label>
          <div className="flex gap-2">
            <input type="number" step="1" min="1" value={distance} onChange={(e) => setDistance(e.target.value)} className={INPUT_CLASS} />
            <select value={distUnit} onChange={(e) => setDistUnit(e.target.value as 'km' | 'mi')} className={SELECT_CLASS}>
              <option value="km">km</option>
              <option value="mi">mi</option>
            </select>
          </div>
        </div>
        <div>
          <label className={LABEL_CLASS}>Rate per {distUnit}</label>
          <input type="number" step="0.01" min="0" value={ratePerDist} onChange={(e) => setRatePerDist(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Fuel Surcharge (%)</label>
          <input type="number" step="0.1" min="0" value={fuelSurchargePct} onChange={(e) => setFuelSurchargePct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Highway Tolls</label>
          <input type="number" step="0.01" min="0" value={tolls} onChange={(e) => setTolls(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Loading / Unloading Fee</label>
          <input type="number" step="0.01" min="0" value={loadingFee} onChange={(e) => setLoadingFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Extra Stop / Detention Fee</label>
          <input type="number" step="0.01" min="0" value={driverStopFee} onChange={(e) => setDriverStopFee(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Road Freight Estimate: ${formatMoney(result.total, currency)} (${formatMoney(result.effPerDist, currency)}/${distUnit})` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Total Road Freight" value={formatMoney(result.total, currency)} highlight />
            <ResultMetricCard label={`All-In Rate / ${distUnit}`} value={formatMoney(result.effPerDist, currency)} />
            <ResultMetricCard label="Base Linehaul" value={formatMoney(result.baseHaul, currency)} />
            <ResultMetricCard label="Fuel + Extras" value={formatMoney(result.fuelSurcharge + result.extras, currency)} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 44. WAREHOUSE SPACE CALCULATOR                                             */
/* -------------------------------------------------------------------------- */
export const WarehouseSpaceCalculator: React.FC = () => {
  const [palletCount, setPalletCount] = useState('120');
  const [palletAreaSqm, setPalletAreaSqm] = useState('1.2');
  const [stackTiers, setStackTiers] = useState('3');
  const [aisleBufferPct, setAisleBufferPct] = useState('45');
  const [stagingPct, setStagingPct] = useState('15');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    footprintSqm: number;
    aisleSqm: number;
    totalSqm: number;
    totalSqft: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const pallets = parseFloat(palletCount);
    const pArea = parseFloat(palletAreaSqm);
    const tiers = parseFloat(stackTiers);
    const aisle = parseFloat(aisleBufferPct || '0');
    const stage = parseFloat(stagingPct || '0');
    if ([pallets, pArea, tiers].some((n) => Number.isNaN(n) || n <= 0) || aisle < 0 || stage < 0) {
      setError('Enter valid positive values for pallet count, area, and stack tiers.');
      setResult(null);
      return;
    }
    setError(null);
    const groundPositions = Math.ceil(pallets / tiers);
    const footprintSqm = groundPositions * pArea;
    const totalSqm = footprintSqm * (1 + (aisle + stage) / 100);
    setResult({
      footprintSqm,
      aisleSqm: totalSqm - footprintSqm,
      totalSqm,
      totalSqft: totalSqm * 10.7639,
    });
  };

  const reset = () => {
    setPalletCount('120');
    setPalletAreaSqm('1.2');
    setStackTiers('3');
    setAisleBufferPct('45');
    setStagingPct('15');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className={LABEL_CLASS}>Total Pallets Stored</label>
          <input type="number" step="1" min="1" value={palletCount} onChange={(e) => setPalletCount(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Pallet Footprint (m²)</label>
          <input type="number" step="0.1" min="0.2" value={palletAreaSqm} onChange={(e) => setPalletAreaSqm(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Stack / Rack Levels</label>
          <input type="number" step="1" min="1" value={stackTiers} onChange={(e) => setStackTiers(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Aisle Allowance (%)</label>
          <input type="number" step="1" min="0" value={aisleBufferPct} onChange={(e) => setAisleBufferPct(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Staging / Dock (%)</label>
          <input type="number" step="1" min="0" value={stagingPct} onChange={(e) => setStagingPct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Required Warehouse Space: ${formatNum(result.totalSqm, 1)} m² (${formatNum(result.totalSqft, 0)} sq ft)` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Recommended Area (m²)" value={`${formatNum(result.totalSqm, 1)} m²`} highlight />
            <ResultMetricCard label="Recommended Area (sq ft)" value={`${formatNum(result.totalSqft, 0)} sq ft`} />
            <ResultMetricCard label="Rack Footprint" value={`${formatNum(result.footprintSqm, 1)} m²`} />
            <ResultMetricCard label="Aisles & Staging" value={`${formatNum(result.aisleSqm, 1)} m²`} />
          </div>
          <EstimateDisclaimer note="Planning estimate only. Standard forklift aisles typically add 40–60% on top of pallet rack footprints." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 45. INVENTORY TURNOVER CALCULATOR                                          */
/* -------------------------------------------------------------------------- */
export const InventoryTurnoverCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [annualCogs, setAnnualCogs] = useState('480000');
  const [beginningInv, setBeginningInv] = useState('90000');
  const [endingInv, setEndingInv] = useState('70000');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    avgInv: number;
    turnoverRatio: number;
    dioDays: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const cogs = parseFloat(annualCogs);
    const beg = parseFloat(beginningInv);
    const end = parseFloat(endingInv);
    if ([cogs, beg, end].some((n) => Number.isNaN(n) || n < 0) || beg + end <= 0) {
      setError('Enter valid non-negative figures and ensure average inventory is greater than 0.');
      setResult(null);
      return;
    }
    setError(null);
    const avgInv = (beg + end) / 2;
    const turnoverRatio = cogs / avgInv;
    const dioDays = turnoverRatio > 0 ? 365 / turnoverRatio : 0;
    setResult({ avgInv, turnoverRatio, dioDays });
  };

  const reset = () => {
    setAnnualCogs('480000');
    setBeginningInv('90000');
    setEndingInv('70000');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Annual COGS</label>
          <input type="number" step="100" min="0" value={annualCogs} onChange={(e) => setAnnualCogs(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Beginning Inventory</label>
          <input type="number" step="100" min="0" value={beginningInv} onChange={(e) => setBeginningInv(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Ending Inventory</label>
          <input type="number" step="100" min="0" value={endingInv} onChange={(e) => setEndingInv(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Inventory Turnover: ${formatNum(result.turnoverRatio, 2)}x/year | Days Inventory Outstanding: ${formatNum(result.dioDays, 1)} days` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ResultMetricCard label="Inventory Turnover Ratio" value={`${formatNum(result.turnoverRatio, 2)}×`} highlight subtext="Turns per year" />
            <ResultMetricCard label="Days Sales of Inventory" value={`${formatNum(result.dioDays, 1)} days`} subtext="Average holding cycle" />
            <ResultMetricCard label="Average Inventory Value" value={formatMoney(result.avgInv, currency)} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 46. SHIPPING MARKUP CALCULATOR                                             */
/* -------------------------------------------------------------------------- */
export const ShippingMarkupCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [mode, setMode] = useState<'markup' | 'margin'>('markup');
  const [shippingCost, setShippingCost] = useState('12.50');
  const [percentage, setPercentage] = useState('25');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    chargePrice: number;
    profit: number;
    effectiveMarkup: number;
    effectiveMargin: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const cost = parseFloat(shippingCost);
    const pct = parseFloat(percentage);
    if (Number.isNaN(cost) || cost <= 0 || Number.isNaN(pct) || pct < 0) {
      setError('Enter valid positive shipping cost and non-negative percentage.');
      setResult(null);
      return;
    }
    if (mode === 'margin' && pct >= 100) {
      setError('Target gross margin must be below 100%.');
      setResult(null);
      return;
    }
    setError(null);
    const chargePrice = mode === 'markup' ? cost * (1 + pct / 100) : cost / (1 - pct / 100);
    const profit = chargePrice - cost;
    setResult({
      chargePrice,
      profit,
      effectiveMarkup: (profit / cost) * 100,
      effectiveMargin: (profit / chargePrice) * 100,
    });
  };

  const reset = () => {
    setShippingCost('12.50');
    setPercentage('25');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8FF] dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E]">
        <button type="button" onClick={() => setMode('markup')} className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${mode === 'markup' ? 'bg-[#5B21B6] text-white' : 'text-[#64748B] hover:text-[#17113A] dark:hover:text-white'}`}>
          By Markup %
        </button>
        <button type="button" onClick={() => setMode('margin')} className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${mode === 'margin' ? 'bg-[#5B21B6] text-white' : 'text-[#64748B] hover:text-[#17113A] dark:hover:text-white'}`}>
          By Target Margin %
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Your Actual Shipping Cost</label>
          <input type="number" step="0.01" min="0" value={shippingCost} onChange={(e) => setShippingCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>{mode === 'markup' ? 'Markup Percentage (%)' : 'Target Gross Margin (%)'}</label>
          <input type="number" step="0.5" min="0" value={percentage} onChange={(e) => setPercentage(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Charge Customer: ${formatMoney(result.chargePrice, currency)} (Profit: ${formatMoney(result.profit, currency)} | Markup: ${formatNum(result.effectiveMarkup, 1)}% | Margin: ${formatNum(result.effectiveMargin, 1)}%)` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Suggested Customer Price" value={formatMoney(result.chargePrice, currency)} highlight />
            <ResultMetricCard label="Profit per Shipment" value={formatMoney(result.profit, currency)} />
            <ResultMetricCard label="Effective Markup" value={`${formatNum(result.effectiveMarkup, 1)}%`} />
            <ResultMetricCard label="Effective Margin" value={`${formatNum(result.effectiveMargin, 1)}%`} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};
