import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  CalcActionButtons,
  CalcErrorBanner,
  EstimateDisclaimer,
  INPUT_CLASS,
  LABEL_CLASS,
  ResultMetricCard,
  SELECT_CLASS,
  formatNum,
  toCm,
  toKg,
} from './CalculatorShared';

/* -------------------------------------------------------------------------- */
/* 4. VOLUMETRIC WEIGHT CALCULATOR                                            */
/* -------------------------------------------------------------------------- */
export const VolumetricWeightCalculator: React.FC = () => {
  const [length, setLength] = useState('60');
  const [width, setWidth] = useState('40');
  const [height, setHeight] = useState('35');
  const [unit, setUnit] = useState<'cm' | 'm' | 'mm' | 'in'>('cm');
  const [qty, setQty] = useState('3');
  const [divisorPreset, setDivisorPreset] = useState<'5000' | '6000' | '4000' | '139' | '166' | 'custom'>('5000');
  const [customDivisor, setCustomDivisor] = useState('5000');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    singleKg: number;
    totalKg: number;
    totalLb: number;
    totalCbm: number;
    usedFormula: string;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const l = parseFloat(length);
    const w = parseFloat(width);
    const h = parseFloat(height);
    const count = parseInt(qty || '1', 10);
    const divVal = divisorPreset === 'custom' ? parseFloat(customDivisor) : parseFloat(divisorPreset);

    if ([l, w, h, divVal].some((n) => Number.isNaN(n) || n <= 0) || Number.isNaN(count) || count < 1) {
      setError('Enter valid positive dimensions, divisor, and package quantity.');
      setResult(null);
      return;
    }
    setError(null);

    const lCm = toCm(l, unit);
    const wCm = toCm(w, unit);
    const hCm = toCm(h, unit);
    const singleCbm = (lCm * wCm * hCm) / 1_000_000;

    let singleKg = 0;
    let usedFormula = '';
    if (divisorPreset === '139' || divisorPreset === '166') {
      const lIn = lCm / 2.54;
      const wIn = wCm / 2.54;
      const hIn = hCm / 2.54;
      const singleLb = (lIn * wIn * hIn) / divVal;
      singleKg = singleLb * 0.45359237;
      usedFormula = `(L × W × H in³) ÷ ${divVal} lb`;
    } else {
      singleKg = (lCm * wCm * hCm) / divVal;
      usedFormula = `(L × W × H cm³) ÷ ${divVal} kg`;
    }

    const totalKg = singleKg * count;
    const totalLb = totalKg * 2.20462262;
    setResult({ singleKg, totalKg, totalLb, totalCbm: singleCbm * count, usedFormula });
  };

  const reset = () => {
    setLength('');
    setWidth('');
    setHeight('');
    setQty('1');
    setDivisorPreset('5000');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="vw-l" className={LABEL_CLASS}>Length</label>
          <input id="vw-l" type="number" step="any" min="0.1" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="vw-w" className={LABEL_CLASS}>Width</label>
          <input id="vw-w" type="number" step="any" min="0.1" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="vw-h" className={LABEL_CLASS}>Height</label>
          <input id="vw-h" type="number" step="any" min="0.1" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="vw-unit" className={LABEL_CLASS}>Unit</label>
          <select id="vw-unit" value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className={`${SELECT_CLASS} w-full`}>
            <option value="cm">Centimetres (cm)</option>
            <option value="m">Metres (m)</option>
            <option value="mm">Millimetres (mm)</option>
            <option value="in">Inches (in)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="vw-div" className={LABEL_CLASS}>Volumetric Divisor</label>
          <select id="vw-div" value={divisorPreset} onChange={(e) => setDivisorPreset(e.target.value as typeof divisorPreset)} className={`${SELECT_CLASS} w-full`}>
            <option value="5000">5000 cm³/kg – Express Courier (Standard)</option>
            <option value="6000">6000 cm³/kg – Air Freight (IATA)</option>
            <option value="4000">4000 cm³/kg – Domestic Surface / Road</option>
            <option value="139">139 in³/lb – International Imperial</option>
            <option value="166">166 in³/lb – Domestic Imperial</option>
            <option value="custom">Custom Divisor (cm³/kg)</option>
          </select>
        </div>
        {divisorPreset === 'custom' && (
          <div>
            <label htmlFor="vw-cdiv" className={LABEL_CLASS}>Custom Divisor (cm³/kg)</label>
            <input id="vw-cdiv" type="number" step="any" min="100" value={customDivisor} onChange={(e) => setCustomDivisor(e.target.value)} className={INPUT_CLASS} />
          </div>
        )}
        <div>
          <label htmlFor="vw-qty" className={LABEL_CLASS}>Quantity of Packages</label>
          <input id="vw-qty" type="number" step="1" min="1" value={qty} onChange={(e) => setQty(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Volumetric Weight" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Total Volumetric Weight" value={`${formatNum(result.totalKg)} kg`} subtext={result.usedFormula} highlight />
            <ResultMetricCard label="Total in Pounds" value={`${formatNum(result.totalLb)} lb`} subtext="Converted exact equivalent" />
            <ResultMetricCard label="Per-Package Vol. Weight" value={`${formatNum(result.singleKg)} kg`} subtext={`${formatNum(result.singleKg * 2.20462262)} lb per carton`} />
            <ResultMetricCard label="Total Shipment Volume" value={`${formatNum(result.totalCbm, 4)} CBM`} subtext={`${formatNum(result.totalCbm * 35.3147, 2)} CFT`} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. CHARGEABLE WEIGHT CALCULATOR                                            */
/* -------------------------------------------------------------------------- */
export const ChargeableWeightCalculator: React.FC = () => {
  const [actualWeight, setActualWeight] = useState('7.5');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [length, setLength] = useState('50');
  const [width, setWidth] = useState('40');
  const [height, setHeight] = useState('30');
  const [dimUnit, setDimUnit] = useState<'cm' | 'in'>('cm');
  const [divisor, setDivisor] = useState('5000');
  const [pieces, setPieces] = useState('2');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    totalActualKg: number;
    totalVolKg: number;
    chargeableKg: number;
    roundedHalfKg: number;
    billedBy: 'Volumetric Weight' | 'Actual Gross Weight' | 'Equal (Actual = Volumetric)';
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(actualWeight);
    const l = parseFloat(length);
    const wi = parseFloat(width);
    const h = parseFloat(height);
    const div = parseFloat(divisor);
    const qty = parseInt(pieces || '1', 10);

    if ([w, l, wi, h, div].some((n) => Number.isNaN(n) || n <= 0) || Number.isNaN(qty) || qty < 1) {
      setError('Enter valid positive values for weight, box dimensions, divisor, and piece count.');
      setResult(null);
      return;
    }
    setError(null);

    const totalActualKg = toKg(w, weightUnit) * qty;
    const singleVolKg = (toCm(l, dimUnit) * toCm(wi, dimUnit) * toCm(h, dimUnit)) / div;
    const totalVolKg = singleVolKg * qty;
    const chargeableKg = Math.max(totalActualKg, totalVolKg);
    const roundedHalfKg = Math.ceil(chargeableKg * 2) / 2;

    let billedBy: 'Volumetric Weight' | 'Actual Gross Weight' | 'Equal (Actual = Volumetric)' = 'Actual Gross Weight';
    if (Math.abs(totalVolKg - totalActualKg) < 0.005) billedBy = 'Equal (Actual = Volumetric)';
    else if (totalVolKg > totalActualKg) billedBy = 'Volumetric Weight';

    setResult({ totalActualKg, totalVolKg, chargeableKg, roundedHalfKg, billedBy });
  };

  const reset = () => {
    setActualWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setPieces('1');
    setDivisor('5000');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cw-w" className={LABEL_CLASS}>Actual Gross Weight (per Piece)</label>
          <div className="flex gap-2">
            <input id="cw-w" type="number" step="any" min="0.01" value={actualWeight} onChange={(e) => setActualWeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Weight unit" value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cw-div" className={LABEL_CLASS}>Volumetric Divisor (cm³/kg)</label>
          <select id="cw-div" value={divisor} onChange={(e) => setDivisor(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            <option value="5000">5000 (Express Courier)</option>
            <option value="6000">6000 (Air Freight IATA)</option>
            <option value="4000">4000 (Road / Regional)</option>
          </select>
        </div>
        <div>
          <label htmlFor="cw-qty" className={LABEL_CLASS}>Number of Identical Pieces</label>
          <input id="cw-qty" type="number" step="1" min="1" value={pieces} onChange={(e) => setPieces(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cw-l" className={LABEL_CLASS}>Length ({dimUnit})</label>
          <input id="cw-l" type="number" step="any" min="0.1" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cw-wi" className={LABEL_CLASS}>Width ({dimUnit})</label>
          <input id="cw-wi" type="number" step="any" min="0.1" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cw-h" className={LABEL_CLASS}>Height & Unit</label>
          <div className="flex gap-2">
            <input id="cw-h" type="number" step="any" min="0.1" value={height} onChange={(e) => setHeight(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Dimension unit" value={dimUnit} onChange={(e) => setDimUnit(e.target.value as 'cm' | 'in')} className={SELECT_CLASS}>
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Compare & Calculate" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Chargeable Weight" value={`${formatNum(result.chargeableKg)} kg`} subtext={`Billed by ${result.billedBy}`} highlight />
            <ResultMetricCard label="Total Actual Weight" value={`${formatNum(result.totalActualKg)} kg`} subtext={`${formatNum(result.totalActualKg * 2.20462262)} lb`} />
            <ResultMetricCard label="Total Volumetric Weight" value={`${formatNum(result.totalVolKg)} kg`} subtext={`${formatNum(result.totalVolKg * 2.20462262)} lb`} />
            <ResultMetricCard label="Rounded (0.5 kg Step)" value={`${formatNum(result.roundedHalfKg, 1)} kg`} subtext="Common express billing step" />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. CONTAINER LOADING CALCULATOR                                            */
/* -------------------------------------------------------------------------- */
const CONTAINERS = {
  '20ft': { name: '20ft Standard Dry', l: 589, w: 235, h: 239, payloadKg: 28200 },
  '40ft': { name: '40ft Standard Dry', l: 1203, w: 235, h: 239, payloadKg: 26700 },
  '40hc': { name: '40ft High Cube', l: 1203, w: 235, h: 269, payloadKg: 26500 },
  custom: { name: 'Custom Container', l: 589, w: 235, h: 239, payloadKg: 25000 },
};

export const ContainerLoadingCalculator: React.FC = () => {
  const [preset, setPreset] = useState<keyof typeof CONTAINERS>('20ft');
  const [cL, setCL] = useState('589');
  const [cW, setCW] = useState('235');
  const [cH, setCH] = useState('239');
  const [maxPayload, setMaxPayload] = useState('28200');
  const [bL, setBL] = useState('50');
  const [bW, setBW] = useState('40');
  const [bH, setBH] = useState('35');
  const [boxUnit, setBoxUnit] = useState<'cm' | 'm' | 'mm' | 'in'>('cm');
  const [boxWeightKg, setBoxWeightKg] = useState('12');
  const [keepUpright, setKeepUpright] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    geomMax: number;
    weightCappedMax: number;
    finalEstimate: number;
    limitedByWeight: boolean;
    utilizationPct: number;
    containerCbm: number;
    cargoCbm: number;
    totalCargoKg: number;
    bestArrangement: string;
  } | null>(null);

  const handlePreset = (key: keyof typeof CONTAINERS) => {
    setPreset(key);
    const spec = CONTAINERS[key];
    setCL(String(spec.l));
    setCW(String(spec.w));
    setCH(String(spec.h));
    setMaxPayload(String(spec.payloadKg));
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const cl = parseFloat(cL);
    const cw = parseFloat(cW);
    const ch = parseFloat(cH);
    const payload = parseFloat(maxPayload || '0');
    const bl = parseFloat(bL);
    const bw = parseFloat(bW);
    const bh = parseFloat(bH);
    const bwKg = parseFloat(boxWeightKg || '0');

    if ([cl, cw, ch, bl, bw, bh].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Enter valid positive container and package dimensions.');
      setResult(null);
      return;
    }
    if (Number.isNaN(payload) || payload < 0 || Number.isNaN(bwKg) || bwKg < 0) {
      setError('Weight values cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);

    const boxLCm = toCm(bl, boxUnit);
    const boxWCm = toCm(bw, boxUnit);
    const boxHCm = toCm(bh, boxUnit);

    const orientations: [number, number, number][] = keepUpright
      ? [
          [boxLCm, boxWCm, boxHCm],
          [boxWCm, boxLCm, boxHCm],
        ]
      : [
          [boxLCm, boxWCm, boxHCm],
          [boxWCm, boxLCm, boxHCm],
          [boxLCm, boxHCm, boxWCm],
          [boxHCm, boxLCm, boxWCm],
          [boxWCm, boxHCm, boxLCm],
          [boxHCm, boxWCm, boxLCm],
        ];

    let geomMax = 0;
    let bestArrangement = '0 × 0 × 0';

    for (const [ol, ow, oh] of orientations) {
      const nL = Math.floor(cl / ol);
      const nW = Math.floor(cw / ow);
      const nH = Math.floor(ch / oh);
      const fit = nL * nW * nH;
      if (fit > geomMax) {
        geomMax = fit;
        bestArrangement = `${nL} along length × ${nW} across width × ${nH} stacked high`;
      }
    }

    const weightCappedMax = bwKg > 0 && payload > 0 ? Math.floor(payload / bwKg) : geomMax;
    const limitedByWeight = bwKg > 0 && payload > 0 && weightCappedMax < geomMax;
    const finalEstimate = Math.min(geomMax, weightCappedMax);

    const containerCbm = (cl * cw * ch) / 1_000_000;
    const cargoCbm = (finalEstimate * boxLCm * boxWCm * boxHCm) / 1_000_000;
    const utilizationPct = containerCbm > 0 ? (cargoCbm / containerCbm) * 100 : 0;
    const totalCargoKg = finalEstimate * bwKg;

    setResult({
      geomMax,
      weightCappedMax,
      finalEstimate,
      limitedByWeight,
      utilizationPct,
      containerCbm,
      cargoCbm,
      totalCargoKg,
      bestArrangement,
    });
  };

  const reset = () => {
    handlePreset('20ft');
    setBL('');
    setBW('');
    setBH('');
    setBoxWeightKg('0');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <label htmlFor="cl-preset" className={LABEL_CLASS}>Container Size Preset</label>
          <select id="cl-preset" value={preset} onChange={(e) => handlePreset(e.target.value as keyof typeof CONTAINERS)} className={`${SELECT_CLASS} w-full`}>
            <option value="20ft">20ft Standard Dry (589 × 235 × 239 cm)</option>
            <option value="40ft">40ft Standard Dry (1203 × 235 × 239 cm)</option>
            <option value="40hc">40ft High Cube (1203 × 235 × 269 cm)</option>
            <option value="custom">Custom Internal Dimensions (cm)</option>
          </select>
        </div>
        <div>
          <label htmlFor="cl-cl" className={LABEL_CLASS}>Internal L (cm)</label>
          <input id="cl-cl" type="number" step="any" min="10" value={cL} onChange={(e) => { setPreset('custom'); setCL(e.target.value); }} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cl-cw" className={LABEL_CLASS}>Internal W (cm)</label>
          <input id="cl-cw" type="number" step="any" min="10" value={cW} onChange={(e) => { setPreset('custom'); setCW(e.target.value); }} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cl-ch" className={LABEL_CLASS}>Internal H (cm)</label>
          <input id="cl-ch" type="number" step="any" min="10" value={cH} onChange={(e) => { setPreset('custom'); setCH(e.target.value); }} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="cl-bl" className={LABEL_CLASS}>Package Length</label>
          <input id="cl-bl" type="number" step="any" min="0.1" value={bL} onChange={(e) => setBL(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cl-bw" className={LABEL_CLASS}>Package Width</label>
          <input id="cl-bw" type="number" step="any" min="0.1" value={bW} onChange={(e) => setBW(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cl-bh" className={LABEL_CLASS}>Package Height & Unit</label>
          <div className="flex gap-2">
            <input id="cl-bh" type="number" step="any" min="0.1" value={bH} onChange={(e) => setBH(e.target.value)} className={INPUT_CLASS} />
            <select aria-label="Package dimension unit" value={boxUnit} onChange={(e) => setBoxUnit(e.target.value as typeof boxUnit)} className={SELECT_CLASS}>
              <option value="cm">cm</option>
              <option value="m">m</option>
              <option value="mm">mm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cl-bwt" className={LABEL_CLASS}>Package Weight (kg, Optional)</label>
          <input id="cl-bwt" type="number" step="any" min="0" value={boxWeightKg} onChange={(e) => setBoxWeightKg(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div>
          <label htmlFor="cl-pay" className={LABEL_CLASS}>Container Max Payload Limit (kg)</label>
          <input id="cl-pay" type="number" step="any" min="0" value={maxPayload} onChange={(e) => setMaxPayload(e.target.value)} className={INPUT_CLASS} />
        </div>
        <label className="inline-flex items-center gap-2.5 text-sm text-[#17113A] dark:text-slate-200 pt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={keepUpright}
            onChange={(e) => setKeepUpright(e.target.checked)}
            className="w-4 h-4 rounded accent-[#5B21B6]"
          />
          <span>Keep packages upright ("This Side Up" – rotate on floor only)</span>
        </label>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Estimate Container Fit" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard
              label="Estimated Packages Fitted"
              value={result.finalEstimate.toLocaleString()}
              subtext={
                result.limitedByWeight
                  ? `Capped by payload (Geom. fit: ${result.geomMax})`
                  : result.bestArrangement
              }
              highlight
            />
            <ResultMetricCard
              label="Volume Utilization"
              value={`${formatNum(result.utilizationPct, 1)}%`}
              subtext={`${formatNum(result.cargoCbm, 2)} / ${formatNum(result.containerCbm, 2)} CBM`}
            />
            <ResultMetricCard
              label="Total Cargo Weight"
              value={result.totalCargoKg > 0 ? `${formatNum(result.totalCargoKg, 0)} kg` : 'Not specified'}
              subtext={`Limit: ${parseFloat(maxPayload || '0').toLocaleString()} kg`}
            />
            <ResultMetricCard
              label="Geometric Space Max"
              value={result.geomMax.toLocaleString()}
              subtext={keepUpright ? 'Upright floor rotation' : '6-axis rotation tested'}
            />
          </div>
          <EstimateDisclaimer note="Important: This is a uniform geometric estimate. Real container loading also depends on package orientation requirements, pallets, door opening clearance, axle weight distribution, lashing/dunnage materials, and workplace safety regulations." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. CBM CALCULATOR                                                          */
/* -------------------------------------------------------------------------- */
interface CbmRow {
  id: number;
  length: string;
  width: string;
  height: string;
  qty: string;
  unit: 'cm' | 'm' | 'mm' | 'in';
}

export const CbmCalculator: React.FC = () => {
  const [rows, setRows] = useState<CbmRow[]>([
    { id: 1, length: '60', width: '40', height: '50', qty: '20', unit: 'cm' },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    totalCbm: number;
    totalCft: number;
    totalBoxes: number;
    airVolKg: number;
    pct20ft: number;
    pct40ft: number;
    pct40hc: number;
  } | null>(null);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now(), length: '40', width: '30', height: '30', qty: '5', unit: 'cm' },
    ]);
  };

  const removeRow = (id: number) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const updateRow = (id: number, field: keyof CbmRow, value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    let totalCbm = 0;
    let totalBoxes = 0;

    for (const row of rows) {
      const l = parseFloat(row.length);
      const w = parseFloat(row.width);
      const h = parseFloat(row.height);
      const q = parseInt(row.qty, 10);
      if ([l, w, h].some((n) => Number.isNaN(n) || n <= 0) || Number.isNaN(q) || q < 1) {
        setError('Please enter valid positive numbers for every carton row.');
        setResult(null);
        return;
      }
      const lM = toCm(l, row.unit) / 100;
      const wM = toCm(w, row.unit) / 100;
      const hM = toCm(h, row.unit) / 100;
      totalCbm += lM * wM * hM * q;
      totalBoxes += q;
    }

    setError(null);
    setResult({
      totalCbm,
      totalCft: totalCbm * 35.3146667,
      totalBoxes,
      airVolKg: totalCbm * 166.67,
      pct20ft: (totalCbm / 28) * 100,
      pct40ft: (totalCbm / 58) * 100,
      pct40hc: (totalCbm / 68) * 100,
    });
  };

  const reset = () => {
    setRows([{ id: 1, length: '', width: '', height: '', qty: '1', unit: 'cm' }]);
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-4">
      <div className="space-y-3">
        {rows.map((row, index) => (
          <div
            key={row.id}
            className="grid grid-cols-2 sm:grid-cols-6 gap-3 p-3.5 rounded-xl bg-[#FAF8FF]/70 dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E] items-end"
          >
            <div>
              <label className={LABEL_CLASS}>Length (#{index + 1})</label>
              <input type="number" step="any" min="0.1" value={row.length} onChange={(e) => updateRow(row.id, 'length', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Width</label>
              <input type="number" step="any" min="0.1" value={row.width} onChange={(e) => updateRow(row.id, 'width', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Height</label>
              <input type="number" step="any" min="0.1" value={row.height} onChange={(e) => updateRow(row.id, 'height', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Unit</label>
              <select value={row.unit} onChange={(e) => updateRow(row.id, 'unit', e.target.value)} className={`${SELECT_CLASS} w-full`}>
                <option value="cm">cm</option>
                <option value="m">m</option>
                <option value="mm">mm</option>
                <option value="in">in</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Quantity</label>
              <input type="number" step="1" min="1" value={row.qty} onChange={(e) => updateRow(row.id, 'qty', e.target.value)} className={INPUT_CLASS} />
            </div>
            <div className="flex justify-end">
              {rows.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  aria-label="Remove carton row"
                  className="px-3 py-2.5 rounded-xl border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-xs text-[#64748B] pb-2.5">Carton #{index + 1}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addRow}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B21B6] dark:text-[#A78BFA] hover:underline cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add Another Carton Size</span>
      </button>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate CBM" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Total Volume (CBM)" value={`${formatNum(result.totalCbm, 4)} m³`} subtext={`${result.totalBoxes} total carton(s)`} highlight />
            <ResultMetricCard label="Cubic Feet (CFT)" value={`${formatNum(result.totalCft, 2)} ft³`} subtext="1 CBM = 35.315 CFT" />
            <ResultMetricCard label="Air Freight Vol. Weight" value={`${formatNum(result.airVolKg, 1)} kg`} subtext="At 1 CBM = 166.67 kg ratio" />
            <ResultMetricCard label="Usable 20ft Share" value={`${formatNum(result.pct20ft, 1)}%`} subtext={`40ft: ${formatNum(result.pct40ft, 1)}% · 40HC: ${formatNum(result.pct40hc, 1)}%`} />
          </div>
          <EstimateDisclaimer note="Container share percentages use practical usable capacities (~28 CBM for 20ft, ~58 CBM for 40ft, ~68 CBM for 40ft HC)." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. CARGO WEIGHT CONVERTER                                                  */
/* -------------------------------------------------------------------------- */
export const CargoWeightConverter: React.FC = () => {
  const [value, setValue] = useState('450');
  const [unit, setUnit] = useState<'kg' | 'g' | 'lb' | 'mt' | 'oz'>('kg');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    kg: number;
    g: number;
    lb: number;
    mt: number;
    oz: number;
    shortTon: number;
  } | null>({
    kg: 450,
    g: 450000,
    lb: 992.08018,
    mt: 0.45,
    oz: 15873.2829,
    shortTon: 0.49604,
  });

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(value);
    if (Number.isNaN(num) || num < 0) {
      setError('Please enter a valid non-negative weight value.');
      setResult(null);
      return;
    }
    setError(null);
    const kg = toKg(num, unit);
    setResult({
      kg,
      g: kg * 1000,
      lb: kg * 2.20462262,
      mt: kg / 1000,
      oz: kg * 35.27396195,
      shortTon: (kg * 2.20462262) / 2000,
    });
  };

  const reset = () => {
    setValue('');
    setUnit('kg');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cwc-val" className={LABEL_CLASS}>Weight Value</label>
          <input id="cwc-val" type="number" step="any" min="0" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter weight" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="cwc-unit" className={LABEL_CLASS}>Source Weight Unit</label>
          <select id="cwc-unit" value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className={`${SELECT_CLASS} w-full`}>
            <option value="kg">Kilograms (kg)</option>
            <option value="g">Grams (g)</option>
            <option value="lb">Pounds (lb)</option>
            <option value="mt">Metric Tonnes (t / MT)</option>
            <option value="oz">Ounces (oz)</option>
          </select>
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Convert Cargo Weight" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ResultMetricCard label="Kilograms (kg)" value={`${formatNum(result.kg, 3)} kg`} highlight={unit !== 'kg'} />
            <ResultMetricCard label="Pounds (lb)" value={`${formatNum(result.lb, 3)} lb`} highlight={unit === 'kg'} />
            <ResultMetricCard label="Metric Tonnes (MT)" value={`${formatNum(result.mt, 4)} t`} subtext="1 MT = 1,000 kg" />
            <ResultMetricCard label="Grams (g)" value={`${formatNum(result.g, 1)} g`} />
            <ResultMetricCard label="Ounces (oz)" value={`${formatNum(result.oz, 2)} oz`} />
            <ResultMetricCard label="US Short Tons" value={`${formatNum(result.shortTon, 4)} ton`} subtext="1 Short Ton = 2,000 lb" />
          </div>
          <EstimateDisclaimer note="Conversions use standard international SI definitions (1 lb = 0.45359237 kg, 1 metric tonne = 1,000 kg)." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 15. PACKAGING SIZE CALCULATOR                                              */
/* -------------------------------------------------------------------------- */
export const PackagingSizeCalculator: React.FC = () => {
  const [itemL, setItemL] = useState('24');
  const [itemW, setItemW] = useState('18');
  const [itemH, setItemH] = useState('12');
  const [padding, setPadding] = useState('2.5');
  const [wall, setWall] = useState('0.4');
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [stackCount, setStackCount] = useState('1');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    innerL: number;
    innerW: number;
    innerH: number;
    outerL: number;
    outerW: number;
    outerH: number;
    outerCbm: number;
    volWeight5000: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const l = parseFloat(itemL);
    const w = parseFloat(itemW);
    const h = parseFloat(itemH);
    const pad = parseFloat(padding || '0');
    const wl = parseFloat(wall || '0');
    const stk = parseInt(stackCount || '1', 10);

    if ([l, w, h].some((n) => Number.isNaN(n) || n <= 0) || pad < 0 || wl < 0 || Number.isNaN(stk) || stk < 1) {
      setError('Enter valid positive item dimensions and non-negative padding and wall thickness.');
      setResult(null);
      return;
    }
    setError(null);

    const innerL = l + 2 * pad;
    const innerW = w + 2 * pad;
    const innerH = h * stk + 2 * pad;
    const outerL = innerL + 2 * wl;
    const outerW = innerW + 2 * wl;
    const outerH = innerH + 2 * wl;

    const oLCm = toCm(outerL, unit);
    const oWCm = toCm(outerW, unit);
    const oHCm = toCm(outerH, unit);
    const outerCbm = (oLCm * oWCm * oHCm) / 1_000_000;
    const volWeight5000 = (oLCm * oWCm * oHCm) / 5000;

    setResult({ innerL, innerW, innerH, outerL, outerW, outerH, outerCbm, volWeight5000 });
  };

  const reset = () => {
    setItemL('');
    setItemW('');
    setItemH('');
    setPadding('2');
    setWall('0.4');
    setStackCount('1');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="ps-l" className={LABEL_CLASS}>Item Length</label>
          <input id="ps-l" type="number" step="any" min="0.1" value={itemL} onChange={(e) => setItemL(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ps-w" className={LABEL_CLASS}>Item Width</label>
          <input id="ps-w" type="number" step="any" min="0.1" value={itemW} onChange={(e) => setItemW(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ps-h" className={LABEL_CLASS}>Item Height</label>
          <input id="ps-h" type="number" step="any" min="0.1" value={itemH} onChange={(e) => setItemH(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ps-u" className={LABEL_CLASS}>Unit</label>
          <select id="ps-u" value={unit} onChange={(e) => setUnit(e.target.value as 'cm' | 'in')} className={`${SELECT_CLASS} w-full`}>
            <option value="cm">Centimetres (cm)</option>
            <option value="in">Inches (in)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ps-pad" className={LABEL_CLASS}>Cushioning Allowance per Side ({unit})</label>
          <input id="ps-pad" type="number" step="any" min="0" value={padding} onChange={(e) => setPadding(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ps-wall" className={LABEL_CLASS}>Cardboard Wall Thickness ({unit})</label>
          <input id="ps-wall" type="number" step="any" min="0" value={wall} onChange={(e) => setWall(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="ps-stk" className={LABEL_CLASS}>Stacked Items in Box</label>
          <input id="ps-stk" type="number" step="1" min="1" value={stackCount} onChange={(e) => setStackCount(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <CalcErrorBanner message={error} />
      <CalcActionButtons onReset={reset} submitLabel="Calculate Package Size" />

      {result && (
        <div className="pt-5 mt-2 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard
              label="Recommended Outer Box"
              value={`${formatNum(result.outerL, 1)} × ${formatNum(result.outerW, 1)} × ${formatNum(result.outerH, 1)} ${unit}`}
              subtext="External carrier-scanned size"
              highlight
            />
            <ResultMetricCard
              label="Recommended Inner Box"
              value={`${formatNum(result.innerL, 1)} × ${formatNum(result.innerW, 1)} × ${formatNum(result.innerH, 1)} ${unit}`}
              subtext="Includes cushioning on all sides"
            />
            <ResultMetricCard
              label="Outer Carton Volume"
              value={`${formatNum(result.outerCbm, 4)} CBM`}
              subtext={`${formatNum(result.outerCbm * 35.3147, 2)} CFT`}
            />
            <ResultMetricCard
              label="Est. Volumetric Weight"
              value={`${formatNum(result.volWeight5000)} kg`}
              subtext="Using 5000 express divisor"
            />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};
