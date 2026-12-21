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
/* 33. SHIPPING COST PER UNIT CALCULATOR                                      */
/* -------------------------------------------------------------------------- */
export const ShippingCostPerUnitCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [freightCost, setFreightCost] = useState('420');
  const [packagingCost, setPackagingCost] = useState('65');
  const [handlingFee, setHandlingFee] = useState('45');
  const [insuranceCost, setInsuranceCost] = useState('25');
  const [units, setUnits] = useState('250');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    total: number;
    perUnit: number;
    freightShare: number;
    otherShare: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const f = parseFloat(freightCost || '0');
    const p = parseFloat(packagingCost || '0');
    const h = parseFloat(handlingFee || '0');
    const ins = parseFloat(insuranceCost || '0');
    const qty = parseFloat(units);
    if (Number.isNaN(qty) || qty <= 0) {
      setError('Enter a valid positive unit quantity.');
      setResult(null);
      return;
    }
    if ([f, p, h, ins].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Costs cannot be negative.');
      setResult(null);
      return;
    }
    setError(null);
    const total = f + p + h + ins;
    setResult({
      total,
      perUnit: total / qty,
      freightShare: f / qty,
      otherShare: (p + h + ins) / qty,
    });
  };

  const reset = () => {
    setFreightCost('420');
    setPackagingCost('65');
    setHandlingFee('45');
    setInsuranceCost('25');
    setUnits('250');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>
            ))}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Total Units Shipped</label>
          <input type="number" step="1" min="1" value={units} onChange={(e) => setUnits(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Total Freight / Carrier Cost</label>
          <input type="number" step="0.01" min="0" value={freightCost} onChange={(e) => setFreightCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Packaging &amp; Palletizing</label>
          <input type="number" step="0.01" min="0" value={packagingCost} onChange={(e) => setPackagingCost(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Handling / Pickup Fees</label>
          <input type="number" step="0.01" min="0" value={handlingFee} onChange={(e) => setHandlingFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Insurance &amp; Other Fees</label>
          <input type="number" step="0.01" min="0" value={insuranceCost} onChange={(e) => setInsuranceCost(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={
          result
            ? `Shipping Cost per Unit: ${formatMoney(result.perUnit, currency)} | Total Shipping: ${formatMoney(result.total, currency)} across ${units} units`
            : undefined
        }
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Shipping Cost per Unit" value={formatMoney(result.perUnit, currency)} highlight />
            <ResultMetricCard label="Total Shipment Cost" value={formatMoney(result.total, currency)} />
            <ResultMetricCard label="Freight per Unit" value={formatMoney(result.freightShare, currency)} />
            <ResultMetricCard label="Packing/Fees per Unit" value={formatMoney(result.otherShare, currency)} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 34. EXPORT COST CALCULATOR                                                 */
/* -------------------------------------------------------------------------- */
export const ExportCostCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [goodsValue, setGoodsValue] = useState('8500');
  const [exportPacking, setExportPacking] = useState('180');
  const [originHaulage, setOriginHaulage] = useState('220');
  const [exportClearance, setExportClearance] = useState('140');
  const [mainFreight, setMainFreight] = useState('950');
  const [insurancePct, setInsurancePct] = useState('0.8');
  const [docFees, setDocFees] = useState('75');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    exwTotal: number;
    fobEstimate: number;
    insurance: number;
    cifEstimate: number;
    logisticsTotal: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(goodsValue);
    const pack = parseFloat(exportPacking || '0');
    const haul = parseFloat(originHaulage || '0');
    const clear = parseFloat(exportClearance || '0');
    const freight = parseFloat(mainFreight || '0');
    const insPct = parseFloat(insurancePct || '0');
    const docs = parseFloat(docFees || '0');

    if (Number.isNaN(g) || g <= 0 || [pack, haul, clear, freight, insPct, docs].some((n) => Number.isNaN(n) || n < 0)) {
      setError('Enter a valid positive goods value and non-negative cost fields.');
      setResult(null);
      return;
    }
    setError(null);
    const exwTotal = g + pack;
    const fobEstimate = exwTotal + haul + clear + docs;
    const insurance = (fobEstimate + freight) * 1.1 * (insPct / 100);
    const cifEstimate = fobEstimate + freight + insurance;
    setResult({
      exwTotal,
      fobEstimate,
      insurance,
      cifEstimate,
      logisticsTotal: cifEstimate - g,
    });
  };

  const reset = () => {
    setGoodsValue('8500');
    setExportPacking('180');
    setOriginHaulage('220');
    setExportClearance('140');
    setMainFreight('950');
    setInsurancePct('0.8');
    setDocFees('75');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Goods Invoice Value</label>
          <input type="number" step="0.01" min="0" value={goodsValue} onChange={(e) => setGoodsValue(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Export Packing / Crating</label>
          <input type="number" step="0.01" min="0" value={exportPacking} onChange={(e) => setExportPacking(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Origin Inland Haulage</label>
          <input type="number" step="0.01" min="0" value={originHaulage} onChange={(e) => setOriginHaulage(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Export Customs Clearance</label>
          <input type="number" step="0.01" min="0" value={exportClearance} onChange={(e) => setExportClearance(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Documentation / BL / AWB</label>
          <input type="number" step="0.01" min="0" value={docFees} onChange={(e) => setDocFees(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>International Freight</label>
          <input type="number" step="0.01" min="0" value={mainFreight} onChange={(e) => setMainFreight(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Marine/Air Insurance (%)</label>
          <input type="number" step="0.05" min="0" value={insurancePct} onChange={(e) => setInsurancePct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={
          result
            ? `Export Estimate — EXW: ${formatMoney(result.exwTotal, currency)} | FOB: ${formatMoney(result.fobEstimate, currency)} | CIF: ${formatMoney(result.cifEstimate, currency)}`
            : undefined
        }
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="CIF Export Total" value={formatMoney(result.cifEstimate, currency)} highlight subtext="Includes 110% base insurance" />
            <ResultMetricCard label="FOB Estimate" value={formatMoney(result.fobEstimate, currency)} subtext="Up to origin port/airport" />
            <ResultMetricCard label="EXW Estimate" value={formatMoney(result.exwTotal, currency)} subtext="Goods + export packing" />
            <ResultMetricCard label="Total Export Costs" value={formatMoney(result.logisticsTotal, currency)} subtext={`Insurance: ${formatMoney(result.insurance, currency)}`} />
          </div>
          <EstimateDisclaimer note="Estimates EXW, FOB, and CIF export totals from your entered charges. Destination import duties and VAT/GST are excluded." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 35. FREIGHT RATE PER KG CALCULATOR                                         */
/* -------------------------------------------------------------------------- */
export const FreightRatePerKgCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [totalQuote, setTotalQuote] = useState('1480');
  const [weight, setWeight] = useState('320');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb' | 'mt'>('kg');
  const [volumeCbm, setVolumeCbm] = useState('2.4');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    perKg: number;
    perLb: number;
    perMt: number;
    perCbm: number | null;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const quote = parseFloat(totalQuote);
    const w = parseFloat(weight);
    const cbm = parseFloat(volumeCbm || '0');
    if (Number.isNaN(quote) || quote <= 0 || Number.isNaN(w) || w <= 0) {
      setError('Enter valid positive values for total quote and shipment weight.');
      setResult(null);
      return;
    }
    setError(null);
    const kg = toKg(w, weightUnit);
    setResult({
      perKg: quote / kg,
      perLb: quote / (kg * 2.20462262),
      perMt: (quote / kg) * 1000,
      perCbm: cbm > 0 ? quote / cbm : null,
    });
  };

  const reset = () => {
    setTotalQuote('1480');
    setWeight('320');
    setVolumeCbm('2.4');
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
          <label className={LABEL_CLASS}>Total Freight Quote</label>
          <input type="number" step="0.01" min="0" value={totalQuote} onChange={(e) => setTotalQuote(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Shipment Weight</label>
          <div className="flex gap-2">
            <input type="number" step="0.01" min="0" value={weight} onChange={(e) => setWeight(e.target.value)} className={INPUT_CLASS} />
            <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb' | 'mt')} className={SELECT_CLASS}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
              <option value="mt">MT</option>
            </select>
          </div>
        </div>
        <div>
          <label className={LABEL_CLASS}>Volume (CBM, optional)</label>
          <input type="number" step="0.01" min="0" value={volumeCbm} onChange={(e) => setVolumeCbm(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={
          result
            ? `Effective Freight Rate: ${formatMoney(result.perKg, currency)}/kg | ${formatMoney(result.perLb, currency)}/lb${result.perCbm ? ` | ${formatMoney(result.perCbm, currency)}/CBM` : ''}`
            : undefined
        }
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Rate per Kilogram" value={`${formatMoney(result.perKg, currency)}/kg`} highlight />
            <ResultMetricCard label="Rate per Pound" value={`${formatMoney(result.perLb, currency)}/lb`} />
            <ResultMetricCard label="Rate per Metric Tonne" value={`${formatMoney(result.perMt, currency)}/MT`} />
            <ResultMetricCard label="Rate per CBM" value={result.perCbm ? `${formatMoney(result.perCbm, currency)}/CBM` : '—'} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 36. SEA FREIGHT CALCULATOR                                                 */
/* -------------------------------------------------------------------------- */
export const SeaFreightCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [mode, setMode] = useState<'lcl' | 'fcl'>('lcl');
  const [cbm, setCbm] = useState('4.5');
  const [grossKg, setGrossKg] = useState('2200');
  const [oceanRate, setOceanRate] = useState('78');
  const [thcOrigin, setThcOrigin] = useState('140');
  const [thcDest, setThcDest] = useState('185');
  const [blFee, setBlFee] = useState('65');
  const [bafPct, setBafPct] = useState('12');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    billableWm: number;
    basis: string;
    baseOcean: number;
    baf: number;
    portTotal: number;
    total: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const vol = parseFloat(cbm);
    const kg = parseFloat(grossKg);
    const rate = parseFloat(oceanRate);
    const oThc = parseFloat(thcOrigin || '0');
    const dThc = parseFloat(thcDest || '0');
    const bl = parseFloat(blFee || '0');
    const baf = parseFloat(bafPct || '0');

    if (Number.isNaN(rate) || rate < 0 || (mode === 'lcl' && (Number.isNaN(vol) || vol <= 0 || Number.isNaN(kg) || kg <= 0))) {
      setError('Enter valid positive values for ocean rate, CBM volume, and shipment weight.');
      setResult(null);
      return;
    }
    setError(null);
    const mt = kg / 1000;
    const billableWm = mode === 'lcl' ? Math.max(vol, mt) : 1;
    const basis = mode === 'lcl' ? (vol >= mt ? 'Volume (CBM)' : 'Weight (MT)') : 'Flat Container';
    const baseOcean = mode === 'lcl' ? billableWm * rate : rate;
    const bafAmt = baseOcean * (baf / 100);
    const portTotal = oThc + dThc + bl;
    setResult({
      billableWm,
      basis,
      baseOcean,
      baf: bafAmt,
      portTotal,
      total: baseOcean + bafAmt + portTotal,
    });
  };

  const reset = () => {
    setCbm('4.5');
    setGrossKg('2200');
    setOceanRate('78');
    setThcOrigin('140');
    setThcDest('185');
    setBlFee('65');
    setBafPct('12');
    setError(null);
    setResult(null);
  };

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8FF] dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E]">
        <button type="button" onClick={() => setMode('lcl')} className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${mode === 'lcl' ? 'bg-[#5B21B6] text-white' : 'text-[#64748B] hover:text-[#17113A] dark:hover:text-white'}`}>
          Sea LCL (W/M)
        </button>
        <button type="button" onClick={() => setMode('fcl')} className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${mode === 'fcl' ? 'bg-[#5B21B6] text-white' : 'text-[#64748B] hover:text-[#17113A] dark:hover:text-white'}`}>
          Sea FCL (Container)
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${SELECT_CLASS} w-full`}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        {mode === 'lcl' && (
          <>
            <div>
              <label className={LABEL_CLASS}>Volume (CBM)</label>
              <input type="number" step="0.01" min="0" value={cbm} onChange={(e) => setCbm(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Gross Weight (kg)</label>
              <input type="number" step="1" min="0" value={grossKg} onChange={(e) => setGrossKg(e.target.value)} className={INPUT_CLASS} />
            </div>
          </>
        )}
        <div>
          <label className={LABEL_CLASS}>{mode === 'lcl' ? 'Rate per W/M (CBM/MT)' : 'Flat Container Rate'}</label>
          <input type="number" step="0.01" min="0" value={oceanRate} onChange={(e) => setOceanRate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Origin THC Fee</label>
          <input type="number" step="0.01" min="0" value={thcOrigin} onChange={(e) => setThcOrigin(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Destination THC Fee</label>
          <input type="number" step="0.01" min="0" value={thcDest} onChange={(e) => setThcDest(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Bill of Lading (BL) Fee</label>
          <input type="number" step="0.01" min="0" value={blFee} onChange={(e) => setBlFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>BAF / Fuel Surcharge (%)</label>
          <input type="number" step="0.1" min="0" value={bafPct} onChange={(e) => setBafPct(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Sea Freight Estimate (${mode.toUpperCase()}): ${formatMoney(result.total, currency)} (${result.basis})` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Estimated Sea Freight" value={formatMoney(result.total, currency)} highlight subtext={result.basis} />
            <ResultMetricCard label="Base Ocean Freight" value={formatMoney(result.baseOcean, currency)} subtext={mode === 'lcl' ? `${formatNum(result.billableWm)} W/M` : 'Per container'} />
            <ResultMetricCard label="BAF Fuel Surcharge" value={formatMoney(result.baf, currency)} />
            <ResultMetricCard label="THC & BL Fees" value={formatMoney(result.portTotal, currency)} />
          </div>
          <EstimateDisclaimer note="Enter ocean freight rates, THC, and BAF quoted by your freight forwarder. Spot maritime rates fluctuate weekly." />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 37. FCL VS LCL COMPARISON CALCULATOR                                       */
/* -------------------------------------------------------------------------- */
export const FclVsLclComparisonCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [cbm, setCbm] = useState('14');
  const [weightMt, setWeightMt] = useState('8.5');
  const [lclRatePerWm, setLclRatePerWm] = useState('95');
  const [lclFixedFees, setLclFixedFees] = useState('320');
  const [fclRate, setFclRate] = useState('1850');
  const [fclFixedFees, setFclFixedFees] = useState('540');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    lclTotal: number;
    fclTotal: number;
    winner: 'LCL' | 'FCL';
    savings: number;
    breakEvenWm: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const vol = parseFloat(cbm);
    const mt = parseFloat(weightMt);
    const lRate = parseFloat(lclRatePerWm);
    const lFix = parseFloat(lclFixedFees || '0');
    const fRate = parseFloat(fclRate);
    const fFix = parseFloat(fclFixedFees || '0');

    if (Number.isNaN(vol) || vol <= 0 || Number.isNaN(mt) || mt < 0 || Number.isNaN(lRate) || lRate <= 0 || Number.isNaN(fRate) || fRate <= 0) {
      setError('Enter valid positive values for CBM, LCL rate per W/M, and FCL container rate.');
      setResult(null);
      return;
    }
    setError(null);
    const wm = Math.max(vol, mt);
    const lclTotal = wm * lRate + lFix;
    const fclTotal = fRate + fFix;
    const winner = lclTotal <= fclTotal ? 'LCL' : 'FCL';
    const breakEvenWm = Math.max(0, (fclTotal - lFix) / lRate);
    setResult({
      lclTotal,
      fclTotal,
      winner,
      savings: Math.abs(lclTotal - fclTotal),
      breakEvenWm,
    });
  };

  const reset = () => {
    setCbm('14');
    setWeightMt('8.5');
    setLclRatePerWm('95');
    setLclFixedFees('320');
    setFclRate('1850');
    setFclFixedFees('540');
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
          <label className={LABEL_CLASS}>Shipment Volume (CBM)</label>
          <input type="number" step="0.1" min="0" value={cbm} onChange={(e) => setCbm(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Weight (Metric Tonnes)</label>
          <input type="number" step="0.1" min="0" value={weightMt} onChange={(e) => setWeightMt(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>LCL Rate per W/M</label>
          <input type="number" step="0.01" min="0" value={lclRatePerWm} onChange={(e) => setLclRatePerWm(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>LCL Fixed Port/Doc Fees</label>
          <input type="number" step="0.01" min="0" value={lclFixedFees} onChange={(e) => setLclFixedFees(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>FCL Container Freight</label>
          <input type="number" step="0.01" min="0" value={fclRate} onChange={(e) => setFclRate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>FCL Fixed THC/Doc Fees</label>
          <input type="number" step="0.01" min="0" value={fclFixedFees} onChange={(e) => setFclFixedFees(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        submitLabel="Compare FCL vs LCL"
        copyText={
          result
            ? `FCL vs LCL: ${result.winner} is lower by ${formatMoney(result.savings, currency)} (LCL: ${formatMoney(result.lclTotal, currency)}, FCL: ${formatMoney(result.fclTotal, currency)}, Break-even: ${formatNum(result.breakEvenWm)} W/M)`
            : undefined
        }
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label={`Lower Option: ${result.winner}`} value={formatMoney(result.savings, currency)} subtext="Estimated savings" highlight />
            <ResultMetricCard label="LCL Total Estimate" value={formatMoney(result.lclTotal, currency)} />
            <ResultMetricCard label="FCL Total Estimate" value={formatMoney(result.fclTotal, currency)} />
            <ResultMetricCard label="Break-Even Volume" value={`${formatNum(result.breakEvenWm)} W/M`} subtext="Above this, FCL costs less" />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 38. PORT HANDLING COST ESTIMATOR                                           */
/* -------------------------------------------------------------------------- */
export const PortHandlingCostEstimator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [thc, setThc] = useState('210');
  const [wharfage, setWharfage] = useState('55');
  const [docFee, setDocFee] = useState('65');
  const [inspectionFee, setInspectionFee] = useState('0');
  const [demurrageDays, setDemurrageDays] = useState('2');
  const [demurrageRate, setDemurrageRate] = useState('85');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    fixedFees: number;
    demurrage: number;
    total: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const vals = [thc, wharfage, docFee, inspectionFee, demurrageDays, demurrageRate].map((v) =>
      parseFloat(v || '0'),
    );
    if (vals.some((n) => Number.isNaN(n) || n < 0)) {
      setError('Enter valid non-negative numbers for port fee inputs.');
      setResult(null);
      return;
    }
    setError(null);
    const fixedFees = vals[0] + vals[1] + vals[2] + vals[3];
    const demurrage = vals[4] * vals[5];
    setResult({ fixedFees, demurrage, total: fixedFees + demurrage });
  };

  const reset = () => {
    setThc('210');
    setWharfage('55');
    setDocFee('65');
    setInspectionFee('0');
    setDemurrageDays('2');
    setDemurrageRate('85');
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
          <label className={LABEL_CLASS}>Terminal Handling (THC)</label>
          <input type="number" step="0.01" min="0" value={thc} onChange={(e) => setThc(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Wharfage / Port Dues</label>
          <input type="number" step="0.01" min="0" value={wharfage} onChange={(e) => setWharfage(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Documentation / DO Fee</label>
          <input type="number" step="0.01" min="0" value={docFee} onChange={(e) => setDocFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Customs Exam / X-Ray</label>
          <input type="number" step="0.01" min="0" value={inspectionFee} onChange={(e) => setInspectionFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Extra Storage / Demurrage Days</label>
          <input type="number" step="1" min="0" value={demurrageDays} onChange={(e) => setDemurrageDays(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Daily Demurrage / Storage Rate</label>
          <input type="number" step="0.01" min="0" value={demurrageRate} onChange={(e) => setDemurrageRate(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `Total Port Handling Estimate: ${formatMoney(result.total, currency)} (Fixed: ${formatMoney(result.fixedFees, currency)}, Demurrage: ${formatMoney(result.demurrage, currency)})` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ResultMetricCard label="Total Port Handling Cost" value={formatMoney(result.total, currency)} highlight />
            <ResultMetricCard label="Fixed Terminal Fees" value={formatMoney(result.fixedFees, currency)} />
            <ResultMetricCard label="Storage / Demurrage" value={formatMoney(result.demurrage, currency)} subtext={`${demurrageDays} extra day(s)`} />
          </div>
          <EstimateDisclaimer />
        </div>
      )}
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 39. CONTAINER UTILIZATION CALCULATOR                                       */
/* -------------------------------------------------------------------------- */
const CONTAINERS = {
  '20ft': { label: '20ft Standard', cbm: 33.2, payloadKg: 28200 },
  '40ft': { label: '40ft Standard', cbm: 67.7, payloadKg: 26700 },
  '40hc': { label: '40ft High Cube', cbm: 76.3, payloadKg: 26500 },
  '40rf': { label: '40ft Reefer', cbm: 67.5, payloadKg: 29500 },
} as const;

export const ContainerUtilizationCalculator: React.FC = () => {
  const [containerKey, setContainerKey] = useState<keyof typeof CONTAINERS>('40hc');
  const [cargoCbm, setCargoCbm] = useState('54');
  const [cargoKg, setCargoKg] = useState('16500');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    volPct: number;
    wtPct: number;
    status: string;
    remCbm: number;
    remKg: number;
  } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const vol = parseFloat(cargoCbm);
    const kg = parseFloat(cargoKg);
    if (Number.isNaN(vol) || vol < 0 || Number.isNaN(kg) || kg < 0) {
      setError('Enter valid non-negative cargo CBM and weight.');
      setResult(null);
      return;
    }
    setError(null);
    const c = CONTAINERS[containerKey];
    const volPct = (vol / c.cbm) * 100;
    const wtPct = (kg / c.payloadKg) * 100;
    const status =
      volPct > 100 || wtPct > 100
        ? 'Exceeds container capacity'
        : volPct > wtPct
          ? 'Volume-constrained (cube-out)'
          : 'Weight-constrained (weigh-out)';
    setResult({
      volPct,
      wtPct,
      status,
      remCbm: c.cbm - vol,
      remKg: c.payloadKg - kg,
    });
  };

  const reset = () => {
    setCargoCbm('54');
    setCargoKg('16500');
    setError(null);
    setResult(null);
  };

  // Suppress unused import warning on toCm if not used directly here
  void toCm;

  return (
    <form onSubmit={calculate} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Container Type</label>
          <select value={containerKey} onChange={(e) => setContainerKey(e.target.value as keyof typeof CONTAINERS)} className={`${SELECT_CLASS} w-full`}>
            {Object.entries(CONTAINERS).map(([k, v]) => (
              <option key={k} value={k}>{v.label} ({v.cbm} CBM / {v.payloadKg.toLocaleString()} kg)</option>
            ))}
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Total Cargo Volume (CBM)</label>
          <input type="number" step="0.1" min="0" value={cargoCbm} onChange={(e) => setCargoCbm(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Total Cargo Weight (kg)</label>
          <input type="number" step="1" min="0" value={cargoKg} onChange={(e) => setCargoKg(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>
      <CalcErrorBanner message={error} />
      <CalcActionButtons
        onReset={reset}
        copyText={result ? `${CONTAINERS[containerKey].label} Utilization — Volume: ${formatNum(result.volPct, 1)}% | Payload: ${formatNum(result.wtPct, 1)}% (${result.status})` : undefined}
      />
      {result && (
        <div className="pt-5 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ResultMetricCard label="Volume Utilization" value={`${formatNum(result.volPct, 1)}%`} highlight subtext={`${formatNum(Math.max(0, result.remCbm), 1)} CBM free`} />
            <ResultMetricCard label="Payload Utilization" value={`${formatNum(result.wtPct, 1)}%`} subtext={`${formatNum(Math.max(0, result.remKg), 0)} kg free`} />
            <ResultMetricCard label="Load Constraint" value={result.volPct > 100 || result.wtPct > 100 ? 'Over Limit' : result.volPct > result.wtPct ? 'Cube-Out' : 'Weigh-Out'} />
            <ResultMetricCard label="Limiting Factor" value={result.status} />
          </div>
          <EstimateDisclaimer note="Checks nominal ISO internal capacity and payload. Allow 10–18% space loss for pallets, stacking gaps, and door clearance." />
        </div>
      )}
    </form>
  );
};
