import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Info,
  Plus,
  Printer,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  CalcErrorBanner,
  INPUT_CLASS,
  LABEL_CLASS,
  SELECT_CLASS,
} from './CalculatorShared';

/* -------------------------------------------------------------------------- */
/* 16. SHIPPING LABEL GENERATOR                                               */
/* -------------------------------------------------------------------------- */
export const ShippingLabelGenerator: React.FC = () => {
  const [senderName, setSenderName] = useState('Apex Trade Logistics');
  const [senderAddress, setSenderAddress] = useState('42 Industrial Estate, Phase II');
  const [senderCity, setSenderCity] = useState('New Delhi, DL 110020');
  const [senderCountry, setSenderCountry] = useState('India');
  const [senderPhone, setSenderPhone] = useState('+91 98100 00000');

  const [recipientName, setRecipientName] = useState('Aarav Sharma');
  const [recipientAddress, setRecipientAddress] = useState('18 Koregaon Park Annex, Lane 4');
  const [recipientCity, setRecipientCity] = useState('Pune, MH 411001');
  const [recipientCountry, setRecipientCountry] = useState('India');
  const [recipientPhone, setRecipientPhone] = useState('+91 98200 00000');

  const [refNumber, setRefNumber] = useState('RSB-2026-849201');
  const [serviceType, setServiceType] = useState('EXPRESS PARCEL');
  const [weight, setWeight] = useState('2.4 kg');
  const [dimensions, setDimensions] = useState('35 × 25 × 18 cm');
  const [handlingNote, setHandlingNote] = useState('FRAGILE · KEEP DRY');
  const [error, setError] = useState<string | null>(null);

  const handlePrint = () => {
    if (!senderName.trim() || !recipientName.trim() || !recipientAddress.trim()) {
      setError('Please fill in at least Sender Name, Recipient Name, and Recipient Street Address before printing.');
      return;
    }
    setError(null);
    window.print();
  };

  const reset = () => {
    setSenderName('');
    setSenderAddress('');
    setSenderCity('');
    setSenderCountry('');
    setSenderPhone('');
    setRecipientName('');
    setRecipientAddress('');
    setRecipientCity('');
    setRecipientCountry('');
    setRecipientPhone('');
    setRefNumber('');
    setServiceType('STANDARD PARCEL');
    setWeight('');
    setDimensions('');
    setHandlingNote('');
    setError(null);
  };

  // Deterministic visual bar pattern derived from reference text
  const bars = useMemo(() => {
    const seed = (refNumber || 'RAJSHIPPINGBOX').toUpperCase();
    const out: number[] = [];
    for (let i = 0; i < 42; i++) {
      const code = seed.charCodeAt(i % seed.length) + i * 7;
      out.push((code % 3) + 1);
    }
    return out;
  }, [refNumber]);

  return (
    <div className="space-y-6">
      {/* Privacy banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#0F766E]/30 bg-[#0F766E]/8 dark:bg-[#0F766E]/15 px-4 py-3 text-xs sm:text-sm text-[#172B3A] dark:text-slate-200">
        <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
        <p>
          <strong>100% Local Privacy:</strong> All sender and recipient details stay strictly in your browser to render this printable label. Nothing is uploaded or stored on any server. Note: Official prepaid postage barcodes must be issued by your carrier.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3 p-4 rounded-xl bg-[#F4F8FB]/70 dark:bg-[#081522] border border-[#DCE6EE] dark:border-[#1E3A52]">
              <h3 className="font-display text-sm font-bold text-[#102A43] dark:text-white">
                Sender (From)
              </h3>
              <div>
                <label htmlFor="sl-sname" className={LABEL_CLASS}>Name / Company *</label>
                <input id="sl-sname" type="text" value={senderName} onChange={(e) => setSenderName(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div>
                <label htmlFor="sl-saddr" className={LABEL_CLASS}>Street Address</label>
                <input id="sl-saddr" type="text" value={senderAddress} onChange={(e) => setSenderAddress(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div>
                <label htmlFor="sl-scity" className={LABEL_CLASS}>City, State & Postal Code</label>
                <input id="sl-scity" type="text" value={senderCity} onChange={(e) => setSenderCity(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="sl-scountry" className={LABEL_CLASS}>Country</label>
                  <input id="sl-scountry" type="text" value={senderCountry} onChange={(e) => setSenderCountry(e.target.value)} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="sl-sphone" className={LABEL_CLASS}>Phone</label>
                  <input id="sl-sphone" type="text" value={senderPhone} onChange={(e) => setSenderPhone(e.target.value)} className={INPUT_CLASS} />
                </div>
              </div>
            </div>

            <div className="space-y-3 p-4 rounded-xl bg-[#F4F8FB]/70 dark:bg-[#081522] border border-[#DCE6EE] dark:border-[#1E3A52]">
              <h3 className="font-display text-sm font-bold text-[#102A43] dark:text-white">
                Recipient (Ship To)
              </h3>
              <div>
                <label htmlFor="sl-rname" className={LABEL_CLASS}>Name / Company *</label>
                <input id="sl-rname" type="text" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div>
                <label htmlFor="sl-raddr" className={LABEL_CLASS}>Street Address *</label>
                <input id="sl-raddr" type="text" value={recipientAddress} onChange={(e) => setRecipientAddress(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div>
                <label htmlFor="sl-rcity" className={LABEL_CLASS}>City, State & Postal Code</label>
                <input id="sl-rcity" type="text" value={recipientCity} onChange={(e) => setRecipientCity(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="sl-rcountry" className={LABEL_CLASS}>Country</label>
                  <input id="sl-rcountry" type="text" value={recipientCountry} onChange={(e) => setRecipientCountry(e.target.value)} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="sl-rphone" className={LABEL_CLASS}>Phone</label>
                  <input id="sl-rphone" type="text" value={recipientPhone} onChange={(e) => setRecipientPhone(e.target.value)} className={INPUT_CLASS} />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label htmlFor="sl-ref" className={LABEL_CLASS}>Order / Reference ID</label>
              <input id="sl-ref" type="text" value={refNumber} onChange={(e) => setRefNumber(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="sl-svc" className={LABEL_CLASS}>Service Label</label>
              <input id="sl-svc" type="text" value={serviceType} onChange={(e) => setServiceType(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="sl-wt" className={LABEL_CLASS}>Weight</label>
              <input id="sl-wt" type="text" value={weight} onChange={(e) => setWeight(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="sl-dim" className={LABEL_CLASS}>Dimensions</label>
              <input id="sl-dim" type="text" value={dimensions} onChange={(e) => setDimensions(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="sl-note" className={LABEL_CLASS}>Handling Instructions</label>
              <input id="sl-note" type="text" value={handlingNote} onChange={(e) => setHandlingNote(e.target.value)} placeholder="e.g., FRAGILE · THIS SIDE UP" className={INPUT_CLASS} />
            </div>
          </div>

          <CalcErrorBanner message={error} />

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-display font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Shipping Label</span>
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-white dark:bg-[#081522] hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] text-[#172B3A] dark:text-slate-200 font-display font-semibold text-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Label</span>
            </button>
          </div>
        </div>

        {/* Live Printable 4×6 Label Preview */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-2">
            Live Print Preview (4×6 / A6 Format)
          </p>
          <div
            id="printable-shipping-label"
            className="bg-white text-black border-2 border-black rounded-lg p-5 shadow-md font-sans"
          >
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
              <div>
                <p className="text-[11px] font-bold tracking-widest uppercase">
                  {serviceType || 'PARCEL DISPATCH'}
                </p>
                <p className="text-[10px] text-neutral-600">Non-Postage Address Label</p>
              </div>
              <div className="text-right font-mono text-xs font-bold">
                <div>WT: {weight || '—'}</div>
                <div className="text-[10px] font-normal">{dimensions || '—'}</div>
              </div>
            </div>

            <div className="border-b border-black pb-3 mb-3 text-xs leading-snug">
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 mb-0.5">
                FROM:
              </p>
              <p className="font-bold">{senderName || 'Sender Name'}</p>
              <p>{senderAddress}</p>
              <p>{senderCity}</p>
              <p>
                {senderCountry}
                {senderPhone ? ` · Tel: ${senderPhone}` : ''}
              </p>
            </div>

            <div className="border-b-2 border-black pb-4 mb-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                SHIP TO:
              </p>
              <p className="text-lg font-extrabold leading-tight">
                {recipientName || 'Recipient Name'}
              </p>
              <p className="text-sm font-medium mt-1">{recipientAddress || 'Street Address'}</p>
              <p className="text-base font-bold mt-0.5">{recipientCity || 'City, Postal Code'}</p>
              <p className="text-sm font-semibold uppercase mt-0.5">{recipientCountry}</p>
              {recipientPhone && <p className="text-xs mt-1">Tel: {recipientPhone}</p>}
            </div>

            {handlingNote && (
              <div className="border border-black text-center py-1.5 px-2 mb-3 text-xs font-extrabold tracking-widest uppercase">
                {handlingNote}
              </div>
            )}

            {/* Visual Reference Barcode Strip */}
            <div className="text-center pt-1">
              <div className="flex items-stretch justify-center h-12 gap-[2px] overflow-hidden" aria-hidden="true">
                {bars.map((w, idx) => (
                  <span
                    key={idx}
                    style={{ width: `${w * 2}px` }}
                    className={idx % 2 === 0 ? 'bg-black inline-block' : 'bg-white inline-block'}
                  />
                ))}
              </div>
              <p className="font-mono text-xs font-bold tracking-widest mt-1.5">
                REF: {refNumber || 'UNASSIGNED'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 17. TRACKING NUMBER ORGANIZER                                              */
/* -------------------------------------------------------------------------- */
type ShipmentStatus = 'Pending' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Held / Customs';

interface TrackingEntry {
  id: string;
  trackingNumber: string;
  carrier: string;
  title: string;
  dispatchDate: string;
  status: ShipmentStatus;
  notes: string;
}

const TRACKING_STORAGE_KEY = 'rajshippingbox_tracking_entries';

const STATUS_OPTIONS: ShipmentStatus[] = [
  'Pending',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Held / Customs',
];

export const TrackingNumberOrganizer: React.FC = () => {
  const [entries, setEntries] = useState<TrackingEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(TRACKING_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [trackingNumber, setTrackingNumber] = useState('');
  const [carrier, setCarrier] = useState('');
  const [title, setTitle] = useState('');
  const [dispatchDate, setDispatchDate] = useState('');
  const [status, setStatus] = useState<ShipmentStatus>('In Transit');
  const [notes, setNotes] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim() || !carrier.trim()) {
      setError('Please enter both a Tracking Number and a Carrier Name.');
      return;
    }
    setError(null);
    const next: TrackingEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      trackingNumber: trackingNumber.trim(),
      carrier: carrier.trim(),
      title: title.trim() || 'Untitled Shipment',
      dispatchDate: dispatchDate || new Date().toISOString().slice(0, 10),
      status,
      notes: notes.trim(),
    };
    setEntries((prev) => [next, ...prev]);
    setTrackingNumber('');
    setCarrier('');
    setTitle('');
    setDispatchDate('');
    setNotes('');
  };

  const updateStatus = (id: string, nextStatus: ShipmentStatus) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, status: nextStatus } : e)));
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const resetForm = () => {
    setTrackingNumber('');
    setCarrier('');
    setTitle('');
    setDispatchDate('');
    setStatus('In Transit');
    setNotes('');
    setError(null);
  };

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const exportCsv = () => {
    if (entries.length === 0) return;
    const header = ['Tracking Number', 'Carrier', 'Shipment Title', 'Dispatch Date', 'Status', 'Notes'];
    const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = entries.map((e) =>
      [e.trackingNumber, e.carrier, e.title, e.dispatchDate, e.status, e.notes].map(escape).join(','),
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rajshippingbox-tracking-list.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((item) => {
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.trackingNumber.toLowerCase().includes(q) ||
        item.carrier.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [entries, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-3 text-xs sm:text-sm text-[#172B3A] dark:text-slate-200">
        <Info className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0 mt-0.5" />
        <p>
          <strong>Local Browser Organizer:</strong> Your tracking numbers are stored privately in this browser’s local storage. Live carrier tracking status is not fetched automatically until an authorized carrier tracking API is connected.
        </p>
      </div>

      {/* Add Shipment Form */}
      <form onSubmit={addEntry} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label htmlFor="tn-code" className={LABEL_CLASS}>Tracking / AWB / Container # *</label>
            <input id="tn-code" type="text" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} placeholder="e.g., 1Z999AA10123456784" className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="tn-carrier" className={LABEL_CLASS}>Carrier / Forwarder *</label>
            <input id="tn-carrier" type="text" value={carrier} onChange={(e) => setCarrier(e.target.value)} placeholder="e.g., DHL, FedEx, Maersk" className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="tn-title" className={LABEL_CLASS}>Shipment Label / Order Name</label>
            <input id="tn-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Q4 Sample Cartons" className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="tn-date" className={LABEL_CLASS}>Dispatch Date</label>
            <input id="tn-date" type="date" value={dispatchDate} onChange={(e) => setDispatchDate(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="tn-status" className={LABEL_CLASS}>Manual Status</label>
            <select id="tn-status" value={status} onChange={(e) => setStatus(e.target.value as ShipmentStatus)} className={`${SELECT_CLASS} w-full`}>
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tn-notes" className={LABEL_CLASS}>Notes (Optional)</label>
            <input id="tn-notes" type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Destination, PO #, contact" className={INPUT_CLASS} />
          </div>
        </div>

        <CalcErrorBanner message={error} />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-display font-semibold text-sm shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Save Tracking Number</span>
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-white dark:bg-[#081522] hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] text-sm font-semibold text-[#172B3A] dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Form</span>
          </button>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-white dark:bg-[#081522] hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] transition-colors cursor-pointer ml-auto"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV ({entries.length})</span>
            </button>
          )}
        </div>
      </form>

      {/* Filter & Saved List */}
      <div className="pt-5 border-t border-[#DCE6EE] dark:border-[#1E3A52] space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter saved tracking numbers, carriers, or notes..."
            className={`${INPUT_CLASS} sm:max-w-sm`}
          />
          <select
            aria-label="Filter by shipment status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={SELECT_CLASS}
          >
            <option value="ALL">All Statuses ({entries.length})</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DCE6EE] dark:border-[#1E3A52] p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
            {entries.length === 0
              ? 'No tracking numbers saved yet. Add your first shipment above to keep it organized locally.'
              : 'No saved tracking entries match your current filter.'}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4F8FB] dark:bg-[#081522] text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] border-b border-[#DCE6EE] dark:border-[#1E3A52]">
                <tr>
                  <th className="px-4 py-3">Tracking #</th>
                  <th className="px-4 py-3">Carrier & Shipment</th>
                  <th className="px-4 py-3">Dispatch</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE6EE] dark:divide-[#1E3A52]">
                {filtered.map((item) => (
                  <tr key={item.id} className="bg-white dark:bg-[#0F2133]">
                    <td className="px-4 py-3 font-mono font-medium text-[#102A43] dark:text-white whitespace-nowrap">
                      {item.trackingNumber}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#172B3A] dark:text-white">{item.title}</div>
                      <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {item.carrier}
                        {item.notes ? ` · ${item.notes}` : ''}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap tabular-nums">
                      {item.dispatchDate}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Status for ${item.trackingNumber}`}
                        value={item.status}
                        onChange={(e) => updateStatus(item.id, e.target.value as ShipmentStatus)}
                        className="rounded-lg border border-[#DCE6EE] dark:border-[#1E3A52] bg-[#F4F8FB] dark:bg-[#081522] px-2.5 py-1 text-xs font-medium text-[#172B3A] dark:text-white"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyCode(item.id, item.trackingNumber)}
                          title="Copy tracking number"
                          aria-label={`Copy ${item.trackingNumber}`}
                          className="p-1.5 rounded-lg border border-[#DCE6EE] dark:border-[#1E3A52] text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] cursor-pointer"
                        >
                          {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteEntry(item.id)}
                          title="Delete entry"
                          aria-label={`Delete ${item.trackingNumber}`}
                          className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
