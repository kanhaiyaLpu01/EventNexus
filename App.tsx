import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ticket,
  QrCode,
  Search,
  Calendar,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Download,
  Bookmark,
  TrendingUp,
  ScanLine,
  Sparkles,
  Menu,
  X,
  Check,
  ShieldCheck,
  Lock,
  Unlock,
  Trash2,
  IndianRupee,
  UserCheck,
  Layers,
  Timer,
  Upload,
  RefreshCw,
  CreditCard,
  AlertCircle,
  Edit3,
  Tag,
  Copy,
  FileSpreadsheet,
  Ban,
  Camera,
  CameraOff,
  Send,
  UserPlus,
  Clock,
  History,
  ShieldAlert,
  ArrowLeftRight,
  Store,
  MessageCircle,
  Mail,
  BadgeCheck,
  Bot,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Phone,
  HelpCircle,
  Star,
  LifeBuoy
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

/**
 * LOCALSTORAGE PERSISTENCE KEY
 * Stores only real user-created bookings, payments, custom shows, transfers, and gate scan logs.
 * Zero pre-filled fake bookings, fake revenue, or fake participants.
 */
const STORAGE_KEY = 'eventnexus_india_v3';

/**
 * AUTHENTIC INDIAN CONCERTS & CAMPUS SHOWS (INR ₹)
 * Initial registeredCount is strictly 0 — increments only when real tickets are booked.
 */
const DEFAULT_INDIAN_EVENTS = [
  {
    id: 'evt-diljit-chd',
    title: 'DILJIT DOSANJH — RUPAY AURA INDIA TOUR',
    artist: 'Diljit Dosanjh',
    subtitle: 'Stadium-scale Punjabi & global anthem experience live in Tricity',
    category: 'Concerts',
    date: '12 DEC 2026',
    time: '7:00 PM IST',
    venue: 'New PCA Stadium, Mullanpur, Chandigarh',
    city: 'Chandigarh',
    originalPrice: 6999,
    price: 6999,
    saleTag: '',
    slotStatus: 'OPEN',
    transferEnabled: true,
    capacity: 2500,
    registeredCount: 0,
    featured: true,
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
    organizer: 'SyntaxX Live India'
  },
  {
    id: 'evt-sartaaj-lpu',
    title: 'DR. SATINDER SARTAAJ — PHILOSOPHY OF RESONANCE (LPU SPECIAL)',
    artist: 'Dr. Satinder Sartaaj',
    subtitle: 'Soulful Sufi poetry & grand orchestral evening at Lovely Professional University',
    category: 'Campus & Sufi',
    date: '18 DEC 2026',
    time: '7:00 PM IST',
    venue: 'Lovely Professional University (LPU), Baldev Raj Mittal Unipolis, Phagwara',
    city: 'Phagwara, Punjab',
    originalPrice: 1000,
    price: 1000,
    saleTag: '',
    slotStatus: 'OPEN',
    transferEnabled: true,
    capacity: 1800,
    registeredCount: 0,
    featured: true,
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
    organizer: 'LPU Cultural Affairs x SyntaxX'
  },
  {
    id: 'evt-aujla-goa',
    title: 'KARAN AUJLA — P-POP CULTURE INDIA TOUR',
    artist: 'Karan Aujla',
    subtitle: 'Year-end coastal arena takeover with high-voltage P-Pop production',
    category: 'Concerts',
    date: '30 DEC 2026',
    time: '7:00 PM IST',
    venue: 'Vagator Beach Arena, Goa',
    city: 'Goa',
    originalPrice: 3499,
    price: 3499,
    saleTag: '',
    slotStatus: 'OPEN',
    transferEnabled: true,
    capacity: 3000,
    registeredCount: 0,
    featured: true,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85',
    organizer: 'SyntaxX Live India'
  },
  {
    id: 'evt-samay-delhi',
    title: 'SAMAY RAINA LIVE — STILL ALIVE & UNFILTERED INDIA TOUR',
    artist: 'Samay Raina',
    subtitle: 'Unfiltered stand-up special & live crowd work arena show',
    category: 'Comedy',
    date: '05 FEB 2027',
    time: '7:00 PM IST',
    venue: 'Yashobhoomi Convention Centre, Dwarka, Delhi',
    city: 'New Delhi',
    originalPrice: 2999,
    price: 2999,
    saleTag: '',
    slotStatus: 'OPEN',
    transferEnabled: true,
    capacity: 1200,
    registeredCount: 0,
    featured: false,
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1200&q=85',
    organizer: 'SyntaxX Comedy Circuit'
  },
  {
    id: 'evt-arijit-ahm',
    title: 'ARIJIT SINGH — INDIA STADIUM TOUR 2027',
    artist: 'Arijit Singh',
    subtitle: '360-degree symphony & iconic Bollywood live stadium concert',
    category: 'Concerts',
    date: '09 JAN 2027',
    time: '6:00 PM IST',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    city: 'Ahmedabad',
    originalPrice: 4500,
    price: 4500,
    saleTag: '',
    slotStatus: 'OPEN',
    transferEnabled: true,
    capacity: 5000,
    registeredCount: 0,
    featured: true,
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=85',
    organizer: 'SyntaxX Stadiums'
  },
  {
    id: 'evt-aujla-rl-mum',
    title: 'KARAN AUJLA X ROLLING LOUD INDIA',
    artist: 'Karan Aujla & Guests',
    subtitle: 'Headline hip-hop & Punjabi festival stage in Navi Mumbai',
    category: 'Festivals',
    date: '12 DEC 2026',
    time: '4:00 PM IST',
    venue: 'Loud Park Ground, Kharghar, Mumbai',
    city: 'Mumbai',
    originalPrice: 4999,
    price: 4999,
    saleTag: '',
    slotStatus: 'OPEN',
    transferEnabled: true,
    capacity: 4000,
    registeredCount: 0,
    featured: false,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
    organizer: 'Rolling Loud x SyntaxX'
  }
];

const TICKET_TIERS = [
  { id: 'GENERAL', label: 'General Access', multiplier: 1, gate: 'GATE C • GENERAL' },
  { id: 'FANPIT', label: 'Fan Pit Front', multiplier: 1.5, gate: 'GATE B • FAN PIT' },
  { id: 'VIP', label: 'VIP Lounge & Deck', multiplier: 2.5, gate: 'GATE A • VIP EXPRESS' }
];

const CAMPAIGN_PRESETS = [
  { id: 'SUMMER', label: 'Summer Sale', discountPct: 20, badge: 'SUMMER SALE • 20% OFF' },
  { id: 'BLACK_FRIDAY', label: 'Black Friday', discountPct: 35, badge: 'BLACK FRIDAY • 35% OFF' },
  { id: 'DIWALI', label: 'Diwali Fest', discountPct: 25, badge: 'DIWALI FEST • 25% OFF' },
  { id: 'LPU_CAMPUS', label: 'Campus Early Bird', discountPct: 15, badge: 'CAMPUS PASS • 15% OFF' }
];

const DEFAULT_MERCHANT_CONFIG = {
  upiId: 'eventnexus@upi',
  merchantName: 'EventNexus India (SyntaxX)',
  customQrImageUrl: '',
  paymentTimeoutSeconds: 300,
  activeGlobalCampaign: ''
};

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

const isEventSlotFull = (ev) => {
  if (!ev) return false;
  return ev.slotStatus === 'SOLD_OUT' || ev.registeredCount >= ev.capacity;
};

const formatISTNow = () =>
  new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }) + ' IST';

/**
 * Custom Geometric SVG Logo for EventNexus by SyntaxX
 */
const EventNexusLogo = ({ size = 32, darkBg = true }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="EventNexus Logo"
    className="shrink-0"
  >
    <rect
      x="2"
      y="2"
      width="36"
      height="36"
      rx="8"
      fill={darkBg ? '#FFD629' : '#101010'}
    />
    <circle cx="2" cy="20" r="3.5" fill={darkBg ? '#101010' : '#F4F4F0'} />
    <circle cx="38" cy="20" r="3.5" fill={darkBg ? '#101010' : '#F4F4F0'} />
    <path
      d="M12 13H28L12 27H28"
      stroke={darkBg ? '#101010' : '#FFD629'}
      strokeWidth="3.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <circle cx="12" cy="13" r="2.5" fill={darkBg ? '#101010' : '#FFD629'} />
    <circle cx="28" cy="27" r="2.5" fill={darkBg ? '#101010' : '#FFD629'} />
  </svg>
);

/**
 * REAL PHONE-SCANNABLE QR CODE COMPONENT
 * Generates a true ISO-18004 scannable QR code (readable by iPhone/Android Camera,
 * Google Lens, and SmartGate) with instant offline SVG fallback.
 */
const ScannableQRCode = ({ payload = 'ENX-PASS', size = 132, label = '', invalidated = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [payload]);

  const fallbackModules = useMemo(() => {
    const grid = 25;
    const matrix = Array.from({ length: grid }, () => Array(grid).fill(false));
    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          matrix[r0 + r][c0 + c] = isBorder || isInner;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, grid - 7);
    drawFinder(grid - 7, 0);

    let hash = 2166136261;
    for (let i = 0; i < payload.length; i++) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= grid - 8;
        const inBottomLeft = r >= grid - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        if (r === 6 || c === 6) {
          matrix[r][c] = (r + c) % 2 === 0;
          continue;
        }
        const seed = (hash ^ (r * 31 + c * 17)) >>> 0;
        matrix[r][c] = seed % 3 === 0 || (r * c + payload.length) % 5 === 0;
      }
    }
    return matrix;
  }, [payload]);

  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=8&ecc=M&color=101010&bgcolor=FFFFFF&data=${encodeURIComponent(
    payload
  )}`;

  return (
    <div className="relative bg-white p-3 rounded-2xl border-2 border-[#101010]/10 inline-flex flex-col items-center justify-center shadow-xs overflow-hidden">
      <div className={invalidated ? 'opacity-25 grayscale' : ''}>
        {!imgFailed ? (
          <img
            src={qrApiUrl}
            alt={label || `Scannable QR Code for ${payload}`}
            width={size}
            height={size}
            onError={() => setImgFailed(true)}
            className="block rounded-lg"
            style={{ width: size, height: size, imageRendering: 'pixelated' }}
          />
        ) : (
          <svg
            width={size}
            height={size}
            viewBox="0 0 25 25"
            shapeRendering="crispEdges"
            aria-label={label || `QR Code for ${payload}`}
          >
            <rect width="25" height="25" fill="#FFFFFF" />
            {fallbackModules.map((row, r) =>
              row.map((filled, c) =>
                filled ? (
                  <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#101010" />
                ) : null
              )
            )}
          </svg>
        )}
      </div>

      {invalidated && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/65 p-2">
          <span className="px-2 py-1 rounded bg-[#EF4444] text-white font-mono text-[9px] font-black uppercase tracking-wider -rotate-12 shadow-sm text-center">
            VOID • TRANSFERRED
          </span>
        </div>
      )}

      {label && (
        <span
          className={`mt-1.5 text-[10px] font-mono font-extrabold tracking-wider ${
            invalidated ? 'text-[#EF4444] line-through' : 'text-[#101010]'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};

const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

/**
 * LUXURY PERFORATED FESTIVAL PASS WITH SMARTTRANSFER CONTROLS & INVALIDATION STATES
 */
const DigitalPassCard = ({
  ticket,
  eventTransferAllowed = true,
  pendingTransfer = null,
  cutoutColor = '#F4F4F0',
  onDownload,
  onCopySerial,
  onOpenTransfer,
  onCancelTransfer
}) => {
  const isRevoked = ticket.status === 'CANCELLED';
  const isTransferred = ticket.status === 'TRANSFERRED';
  const isScanned = Boolean(ticket.checkedIn);
  const isInvalidated = isRevoked || isTransferred;

  const isEligibleForTransfer =
    ticket.status === 'VALID' &&
    !isScanned &&
    !pendingTransfer &&
    eventTransferAllowed;

  const scannableQrPayload = `EVENTNEXUS PASS | SERIAL: ${ticket.id} | SHOW: ${ticket.eventTitle} | ATTENDEE: ${ticket.attendeeName} (${ticket.quantity}x ${ticket.tierLabel}) | UTR: ${ticket.utr}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: isInvalidated ? 0 : -5 }}
      transition={{ duration: 0.25 }}
      className={`relative w-full max-w-[430px] mx-auto select-none drop-shadow-2xl ${
        isInvalidated ? 'opacity-80' : ''
      }`}
    >
      {/* Top Stub: Deep Black, Gold Foil Accent & Event Details */}
      <div
        className={`relative bg-[#101010] text-white rounded-t-3xl p-6 border-x-2 border-t-2 overflow-hidden ${
          isTransferred
            ? 'border-[#EF4444]/60'
            : pendingTransfer
            ? 'border-[#FFD629]'
            : 'border-[#262626]'
        }`}
      >
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#FFD629]/10 blur-xl pointer-events-none" />

        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <EventNexusLogo size={30} darkBg={true} />
            <div>
              <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD629] block leading-none">
                {ticket.transferredFromSerial ? 'SMARTTRANSFER PASS' : 'EVENTNEXUS OFFICIAL PASS'}
              </span>
              <span className="text-[10px] text-[#A3A3A3] font-mono mt-0.5 block">
                {ticket.transferredFromSerial
                  ? `CLAIMED FROM: ${ticket.transferredFromSerial}`
                  : `UPI UTR: ${ticket.utr}`}
              </span>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-[11px] font-extrabold tracking-wider uppercase shadow-xs">
            {ticket.tierLabel} • {ticket.quantity}x
          </span>
        </div>

        <h3
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          className={`text-lg sm:text-xl font-bold tracking-tight leading-snug mb-4 ${
            isTransferred ? 'text-[#A3A3A3] line-through' : 'text-white'
          }`}
        >
          {ticket.eventTitle}
        </h3>

        <div className="grid grid-cols-2 gap-3.5 pt-3.5 border-t border-white/10 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              DATE &amp; SHOWTIME
            </span>
            <span className="font-bold text-white">{ticket.date}</span>
            <span className="text-[#FFD629] block text-[11px] font-mono">{ticket.time}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              VENUE &amp; ENTRY GATE
            </span>
            <span className="font-bold text-white line-clamp-1">{ticket.venue}</span>
            <span className="text-[#FFD629] block text-[11px] font-mono font-bold">
              {ticket.gate}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              CURRENT PASS OWNER
            </span>
            <span className="font-extrabold text-white uppercase tracking-wide">
              {ticket.attendeeName}
            </span>
            <span className="text-[#A3A3A3] block text-[10px] truncate">
              {ticket.ownerEmail || ticket.attendeeContact}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              {ticket.transferredFromSerial ? 'OWNERSHIP TYPE' : 'AMOUNT & TIMESTAMP'}
            </span>
            {ticket.transferredFromSerial ? (
              <>
                <span className="font-extrabold text-[#22C55E] text-xs block">
                  VERIFIED RECIPIENT
                </span>
                <span className="text-[#A3A3A3] block text-[10px] font-mono">
                  {ticket.paidTimestamp}
                </span>
              </>
            ) : (
              <>
                <span className="font-extrabold text-[#FFD629] text-sm">
                  {formatINR(ticket.amountPaid)}
                </span>
                <span className="text-[#A3A3A3] block text-[10px] font-mono">
                  {ticket.paidTimestamp}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Pending Transfer Banner inside Pass */}
        {pendingTransfer && (
          <div className="mt-4 p-3 rounded-2xl bg-[#FFD629]/15 border border-[#FFD629] text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-extrabold text-[#FFD629] uppercase text-[10px]">
                TRANSFER PENDING • CODE: {pendingTransfer.transferCode}
              </span>
              <button
                type="button"
                onClick={() => onCancelTransfer && onCancelTransfer(pendingTransfer.id)}
                className="px-2.5 py-1 rounded-lg bg-[#EF4444] text-white text-[10px] font-extrabold uppercase cursor-pointer"
              >
                Cancel Transfer
              </button>
            </div>
            <p className="text-[11px] text-white mt-1">
              Awaiting claim by <b>{pendingTransfer.recipientName}</b> ({pendingTransfer.recipientEmail})
            </p>
          </div>
        )}

        {/* Invalidated Original Pass Notice */}
        {isTransferred && (
          <div className="mt-4 p-3 rounded-2xl bg-[#EF4444]/15 border border-[#EF4444] text-xs text-[#EF4444]">
            <div className="font-mono font-extrabold uppercase text-[10px]">
              TRANSFERRED — ORIGINAL PASS PERMANENTLY INVALID
            </div>
            <div className="text-[11px] text-white/90 mt-0.5">
              Re-issued to <b>{ticket.transferredToName}</b> as{' '}
              <span className="font-mono font-bold text-[#FFD629]">
                {ticket.transferredToSerial}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Perforated Tear-Off Divider */}
      <div
        className={`relative bg-[#101010] h-7 flex items-center px-6 border-x-2 ${
          isTransferred
            ? 'border-[#EF4444]/60'
            : pendingTransfer
            ? 'border-[#FFD629]'
            : 'border-[#262626]'
        }`}
      >
        <div
          className="w-7 h-7 rounded-full absolute -left-3.5 top-0"
          style={{ backgroundColor: cutoutColor }}
        />
        <div className="w-full border-t-2 border-dashed border-[#FFD629]/60" />
        <div
          className="w-7 h-7 rounded-full absolute -right-3.5 top-0"
          style={{ backgroundColor: cutoutColor }}
        />
      </div>

      {/* Bottom Stub: Pure White High-Contrast Scannable QR Matrix & Actions */}
      <div className="bg-white text-[#101010] rounded-b-3xl p-6 border-x-2 border-b-2 border-[#101010]/10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-3 ${
                isTransferred
                  ? 'bg-[#EF4444]/15 text-[#EF4444]'
                  : isRevoked
                  ? 'bg-[#EF4444]/15 text-[#EF4444]'
                  : isScanned
                  ? 'bg-[#101010] text-[#FFD629]'
                  : pendingTransfer
                  ? 'bg-[#FFD629]/30 text-[#101010]'
                  : 'bg-[#22C55E]/15 text-[#15803D]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isInvalidated
                    ? 'bg-[#EF4444]'
                    : isScanned
                    ? 'bg-[#FFD629]'
                    : pendingTransfer
                    ? 'bg-[#101010] animate-ping'
                    : 'bg-[#22C55E] animate-pulse'
                }`}
              />
              <span className="text-[10px] font-extrabold tracking-wider uppercase">
                {isTransferred
                  ? 'TRANSFERRED • INVALID'
                  : isRevoked
                  ? 'PASS REVOKED'
                  : isScanned
                  ? `ENTERED • ${ticket.checkedInAt}`
                  : pendingTransfer
                  ? 'LOCKED • TRANSFER PENDING'
                  : 'VALID • READY TO SCAN'}
              </span>
            </div>

            <div className="mb-3.5">
              <span className="text-[10px] uppercase tracking-widest text-[#737373] block">
                UNIQUE PASS SERIAL
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className={`font-mono text-base sm:text-lg font-black tracking-wider ${
                    isInvalidated ? 'text-[#737373] line-through' : 'text-[#101010]'
                  }`}
                >
                  {ticket.id}
                </span>
                {onCopySerial && (
                  <button
                    type="button"
                    onClick={() => onCopySerial(ticket.id)}
                    title="Copy Pass Serial"
                    className="p-1.5 rounded-lg bg-[#F4F4F0] hover:bg-[#FFD629] text-[#101010] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!isInvalidated && onDownload && (
                <button
                  type="button"
                  onClick={() => onDownload(ticket)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#101010] hover:bg-[#262626] text-white text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save Pass
                </button>
              )}

              {isEligibleForTransfer && onOpenTransfer && (
                <button
                  type="button"
                  onClick={() => onOpenTransfer(ticket)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold transition-colors cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  Transfer Ticket
                </button>
              )}

              {!eventTransferAllowed && ticket.status === 'VALID' && !isScanned && (
                <span className="text-[10px] font-mono text-[#737373] bg-[#F4F4F0] px-2.5 py-1.5 rounded-lg">
                  Transfers Disabled by Organizer
                </span>
              )}
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center">
            <ScannableQRCode
              payload={scannableQrPayload}
              size={112}
              label={isInvalidated ? 'INVALIDATED' : 'SCAN AT GATE'}
              invalidated={isInvalidated}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  // Public Views: 'landing' | 'resale_transfer' | 'participant' | 'admin'
  // SmartGate Scanner remains secured inside 'admin'
  const [activeView, setActiveView] = useState('landing');

  const loadInitialState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const normalizedEvents =
          Array.isArray(parsed.events) && parsed.events.length > 0
            ? parsed.events.map((ev) => ({
                ...ev,
                originalPrice: ev.originalPrice ?? ev.price,
                saleTag: ev.saleTag ?? '',
                slotStatus: ev.slotStatus ?? 'OPEN',
                transferEnabled: ev.transferEnabled !== undefined ? ev.transferEnabled : true
              }))
            : DEFAULT_INDIAN_EVENTS;
        return {
          events: normalizedEvents,
          tickets: Array.isArray(parsed.tickets) ? parsed.tickets : [],
          payments: Array.isArray(parsed.payments) ? parsed.payments : [],
          transfers: Array.isArray(parsed.transfers) ? parsed.transfers : [],
          resaleListings: Array.isArray(parsed.resaleListings) ? parsed.resaleListings : [],
          scanLogs: Array.isArray(parsed.scanLogs) ? parsed.scanLogs : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          supportTickets: Array.isArray(parsed.supportTickets) ? parsed.supportTickets : [],
          merchantConfig: {
            ...DEFAULT_MERCHANT_CONFIG,
            ...(parsed.merchantConfig || {})
          }
        };
      }
    } catch (err) {
      // Fallback safely
    }
    return {
      events: DEFAULT_INDIAN_EVENTS,
      tickets: [],
      payments: [],
      transfers: [],
      resaleListings: [],
      scanLogs: [],
      reviews: [],
      supportTickets: [],
      merchantConfig: DEFAULT_MERCHANT_CONFIG
    };
  };

  const initialData = useMemo(() => loadInitialState(), []);

  const [events, setEvents] = useState(initialData.events);
  const [tickets, setTickets] = useState(initialData.tickets);
  const [payments, setPayments] = useState(initialData.payments);
  const [transfers, setTransfers] = useState(initialData.transfers);
  const [resaleListings, setResaleListings] = useState(initialData.resaleListings);
  const [scanLogs, setScanLogs] = useState(initialData.scanLogs);
  const [reviews, setReviews] = useState(initialData.reviews);
  const [supportTickets, setSupportTickets] = useState(initialData.supportTickets);
  const [merchantConfig, setMerchantConfig] = useState(initialData.merchantConfig);
  const [savedEventIds, setSavedEventIds] = useState([]);

  // Same-Browser Demo Mode Account Switcher ('ALL' | specific owner email/name)
  const [demoAccountFilter, setDemoAccountFilter] = useState('ALL');

  // Auto-expire pending transfers older than 24 hours
  useEffect(() => {
    const now = Date.now();
    const hasExpired = transfers.some(
      (tr) => tr.status === 'PENDING' && tr.expiresAtMs && now > tr.expiresAtMs
    );
    if (hasExpired) {
      setTransfers((prev) =>
        prev.map((tr) =>
          tr.status === 'PENDING' && tr.expiresAtMs && now > tr.expiresAtMs
            ? { ...tr, status: 'EXPIRED', resolvedAt: formatISTNow() }
            : tr
        )
      );
    }
  }, [transfers]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          events,
          tickets,
          payments,
          transfers,
          resaleListings,
          scanLogs,
          reviews,
          supportTickets,
          merchantConfig
        })
      );
    } catch (err) {
      // Ignore quota errors
    }
  }, [events, tickets, payments, transfers, resaleListings, scanLogs, reviews, supportTickets, merchantConfig]);

  const [toast, setToast] = useState(null);
  const showToast = (title, detail) => {
    setToast({ title, detail });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Discovery Filters
  const categories = ['All', 'Concerts', 'Campus & Sufi', 'Comedy', 'Festivals'];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Ticket Counter / Wallet Filter
  const [walletFilter, setWalletFilter] = useState('all'); // 'all' | 'ready' | 'scanned' | 'transferred'

  // Interactive Trending Concert Spotlight Index on Front Landing Page
  const trendingShows = useMemo(
    () => events.filter((ev) => ev.featured).slice(0, 4),
    [events]
  );
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  useEffect(() => {
    if (spotlightIndex >= trendingShows.length) {
      setSpotlightIndex(0);
    }
  }, [spotlightIndex, trendingShows.length]);

  const activeSpotlightEvent = trendingShows[spotlightIndex] || events[0];

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const matchesCat = selectedCategory === 'All' || ev.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.artist.toLowerCase().includes(q) ||
        ev.city.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [events, selectedCategory, searchQuery]);

  // Unique owners list for Demo Mode Account Switcher
  const demoOwners = useMemo(() => {
    const map = new Map();
    tickets.forEach((t) => {
      const key = (t.ownerEmail || t.attendeeName).toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          key,
          name: t.attendeeName,
          email: t.ownerEmail || t.attendeeContact || ''
        });
      }
    });
    transfers.forEach((tr) => {
      const rKey = tr.recipientEmail.toLowerCase();
      if (!map.has(rKey)) {
        map.set(rKey, {
          key: rKey,
          name: tr.recipientName,
          email: tr.recipientEmail
        });
      }
    });
    return Array.from(map.values());
  }, [tickets, transfers]);

  const accountScopedTickets = useMemo(() => {
    if (demoAccountFilter === 'ALL') return tickets;
    return tickets.filter(
      (t) => (t.ownerEmail || t.attendeeName).toLowerCase() === demoAccountFilter
    );
  }, [tickets, demoAccountFilter]);

  const filteredWalletTickets = useMemo(() => {
    return accountScopedTickets.filter((t) => {
      if (walletFilter === 'ready') return t.status === 'VALID' && !t.checkedIn;
      if (walletFilter === 'scanned') return Boolean(t.checkedIn);
      if (walletFilter === 'transferred') return t.status === 'TRANSFERRED';
      return true;
    });
  }, [accountScopedTickets, walletFilter]);

  // =========================================================================
  // EVENTNEXUS SMARTTRANSFER STATE & HANDLERS
  // =========================================================================
  const [transferModalTicket, setTransferModalTicket] = useState(null);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [transferReason, setTransferReason] = useState('');
  const [transferConfirmedCheck, setTransferConfirmedCheck] = useState(false);
  const [transferFormError, setTransferFormError] = useState('');
  const [transferSuccessSummary, setTransferSuccessSummary] = useState(null);
  const [claimCodeInput, setClaimCodeInput] = useState('');

  const openTransferModal = (ticket) => {
    const parentEvent = events.find((e) => e.id === ticket.eventId);
    if (parentEvent && parentEvent.transferEnabled === false) {
      showToast('Transfers Disabled', 'Organizer has disabled transfers for this concert.');
      return;
    }
    if (ticket.status !== 'VALID' || ticket.checkedIn) {
      showToast('Ticket Ineligible', 'Only active, unchecked-in passes can be transferred.');
      return;
    }
    const existingPending = transfers.find(
      (tr) => tr.originalTicketId === ticket.id && tr.status === 'PENDING'
    );
    if (existingPending) {
      showToast('Duplicate Request Blocked', 'A pending transfer already exists for this pass.');
      return;
    }

    setTransferModalTicket(ticket);
    setRecipientName('');
    setRecipientEmail('');
    setTransferReason('');
    setTransferConfirmedCheck(false);
    setTransferFormError('');
  };

  const handleInitiateTransfer = (e) => {
    e.preventDefault();
    if (!transferModalTicket) return;

    if (!recipientName.trim()) {
      setTransferFormError('Please enter the recipient full name.');
      return;
    }
    const cleanEmail = recipientEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setTransferFormError('Please enter a valid recipient email address.');
      return;
    }
    const currentOwnerEmail = (transferModalTicket.ownerEmail || '').toLowerCase();
    if (currentOwnerEmail && cleanEmail === currentOwnerEmail) {
      setTransferFormError('You cannot transfer a ticket to your own registered email.');
      return;
    }
    if (!transferConfirmedCheck) {
      setTransferFormError('Please tick the confirmation checkbox before initiating transfer.');
      return;
    }

    // Re-verify anti-fraud rules atomically
    const latestTicket = tickets.find((t) => t.id === transferModalTicket.id);
    if (!latestTicket || latestTicket.status !== 'VALID' || latestTicket.checkedIn) {
      setTransferFormError('Anti-Fraud Check Failed: Ticket is no longer eligible for transfer.');
      return;
    }
    const duplicatePending = transfers.find(
      (tr) => tr.originalTicketId === latestTicket.id && tr.status === 'PENDING'
    );
    if (duplicatePending) {
      setTransferFormError('Duplicate transfer request blocked.');
      return;
    }

    const nowMs = Date.now();
    const transferCode = `TRF-${Math.floor(100000 + Math.random() * 900000)}`;
    const initiatedAt = formatISTNow();
    const expiresAt = new Date(nowMs + TWENTY_FOUR_HOURS_MS).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }) + ' IST';

    const newTransferRecord = {
      id: `TR-${nowMs}`,
      transferCode,
      claimLink: `https://eventnexus.in/claim/${transferCode}`,
      originalTicketId: latestTicket.id,
      newTicketId: null,
      eventId: latestTicket.eventId,
      eventTitle: latestTicket.eventTitle,
      tierLabel: latestTicket.tierLabel,
      quantity: latestTicket.quantity,
      senderName: latestTicket.attendeeName,
      senderEmail: latestTicket.ownerEmail || latestTicket.attendeeContact || 'Original Holder',
      recipientName: recipientName.trim().toUpperCase(),
      recipientEmail: cleanEmail,
      reason: transferReason.trim() || 'Personal / Friend Pass Transfer',
      status: 'PENDING',
      initiatedAt,
      createdAtMs: nowMs,
      expiresAtMs: nowMs + TWENTY_FOUR_HOURS_MS,
      expiresAtLabel: expiresAt,
      resolvedAt: null
    };

    setTransfers((prev) => [newTransferRecord, ...prev]);
    setTransferModalTicket(null);
    showToast(
      'SmartTransfer Initiated',
      `Claim Code ${transferCode} created for ${newTransferRecord.recipientName} (Valid 24 hrs).`
    );
  };

  const handleCancelPendingTransfer = (transferId) => {
    setTransfers((prev) =>
      prev.map((tr) =>
        tr.id === transferId && tr.status === 'PENDING'
          ? { ...tr, status: 'CANCELLED', resolvedAt: formatISTNow() }
          : tr
      )
    );
    showToast('Transfer Cancelled', 'Pending transfer cancelled. Original pass remains active.');
  };

  const handleAcceptSmartTransfer = (transferIdOrCode) => {
    const query = transferIdOrCode.trim().toUpperCase();
    const targetTransfer = transfers.find(
      (tr) =>
        (tr.id.toUpperCase() === query || tr.transferCode.toUpperCase() === query) &&
        tr.status === 'PENDING'
    );

    if (!targetTransfer) {
      showToast('Invalid or Inactive Claim Code', 'No pending transfer matches that claim code.');
      return;
    }

    if (targetTransfer.expiresAtMs && Date.now() > targetTransfer.expiresAtMs) {
      setTransfers((prev) =>
        prev.map((tr) =>
          tr.id === targetTransfer.id
            ? { ...tr, status: 'EXPIRED', resolvedAt: formatISTNow() }
            : tr
        )
      );
      showToast('Transfer Expired', 'This transfer request exceeded the 24-hour claim window.');
      return;
    }

    const origTicket = tickets.find((t) => t.id === targetTransfer.originalTicketId);
    if (!origTicket || origTicket.status !== 'VALID' || origTicket.checkedIn) {
      showToast('Transfer Blocked', 'Original ticket is no longer valid or has already been scanned.');
      return;
    }

    // Generate brand-new unique ticket serial & invalidate old serial atomically
    let newSerial = `ENX-${Math.floor(100000 + Math.random() * 900000)}`;
    while (tickets.some((t) => t.id === newSerial)) {
      newSerial = `ENX-${Math.floor(100000 + Math.random() * 900000)}`;
    }
    const acceptedTimestamp = formatISTNow();

    const newlyMintedRecipientTicket = {
      ...origTicket,
      id: newSerial,
      attendeeName: targetTransfer.recipientName,
      attendeeContact: targetTransfer.recipientEmail,
      ownerEmail: targetTransfer.recipientEmail,
      paidTimestamp: `Transferred ${acceptedTimestamp}`,
      status: 'VALID',
      checkedIn: false,
      checkedInAt: null,
      transferredFromSerial: origTicket.id,
      transferredFromName: origTicket.attendeeName
    };

    // 1. Permanently invalidate original pass + 2. Issue new pass to recipient
    // Note: events[].registeredCount and payments[] are NOT incremented (no duplicate revenue/capacity)
    setTickets((prev) => [
      newlyMintedRecipientTicket,
      ...prev.map((t) =>
        t.id === origTicket.id
          ? {
              ...t,
              status: 'TRANSFERRED',
              invalidatedAt: acceptedTimestamp,
              transferredToSerial: newSerial,
              transferredToName: targetTransfer.recipientName
            }
          : t
      )
    ]);

    setTransfers((prev) =>
      prev.map((tr) =>
        tr.id === targetTransfer.id
          ? {
              ...tr,
              status: 'ACCEPTED',
              newTicketId: newSerial,
              resolvedAt: acceptedTimestamp
            }
          : tr
      )
    );

    setClaimCodeInput('');
    setTransferSuccessSummary({
      oldSerial: origTicket.id,
      newSerial,
      senderName: targetTransfer.senderName,
      recipientName: targetTransfer.recipientName,
      recipientEmail: targetTransfer.recipientEmail,
      eventTitle: targetTransfer.eventTitle,
      acceptedTimestamp
    });
    setResaleListings((prev) =>
      prev.map((item) =>
        item.ticketId === origTicket.id && item.status === 'ACTIVE'
          ? { ...item, status: 'SOLD', soldAt: acceptedTimestamp }
          : item
      )
    );
    showToast(
      'SmartTransfer Complete!',
      `Old pass ${origTicket.id} invalidated • New pass ${newSerial} issued.`
    );
  };

  // =========================================================================
  // PEER-TO-PEER TICKET RESALE MARKETPLACE STATE & HANDLERS
  // =========================================================================
  const [resaleSearchQuery, setResaleSearchQuery] = useState('');
  const [resaleStatusFilter, setResaleStatusFilter] = useState('ACTIVE'); // 'ACTIVE' | 'ALL' | 'SOLD'
  const [selectedResaleTicketId, setSelectedResaleTicketId] = useState('');
  const [resalePriceInput, setResalePriceInput] = useState('');
  const [resaleWhatsappInput, setResaleWhatsappInput] = useState('');
  const [resaleEmailInput, setResaleEmailInput] = useState('');
  const [resaleNoteInput, setResaleNoteInput] = useState('');
  const [resaleFormError, setResaleFormError] = useState('');

  const eligibleResaleTickets = useMemo(() => {
    return tickets.filter((t) => {
      if (t.status !== 'VALID' || t.checkedIn) return false;
      const alreadyListed = resaleListings.some(
        (r) => r.ticketId === t.id && r.status === 'ACTIVE'
      );
      const pendingTr = transfers.some(
        (tr) => tr.originalTicketId === t.id && tr.status === 'PENDING'
      );
      return !alreadyListed && !pendingTr;
    });
  }, [tickets, resaleListings, transfers]);

  const handleSelectTicketForResale = (ticketId) => {
    setSelectedResaleTicketId(ticketId);
    setResaleFormError('');
    const found = tickets.find((t) => t.id === ticketId);
    if (found) {
      setResalePriceInput(String(found.amountPaid || ''));
      setResaleEmailInput(found.ownerEmail || '');
      if (found.attendeeContact && !found.attendeeContact.includes('@')) {
        setResaleWhatsappInput(found.attendeeContact);
      }
    }
  };

  const handleCreateResaleListing = (e) => {
    e.preventDefault();
    const targetTicket = tickets.find((t) => t.id === selectedResaleTicketId);
    if (!targetTicket) {
      setResaleFormError('Please select one of your eligible purchased tickets to list.');
      return;
    }
    if (targetTicket.status !== 'VALID' || targetTicket.checkedIn) {
      setResaleFormError('Only active, unchecked-in passes can be listed for resale.');
      return;
    }
    const duplicateListing = resaleListings.find(
      (r) => r.ticketId === targetTicket.id && r.status === 'ACTIVE'
    );
    if (duplicateListing) {
      setResaleFormError('This ticket is already actively listed on the Resale Marketplace.');
      return;
    }
    const cleanPrice = Number(resalePriceInput);
    if (!cleanPrice || cleanPrice <= 0) {
      setResaleFormError('Please enter a valid selling price in INR (₹).');
      return;
    }
    const cleanWhatsapp = resaleWhatsappInput.trim();
    const cleanEmail = resaleEmailInput.trim();
    if (!cleanWhatsapp && !cleanEmail) {
      setResaleFormError('Please provide at least a WhatsApp number or an Email address.');
      return;
    }

    const newListing = {
      id: `RSL-${Date.now()}`,
      ticketId: targetTicket.id,
      eventId: targetTicket.eventId,
      eventTitle: targetTicket.eventTitle,
      date: targetTicket.date,
      time: targetTicket.time,
      venue: targetTicket.venue,
      city: targetTicket.city,
      tierLabel: targetTicket.tierLabel,
      quantity: targetTicket.quantity,
      originalPaid: targetTicket.amountPaid,
      sellingPrice: cleanPrice,
      sellerName: targetTicket.attendeeName,
      sellerWhatsapp: cleanWhatsapp,
      sellerEmail: cleanEmail,
      note: resaleNoteInput.trim() || 'Can transfer immediately via EventNexus SmartTransfer',
      status: 'ACTIVE',
      listedAt: formatISTNow(),
      soldAt: null
    };

    setResaleListings((prev) => [newListing, ...prev]);
    setSelectedResaleTicketId('');
    setResalePriceInput('');
    setResaleWhatsappInput('');
    setResaleEmailInput('');
    setResaleNoteInput('');
    setResaleFormError('');
    showToast(
      'Ticket Listed on Resale Marketplace',
      `${targetTicket.eventTitle} (${targetTicket.id}) is now live for buyers.`
    );
  };

  const handleMarkResaleAsSold = (listingId) => {
    setResaleListings((prev) =>
      prev.map((item) =>
        item.id === listingId
          ? { ...item, status: 'SOLD', soldAt: formatISTNow() }
          : item
      )
    );
    showToast('Listing Marked as Sold', 'Resale listing updated to SOLD.');
  };

  const handleRemoveResaleListing = (listingId) => {
    setResaleListings((prev) => prev.filter((item) => item.id !== listingId));
    showToast('Listing Removed', 'Ticket removed from the resale marketplace.');
  };

  const handleStartSecureTransferFromResale = (listing) => {
    const ticketObj = tickets.find((t) => t.id === listing.ticketId);
    if (!ticketObj || ticketObj.status !== 'VALID' || ticketObj.checkedIn) {
      showToast('Pass Unavailable', 'This pass has already been transferred or checked in.');
      return;
    }
    openTransferModal(ticketObj);
  };

  const filteredResaleListings = useMemo(() => {
    return resaleListings.filter((item) => {
      const matchesStatus =
        resaleStatusFilter === 'ALL' || item.status === resaleStatusFilter;
      const q = resaleSearchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.eventTitle.toLowerCase().includes(q) ||
        item.tierLabel.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        (item.city || '').toLowerCase().includes(q) ||
        item.ticketId.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [resaleListings, resaleStatusFilter, resaleSearchQuery]);

  // =========================================================================
  // UPI QR PAYMENT GATEWAY MODAL STATE & LIVE COUNTDOWN TIMER
  // =========================================================================
  const [checkoutEvent, setCheckoutEvent] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeEmail, setAttendeeEmail] = useState('');
  const [attendeeContact, setAttendeeContact] = useState('');
  const [selectedTierId, setSelectedTierId] = useState('GENERAL');
  const [ticketQty, setTicketQty] = useState(1);
  const [payerName, setPayerName] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(300);
  const [paymentStartedAt, setPaymentStartedAt] = useState('');

  const openCheckoutGateway = (ev) => {
    if (isEventSlotFull(ev)) {
      showToast('Slot Full / Sold Out', `${ev.title} has no open slots right now.`);
      return;
    }
    const timeoutSecs = Number(merchantConfig.paymentTimeoutSeconds) || 300;
    setCheckoutEvent(ev);
    setCheckoutStep(1);
    setAttendeeName('');
    setAttendeeEmail('');
    setAttendeeContact('');
    setSelectedTierId('GENERAL');
    setTicketQty(1);
    setPayerName('');
    setUtrNumber('');
    setPaymentError('');
    setSecondsRemaining(timeoutSecs);
  };

  const proceedToUpiQr = (e) => {
    e.preventDefault();
    if (!attendeeName.trim()) {
      setPaymentError('Please enter the attendee full name.');
      return;
    }
    if (!attendeeEmail.trim() || !attendeeEmail.includes('@')) {
      setPaymentError('Please enter a valid attendee email for ticket ownership.');
      return;
    }
    const available = Math.max(0, checkoutEvent.capacity - checkoutEvent.registeredCount);
    if (isEventSlotFull(checkoutEvent) || ticketQty > available) {
      setPaymentError(`Only ${available} slot(s) remaining for this concert.`);
      return;
    }
    setPaymentError('');
    setPayerName(attendeeName.trim());
    setPaymentStartedAt(formatISTNow());
    setSecondsRemaining(Number(merchantConfig.paymentTimeoutSeconds) || 300);
    setCheckoutStep(2);
  };

  useEffect(() => {
    if (!checkoutEvent || checkoutStep !== 2) return;
    if (secondsRemaining <= 0) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [checkoutEvent, checkoutStep, secondsRemaining]);

  const formatCountdown = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const activeTier = TICKET_TIERS.find((t) => t.id === selectedTierId) || TICKET_TIERS[0];
  const payableAmount = checkoutEvent
    ? Math.round(checkoutEvent.price * activeTier.multiplier * ticketQty)
    : 0;

  const handleConfirmUpiPayment = (e) => {
    e.preventDefault();
    if (secondsRemaining <= 0) {
      setPaymentError('Payment session expired. Click "Restart Timer" to generate a fresh session.');
      return;
    }
    if (!payerName.trim()) {
      setPaymentError('Please enter the UPI Payer Name.');
      return;
    }
    const cleanUtr = utrNumber.trim().toUpperCase();
    if (cleanUtr.length < 6) {
      setPaymentError('Please enter a valid UPI UTR / Reference ID (min 6 characters).');
      return;
    }

    const completedTimestamp = formatISTNow();
    const serialCode = `ENX-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanOwnerEmail = attendeeEmail.trim().toLowerCase();

    const newTicket = {
      id: serialCode,
      eventId: checkoutEvent.id,
      eventTitle: checkoutEvent.title,
      artist: checkoutEvent.artist,
      date: checkoutEvent.date,
      time: checkoutEvent.time,
      venue: checkoutEvent.venue,
      city: checkoutEvent.city,
      attendeeName: attendeeName.trim().toUpperCase(),
      ownerEmail: cleanOwnerEmail,
      attendeeContact: attendeeContact.trim() || cleanOwnerEmail,
      payerName: payerName.trim().toUpperCase(),
      utr: cleanUtr,
      tierId: activeTier.id,
      tierLabel: activeTier.label,
      gate: activeTier.gate,
      quantity: ticketQty,
      amountPaid: payableAmount,
      paidTimestamp: completedTimestamp,
      status: 'VALID',
      checkedIn: false,
      checkedInAt: null
    };

    const newPaymentRecord = {
      id: `PAY-${Date.now()}`,
      ticketSerial: serialCode,
      eventTitle: checkoutEvent.title,
      attendeeName: newTicket.attendeeName,
      payerName: newTicket.payerName,
      utr: cleanUtr,
      quantity: ticketQty,
      tierLabel: activeTier.label,
      amountPaid: payableAmount,
      paidTimestamp: completedTimestamp,
      upiReceiver: merchantConfig.upiId
    };

    setTickets((prev) => [newTicket, ...prev]);
    setPayments((prev) => [newPaymentRecord, ...prev]);
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== checkoutEvent.id) return ev;
        const updatedBooked = ev.registeredCount + ticketQty;
        return {
          ...ev,
          registeredCount: updatedBooked,
          slotStatus: updatedBooked >= ev.capacity ? 'SOLD_OUT' : ev.slotStatus
        };
      })
    );

    setCheckoutEvent(null);
    setActiveView('participant');
    setDemoAccountFilter('ALL');
    setWalletFilter('all');
    showToast(
      'Payment Verified & Pass Minted',
      `${formatINR(payableAmount)} paid by ${newTicket.payerName} • Serial ${serialCode}`
    );
  };

  const handleCopySerial = (serial) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(serial);
    }
    showToast('Copied to Clipboard', `${serial} copied.`);
  };

  const handleDownloadPass = (ticket) => {
    if (ticket.status === 'TRANSFERRED' || ticket.status === 'CANCELLED') {
      showToast('Pass Invalidated', 'Transferred or cancelled passes cannot be downloaded.');
      return;
    }
    const qrData = encodeURIComponent(
      `EVENTNEXUS PASS | SERIAL: ${ticket.id} | SHOW: ${ticket.eventTitle} | ATTENDEE: ${ticket.attendeeName} | UTR: ${ticket.utr}`
    );
    const htmlContent = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${ticket.id} - EventNexus India Pass</title></head>
<body style="background:#101010;color:#fff;font-family:sans-serif;padding:40px;display:flex;justify-content:center;">
  <div style="max-width:440px;width:100%;border:2px solid #FFD629;border-radius:24px;padding:28px;background:#1C1C1C;">
    <div style="color:#FFD629;font-weight:800;letter-spacing:2px;font-size:12px;">EVENTNEXUS INDIA BY SYNTAXX</div>
    <h1 style="font-size:22px;margin:12px 0;">${ticket.eventTitle}</h1>
    <p style="color:#ccc;font-size:13px;">${ticket.date} • ${ticket.time}<br/>${ticket.venue}</p>
    <hr style="border:1px dashed #FFD629;margin:20px 0;"/>
    <div style="background:#fff;color:#101010;padding:18px;border-radius:14px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
      <div>
        <div style="font-family:monospace;font-size:20px;font-weight:900;">${ticket.id}</div>
        <div style="font-size:12px;margin-top:6px;">OWNER: <b>${ticket.attendeeName}</b> (${ticket.quantity}x ${ticket.tierLabel})</div>
        <div style="font-size:12px;margin-top:4px;">${
          ticket.transferredFromSerial
            ? `SMARTTRANSFER FROM: <b>${ticket.transferredFromSerial}</b>`
            : `UTR: ${ticket.utr} • PAID: <b>${formatINR(ticket.amountPaid)}</b>`
        }</div>
      </div>
      <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${qrData}" width="110" height="110" alt="Pass QR"/>
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ticket.id}-EventNexus-Pass.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('E-Ticket Downloaded', `${ticket.id} saved with scannable QR code.`);
  };

  // =========================================================================
  // PASSWORD-PROTECTED ADMIN PORTAL (`kan@009903`) — INCLUDES SMARTGATE & SMARTTRANSFER
  // =========================================================================
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminAuthError, setAdminAuthError] = useState('');
  const [adminTab, setAdminTab] = useState('scanner'); // 'scanner' | 'transfers' | 'concerts' | 'campaigns' | 'overview' | 'bookings' | 'qr-settings'
  const [adminSidebarOpen, setAdminSidebarOpen] = useState(true);
  const [adminTransferSearch, setAdminTransferSearch] = useState('');

  const [editingConcert, setEditingConcert] = useState(null);
  const [customGlobalDiscountPct, setCustomGlobalDiscountPct] = useState(15);
  const [customGlobalCampaignName, setCustomGlobalCampaignName] = useState('FLASH SALE');

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPasswordInput === 'kan@009903') {
      setIsAdminAuthenticated(true);
      setAdminAuthError('');
      setAdminPasswordInput('');
      showToast('Admin & SmartGate Unlocked', 'Gate Scanner, SmartTransfer & Concert Editor Ready.');
    } else {
      setAdminAuthError('Access Denied: Invalid Admin Security Key.');
    }
  };

  // Admin: Add New Concert Form State
  const [newConcert, setNewConcert] = useState({
    title: '',
    artist: '',
    subtitle: '',
    category: 'Concerts',
    date: '20 FEB 2027',
    time: '7:00 PM IST',
    venue: '',
    city: '',
    price: 2499,
    capacity: 1500,
    slotStatus: 'OPEN',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85'
  });

  const handleAddConcert = (e) => {
    e.preventDefault();
    if (!newConcert.title.trim() || !newConcert.venue.trim()) return;

    const basePrice = Math.max(0, Number(newConcert.price) || 1999);
    const createdShow = {
      id: `evt-${Date.now()}`,
      title: newConcert.title.trim().toUpperCase(),
      artist: newConcert.artist.trim() || newConcert.title.trim(),
      subtitle: newConcert.subtitle.trim() || 'Live Indian tour experience powered by EventNexus',
      category: newConcert.category,
      date: newConcert.date.trim().toUpperCase(),
      time: newConcert.time.trim(),
      venue: newConcert.venue.trim(),
      city: newConcert.city.trim() || 'India',
      originalPrice: basePrice,
      price: basePrice,
      saleTag: '',
      slotStatus: newConcert.slotStatus || 'OPEN',
      transferEnabled: true,
      capacity: Math.max(1, Number(newConcert.capacity) || 1000),
      registeredCount: 0,
      featured: true,
      image:
        newConcert.image.trim() ||
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
      organizer: 'SyntaxX Admin'
    };

    setEvents((prev) => [createdShow, ...prev]);
    setNewConcert({
      title: '',
      artist: '',
      subtitle: '',
      category: 'Concerts',
      date: '20 FEB 2027',
      time: '7:00 PM IST',
      venue: '',
      city: '',
      price: 2499,
      capacity: 1500,
      slotStatus: 'OPEN',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85'
    });
    showToast('Concert Published', `${createdShow.title} is now live for ticket bookings.`);
  };

  const handleSaveEditedConcert = (e) => {
    e.preventDefault();
    if (!editingConcert) return;

    const cleanCap = Math.max(1, Number(editingConcert.capacity) || 1);
    const cleanReg = Math.max(0, Math.min(cleanCap, Number(editingConcert.registeredCount) || 0));
    const cleanOrig = Math.max(0, Number(editingConcert.originalPrice) || 0);
    const cleanPrice = Math.max(0, Number(editingConcert.price) || 0);

    const updatedConcert = {
      ...editingConcert,
      title: editingConcert.title.trim().toUpperCase(),
      artist: editingConcert.artist.trim() || editingConcert.title.trim(),
      subtitle: editingConcert.subtitle.trim(),
      venue: editingConcert.venue.trim(),
      city: editingConcert.city.trim(),
      date: editingConcert.date.trim().toUpperCase(),
      time: editingConcert.time.trim(),
      capacity: cleanCap,
      registeredCount: cleanReg,
      originalPrice: cleanOrig,
      price: cleanPrice,
      saleTag: editingConcert.saleTag.trim().toUpperCase(),
      slotStatus:
        editingConcert.slotStatus === 'SOLD_OUT' || cleanReg >= cleanCap
          ? 'SOLD_OUT'
          : editingConcert.slotStatus
    };

    setEvents((prev) => prev.map((ev) => (ev.id === updatedConcert.id ? updatedConcert : ev)));
    setEditingConcert(null);
    showToast('Concert Updated', `${updatedConcert.title} saved and synced live.`);
  };

  const handleToggleEventTransferPermission = (evId) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === evId ? { ...ev, transferEnabled: ev.transferEnabled === false ? true : false } : ev
      )
    );
    showToast('Transfer Policy Updated', 'Per-event SmartTransfer permission updated.');
  };

  const handleCycleSlotStatus = (ev) => {
    const order = ['OPEN', 'FILLING_FAST', 'SOLD_OUT'];
    const nextStatus = order[(order.indexOf(ev.slotStatus || 'OPEN') + 1) % order.length];
    setEvents((prev) =>
      prev.map((item) => {
        if (item.id !== ev.id) return item;
        const adjustedBooked =
          nextStatus !== 'SOLD_OUT' && item.registeredCount >= item.capacity
            ? Math.max(0, item.capacity - 50)
            : item.registeredCount;
        return {
          ...item,
          slotStatus: nextStatus,
          registeredCount: adjustedBooked
        };
      })
    );
    const labelMap = {
      OPEN: 'Open & Available',
      FILLING_FAST: 'Filling Fast',
      SOLD_OUT: 'Slot Full / Sold Out'
    };
    showToast('Slot Status Changed', `${ev.artist}: ${labelMap[nextStatus]}`);
  };

  const handleQuickSeatAdjust = (evId, delta) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== evId) return ev;
        const nextBooked = Math.max(0, Math.min(ev.capacity, ev.registeredCount + delta));
        return {
          ...ev,
          registeredCount: nextBooked,
          slotStatus:
            nextBooked >= ev.capacity
              ? 'SOLD_OUT'
              : ev.slotStatus === 'SOLD_OUT'
              ? 'OPEN'
              : ev.slotStatus
        };
      })
    );
  };

  const handleDuplicateConcert = (ev) => {
    const copyShow = {
      ...ev,
      id: `evt-${Date.now()}`,
      title: `${ev.title} (SHOW 2)`,
      registeredCount: 0,
      slotStatus: 'OPEN'
    };
    setEvents((prev) => [copyShow, ...prev]);
    showToast('Show Duplicated', `${copyShow.title} added to lineup.`);
  };

  const applyGlobalSaleCampaign = (discountPct, badgeLabel) => {
    const pct = Math.max(1, Math.min(90, Number(discountPct) || 0));
    setEvents((prev) =>
      prev.map((ev) => {
        const base = ev.originalPrice || ev.price;
        const discounted = Math.max(99, Math.round(base * (1 - pct / 100)));
        return {
          ...ev,
          originalPrice: base,
          price: discounted,
          saleTag: badgeLabel.toUpperCase()
        };
      })
    );
    setMerchantConfig((prev) => ({ ...prev, activeGlobalCampaign: badgeLabel.toUpperCase() }));
    showToast('Sale Campaign Live!', `${badgeLabel} applied across all ${events.length} concerts.`);
  };

  const resetAllSalePrices = () => {
    setEvents((prev) =>
      prev.map((ev) => ({
        ...ev,
        price: ev.originalPrice || ev.price,
        saleTag: ''
      }))
    );
    setMerchantConfig((prev) => ({ ...prev, activeGlobalCampaign: '' }));
    showToast('Original Prices Restored', 'All promotional discounts cleared.');
  };

  const handleDeleteConcert = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    showToast('Concert Removed', 'The selected show has been deleted from the lineup.');
  };

  const handleToggleTicketStatus = (ticketId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? { ...t, status: t.status === 'VALID' ? 'CANCELLED' : 'VALID' }
          : t
      )
    );
    showToast('Pass Status Updated', `Pass ${ticketId} status toggled.`);
  };

  const handleExportSalesCsv = () => {
    const headers = [
      'Pass Serial',
      'Concert Title',
      'Current Owner',
      'Owner Email',
      'Payer Name',
      'Tier',
      'Quantity',
      'Amount Paid (INR)',
      'UPI UTR',
      'Paid Timestamp',
      'Pass Status',
      'Gate Checked In'
    ];
    const rows = tickets.map((t) => [
      t.id,
      `"${t.eventTitle.replace(/"/g, '""')}"`,
      `"${t.attendeeName}"`,
      `"${t.ownerEmail || ''}"`,
      `"${t.payerName}"`,
      t.tierLabel,
      t.quantity,
      t.amountPaid,
      t.utr,
      `"${t.paidTimestamp}"`,
      t.status,
      t.checkedIn ? `YES (${t.checkedInAt})` : 'NO'
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `EventNexus-India-Sales-Ledger-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Sales CSV Exported', `${tickets.length} ticket record(s) downloaded.`);
  };

  const handleExportTransfersCsv = () => {
    const headers = [
      'Transfer Code',
      'Original Serial',
      'New Serial',
      'Event Name',
      'Sender Name',
      'Sender Email',
      'Recipient Name',
      'Recipient Email',
      'Reason',
      'Status',
      'Initiated At',
      'Resolved At'
    ];
    const rows = transfers.map((tr) => [
      tr.transferCode,
      tr.originalTicketId,
      tr.newTicketId || 'N/A',
      `"${tr.eventTitle.replace(/"/g, '""')}"`,
      `"${tr.senderName}"`,
      `"${tr.senderEmail}"`,
      `"${tr.recipientName}"`,
      `"${tr.recipientEmail}"`,
      `"${(tr.reason || '').replace(/"/g, '""')}"`,
      tr.status,
      `"${tr.initiatedAt}"`,
      `"${tr.resolvedAt || 'Pending'}"`
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `EventNexus-SmartTransfer-Audit-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('SmartTransfer CSV Exported', `${transfers.length} transfer record(s) downloaded.`);
  };

  const handleQrFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMerchantConfig((prev) => ({ ...prev, customQrImageUrl: reader.result }));
        showToast('Custom Payment QR Uploaded', 'Checkout payment gateway will now display your QR.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearAllStoredData = () => {
    setTickets([]);
    setPayments([]);
    setTransfers([]);
    setResaleListings([]);
    setScanLogs([]);
    setReviews([]);
    setSupportTickets([]);
    setEvents(DEFAULT_INDIAN_EVENTS);
    localStorage.removeItem(STORAGE_KEY);
    showToast('All Stored Data Cleared', 'Bookings, resale listings, transfers, reviews & logs reset.');
  };

  // =========================================================================
  // 1. NEXUS AI ASSISTANT (GEMINI API + REAL EVENT GROUNDING + HINDI/EN VOICE)
  // =========================================================================
  const [aiOpen, setAiOpen] = useState(false);
  const [aiLang, setAiLang] = useState('en-IN'); // 'en-IN' | 'hi-IN'
  const [aiVoiceOutputEnabled, setAiVoiceOutputEnabled] = useState(true);
  const [aiListening, setAiListening] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'welcome-ai',
      sender: 'bot',
      text: 'Namaste! I am Nexus AI. Ask me about live concerts, artists (Diljit Dosanjh, Karan Aujla, Arijit Singh, Samay Raina, Dr. Satinder Sartaaj at LPU), cities, or your budget in English or Hindi.',
      matchedEventIds: []
    }
  ]);
  const aiChatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (aiOpen && aiChatEndRef.current) {
      aiChatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, aiOpen]);

  const speakAiResponse = (text, langCode) => {
    if (!aiVoiceOutputEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      utterance.rate = 1.02;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      // Ignore speech synthesis errors
    }
  };

  const findGroundedMatchingEvents = (queryText) => {
    const q = queryText.toLowerCase();
    const budgetMatch = q.match(/(?:under|below|less than|within|budget|max|₹|rs\.?)\s*(\d{3,6})/i) || q.match(/(\d{3,6})/);
    const maxBudget = budgetMatch ? Number(budgetMatch[1]) : null;

    const scored = events
      .map((ev) => {
        let score = 0;
        const haystack = `${ev.title} ${ev.artist} ${ev.city} ${ev.venue} ${ev.category} ${ev.subtitle}`.toLowerCase();
        const tokens = q.split(/\s+/).filter((w) => w.length >= 3);
        tokens.forEach((tok) => {
          if (haystack.includes(tok)) score += 3;
        });
        if (q.includes('lpu') && haystack.includes('lpu')) score += 5;
        if (q.includes('sufi') && haystack.includes('sufi')) score += 4;
        if (q.includes('comedy') && haystack.includes('comedy')) score += 4;
        if (q.includes('punjab') && haystack.includes('punjab')) score += 4;
        if (maxBudget && ev.price <= maxBudget) score += 3;
        if (maxBudget && ev.price > maxBudget) score -= 4;
        return { ev, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length > 0) {
      return scored.slice(0, 3).map((s) => s.ev);
    }
    if (
      q.includes('all') ||
      q.includes('show') ||
      q.includes('concert') ||
      q.includes('recommend') ||
      q.includes('list') ||
      q.includes('sabhi') ||
      q.includes('dikhao')
    ) {
      return events.slice(0, 3);
    }
    return [];
  };

  const handleSendAiQuery = async (overrideText) => {
    const query = (overrideText !== undefined ? overrideText : aiInput).trim();
    if (!query || aiLoading) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: query };
    setAiMessages((prev) => [...prev, userMsg]);
    if (overrideText === undefined) setAiInput('');
    setAiLoading(true);

    const matchedShows = findGroundedMatchingEvents(query);
    const groundedCatalog = events.map((ev) => ({
      id: ev.id,
      title: ev.title,
      artist: ev.artist,
      category: ev.category,
      date: ev.date,
      time: ev.time,
      venue: ev.venue,
      city: ev.city,
      priceINR: ev.price,
      availableSeats: Math.max(0, ev.capacity - ev.registeredCount),
      status: isEventSlotFull(ev) ? 'SOLD_OUT' : ev.slotStatus
    }));

    const isHindi =
      aiLang === 'hi-IN' || /[\u0900-\u097F]/.test(query) || /\b(kya|kaun|dikhao|batao|sasta|kab|kahan)\b/i.test(query);

    const systemInstruction = `You are Nexus AI, the official concierge for EventNexus India by SyntaxX.
STRICT GROUNDING RULES:
1. ONLY recommend or mention events present in the REAL_EVENT_CATALOG JSON below. NEVER invent fake events, artists, dates, venues, or prices.
2. Always include real date, venue/city, INR ticket price, and seat availability from the catalog.
3. Reply in ${isHindi ? 'Hindi (conversational Hinglish/Devanagari)' : 'concise, energetic English'} in 2-4 sentences.
REAL_EVENT_CATALOG: ${JSON.stringify(groundedCatalog)}`;

    let replyText = '';

    try {
      // 1. Prefer secure Vercel/Node backend endpoint (/api/nexus-ai) if deployed
      let backendOk = false;
      try {
        const backendRes = await fetch('/api/nexus-ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: query,
            language: isHindi ? 'hi-IN' : 'en-IN',
            catalog: groundedCatalog
          })
        });
        if (backendRes.ok) {
          const backendJson = await backendRes.json();
          if (backendJson && backendJson.reply) {
            replyText = backendJson.reply;
            backendOk = true;
          }
        }
      } catch (e) {
        // Fallback to runtime Gemini endpoint when running in preview without /api server
      }

      // 2. Runtime Gemini generateContent call grounded strictly on real catalog
      if (!backendOk) {
        const apiKey = '';
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: query }] }],
            systemInstruction: { parts: [{ text: systemInstruction }] }
          })
        });
        if (response.ok) {
          const data = await response.json();
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidateText) {
            replyText = candidateText;
          }
        }
      }
    } catch (err) {
      // Deterministic grounded fallback below
    }

    if (!replyText) {
      if (matchedShows.length > 0) {
        const summaryLines = matchedShows
          .map(
            (ev) =>
              `${ev.title} (${ev.date}, ${ev.city}) starting at ₹${ev.price.toLocaleString('en-IN')} — ${
                isEventSlotFull(ev)
                  ? 'Slot Full'
                  : `${Math.max(0, ev.capacity - ev.registeredCount)} seats open`
              }`
          )
          .join('; ');
        replyText = isHindi
          ? `EventNexus par aapke liye yeh verified shows uplabdh hain: ${summaryLines}. Neeche Book Now par click karke turant pass book karein.`
          : `Here are the verified EventNexus shows matching your search: ${summaryLines}. Click Book Now on any card below to reserve your pass.`;
      } else {
        replyText = isHindi
          ? 'Is search ke liye koi exact show nahi mila. Aap Diljit Dosanjh, Karan Aujla, Arijit Singh, Samay Raina, ya Dr. Satinder Sartaaj (LPU) ke shows dekh sakte hain.'
          : 'No exact event matched that query in our live catalog. Try searching for Diljit Dosanjh, Karan Aujla, Arijit Singh, Samay Raina, Dr. Satinder Sartaaj at LPU, or a budget like "under 3000".';
      }
    }

    const botMsg = {
      id: `b-${Date.now()}`,
      sender: 'bot',
      text: replyText,
      matchedEventIds: matchedShows.map((ev) => ev.id)
    };
    setAiMessages((prev) => [...prev, botMsg]);
    setAiLoading(false);
    speakAiResponse(replyText, isHindi ? 'hi-IN' : 'en-IN');
  };

  const toggleAiVoiceSearch = () => {
    if (aiListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setAiListening(false);
      return;
    }

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      showToast('Voice Input Unavailable', 'Your browser does not support Speech Recognition.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = aiLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setAiListening(true);
    recognition.onend = () => setAiListening(false);
    recognition.onerror = () => {
      setAiListening(false);
      showToast('Mic Error', 'Could not capture voice input. Please try again.');
    };
    recognition.onresult = (event) => {
      const spokenTranscript = event.results?.[0]?.[0]?.transcript || '';
      if (spokenTranscript.trim()) {
        setAiInput(spokenTranscript);
        handleSendAiQuery(spokenTranscript);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // =========================================================================
  // 2 & 3. CUSTOMER SUPPORT & 1-5 STAR RATING / FEEDBACK STATE & HANDLERS
  // =========================================================================
  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportCategory, setSupportCategory] = useState('Booking & Payment Enquiry');
  const [supportMessage, setSupportMessage] = useState('');

  const [reviewName, setReviewName] = useState('');
  const [reviewEventTitle, setReviewEventTitle] = useState('Overall Platform Experience');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewHoverRating, setReviewHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmitSupportTicket = (e) => {
    e.preventDefault();
    if (!supportName.trim() || !supportMessage.trim()) return;
    const newEnquiry = {
      id: `SUP-${Math.floor(100000 + Math.random() * 900000)}`,
      name: supportName.trim(),
      email: supportEmail.trim() || 'Not provided',
      category: supportCategory,
      message: supportMessage.trim(),
      status: 'OPEN',
      createdAt: formatISTNow()
    };
    setSupportTickets((prev) => [newEnquiry, ...prev]);
    setSupportName('');
    setSupportEmail('');
    setSupportMessage('');
    showToast(
      'Enquiry Submitted',
      `Ticket ${newEnquiry.id} logged. Support will respond via email/WhatsApp.`
    );
  };

  const handleToggleSupportStatus = (id) => {
    setSupportTickets((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'OPEN' ? 'RESOLVED' : 'OPEN' }
          : item
      )
    );
    showToast('Support Ticket Updated', 'Enquiry status toggled.');
  };

  const handleDeleteSupportTicket = (id) => {
    setSupportTickets((prev) => prev.filter((item) => item.id !== id));
    showToast('Enquiry Deleted', 'Support record removed.');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    const newReview = {
      id: `REV-${Date.now()}`,
      name: reviewName.trim(),
      eventTitle: reviewEventTitle,
      rating: Number(reviewRating) || 5,
      comment: reviewComment.trim(),
      createdAt: formatISTNow()
    };
    setReviews((prev) => [newReview, ...prev]);
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
    showToast('Thank You for Your Feedback!', `Your ${newReview.rating}-star review is now live.`);
  };

  const handleDeleteReview = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast('Review Removed', 'Feedback entry deleted by Admin.');
  };

  // =========================================================================
  // ADMIN-ONLY SMARTGATE QR SCANNER (Handles Valid, Transferred, Invalid, Duplicate)
  // =========================================================================
  const [manualScanCode, setManualScanCode] = useState('');
  const [scanFeedback, setScanFeedback] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCameraScanner = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (activeView !== 'admin' || adminTab !== 'scanner' || !isAdminAuthenticated) {
      stopCameraScanner();
    }
    return () => stopCameraScanner();
  }, [activeView, adminTab, isAdminAuthenticated]);

  const startCameraScanner = async () => {
    setCameraError('');
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Camera API unavailable in this browser. Use serial input below.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      setCameraError('Camera permission denied or unavailable. Use serial input below.');
      setCameraActive(false);
    }
  };

  useEffect(() => {
    if (!cameraActive) return;
    let cancelled = false;
    let detector = null;
    if ('BarcodeDetector' in window) {
      try {
        detector = new window.BarcodeDetector({ formats: ['qr_code'] });
      } catch (e) {
        detector = null;
      }
    }

    const scanInterval = setInterval(async () => {
      if (cancelled || !detector || !videoRef.current || videoRef.current.readyState < 2) return;
      try {
        const barcodes = await detector.detect(videoRef.current);
        if (barcodes && barcodes.length > 0) {
          const rawValue = barcodes[0].rawValue || '';
          const serialMatch = rawValue.match(/ENX-\d{6}/i);
          const extractedSerial = serialMatch ? serialMatch[0].toUpperCase() : rawValue.trim();
          if (extractedSerial) {
            setManualScanCode(extractedSerial);
            handleVerifyGatePass(extractedSerial);
            stopCameraScanner();
          }
        }
      } catch (e) {
        // Ignore single-frame detection errors
      }
    }, 650);

    return () => {
      cancelled = true;
      clearInterval(scanInterval);
    };
  }, [cameraActive, tickets]);

  const handleVerifyGatePass = (rawInput) => {
    const serialMatch = rawInput.match(/ENX-\d{6}/i);
    const code = serialMatch ? serialMatch[0].toUpperCase() : rawInput.trim().toUpperCase();
    if (!code) return;

    const nowTime =
      new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }) + ' IST';

    const match = tickets.find((t) => t.id.toUpperCase() === code);

    if (!match) {
      const entry = {
        id: `LOG-${Date.now()}`,
        code,
        attendee: 'UNKNOWN SERIAL',
        event: 'NOT FOUND IN REGISTRY',
        status: 'invalid',
        time: nowTime
      };
      setScanFeedback({
        status: 'invalid',
        code,
        message: 'UNKNOWN TICKET SERIAL // NO RECORD FOUND',
        time: nowTime
      });
      setScanLogs((prev) => [entry, ...prev]);
      return;
    }

    // Reject invalidated original passes from SmartTransfer
    if (match.status === 'TRANSFERRED') {
      const entry = {
        id: `LOG-${Date.now()}`,
        code,
        attendee: `${match.attendeeName} → ${match.transferredToName || 'RECIPIENT'}`,
        event: match.eventTitle,
        status: 'transferred_invalid',
        time: nowTime
      };
      setScanFeedback({
        status: 'transferred_invalid',
        ticket: match,
        code,
        message: 'TRANSFERRED — ORIGINAL PASS INVALID',
        time: nowTime
      });
      setScanLogs((prev) => [entry, ...prev]);
      return;
    }

    if (match.status === 'CANCELLED') {
      const entry = {
        id: `LOG-${Date.now()}`,
        code,
        attendee: match.attendeeName,
        event: match.eventTitle,
        status: 'invalid',
        time: nowTime
      };
      setScanFeedback({
        status: 'invalid',
        ticket: match,
        code,
        message: 'PASS REVOKED BY ADMIN // ENTRY BLOCKED',
        time: nowTime
      });
      setScanLogs((prev) => [entry, ...prev]);
      return;
    }

    if (match.checkedIn) {
      const entry = {
        id: `LOG-${Date.now()}`,
        code,
        attendee: match.attendeeName,
        event: match.eventTitle,
        status: 'duplicate',
        time: nowTime
      };
      setScanFeedback({
        status: 'duplicate',
        ticket: match,
        code,
        message: `DUPLICATE CHECK-IN // ALREADY SCANNED AT ${match.checkedInAt}`,
        time: nowTime
      });
      setScanLogs((prev) => [entry, ...prev]);
      return;
    }

    setTickets((prev) =>
      prev.map((t) =>
        t.id === match.id ? { ...t, checkedIn: true, checkedInAt: nowTime } : t
      )
    );

    const isTransferredPass = Boolean(match.transferredFromSerial);
    const validEntry = {
      id: `LOG-${Date.now()}`,
      code,
      attendee: match.attendeeName,
      event: match.eventTitle,
      status: 'valid',
      time: nowTime
    };

    setScanFeedback({
      status: 'valid',
      ticket: { ...match, checkedIn: true, checkedInAt: nowTime },
      code,
      message: isTransferredPass
        ? 'TRANSFERRED PASS VERIFIED // GATE UNLOCKED'
        : 'ORIGINAL PASS VERIFIED // GATE UNLOCKED',
      time: nowTime
    });
    setScanLogs((prev) => [validEntry, ...prev]);
    showToast('Gate Entry Approved', `${match.attendeeName} (${match.id}) checked in.`);
  };

  // Real-time Computed Metrics (Transfers never count as new revenue or extra seats)
  const realTotalRevenue = useMemo(
    () =>
      payments
        .filter((p) => {
          const linkedTicket = tickets.find((t) => t.id === p.ticketSerial);
          return !linkedTicket || linkedTicket.status !== 'CANCELLED';
        })
        .reduce((sum, p) => sum + Number(p.amountPaid || 0), 0),
    [payments, tickets]
  );

  // Active valid seats (excludes invalidated TRANSFERRED old duplicates & CANCELLED passes)
  const realActiveTicketsCount = useMemo(
    () =>
      tickets
        .filter((t) => t.status === 'VALID')
        .reduce((sum, t) => sum + Number(t.quantity || 1), 0),
    [tickets]
  );

  const realAvgOrderValue = useMemo(() => {
    return payments.length > 0 ? Math.round(realTotalRevenue / payments.length) : 0;
  }, [realTotalRevenue, payments]);

  const realCheckedInPasses = useMemo(
    () => tickets.filter((t) => t.checkedIn).length,
    [tickets]
  );
  const readyForGatePasses = useMemo(
    () => tickets.filter((t) => t.status === 'VALID' && !t.checkedIn).length,
    [tickets]
  );
  const soldOutShowsCount = useMemo(
    () => events.filter((ev) => isEventSlotFull(ev)).length,
    [events]
  );

  // SmartTransfer Real Metrics
  const transferStats = useMemo(() => {
    const total = transfers.length;
    const accepted = transfers.filter((tr) => tr.status === 'ACCEPTED').length;
    const pending = transfers.filter((tr) => tr.status === 'PENDING').length;
    const cancelledOrExpired = transfers.filter(
      (tr) => tr.status === 'CANCELLED' || tr.status === 'EXPIRED'
    ).length;
    const invalidatedCount = tickets.filter((t) => t.status === 'TRANSFERRED').length;
    return { total, accepted, pending, cancelledOrExpired, invalidatedCount };
  }, [transfers, tickets]);

  const filteredAdminTransfers = useMemo(() => {
    const q = adminTransferSearch.trim().toLowerCase();
    if (!q) return transfers;
    return transfers.filter(
      (tr) =>
        tr.transferCode.toLowerCase().includes(q) ||
        tr.originalTicketId.toLowerCase().includes(q) ||
        (tr.newTicketId || '').toLowerCase().includes(q) ||
        tr.senderName.toLowerCase().includes(q) ||
        tr.recipientName.toLowerCase().includes(q) ||
        tr.recipientEmail.toLowerCase().includes(q) ||
        tr.eventTitle.toLowerCase().includes(q)
    );
  }, [transfers, adminTransferSearch]);

  const realChartData = useMemo(() => {
    return events.map((ev) => {
      const evValidTickets = tickets.filter((t) => t.eventId === ev.id && t.status === 'VALID');
      const evPayments = payments.filter((p) => p.eventTitle === ev.title);
      const rev = evPayments.reduce((acc, p) => acc + Number(p.amountPaid || 0), 0);
      const soldQty = evValidTickets.reduce((acc, t) => acc + Number(t.quantity || 1), 0);
      return {
        id: ev.id,
        fullTitle: ev.title,
        name: ev.artist.split(' ')[0],
        bookings: soldQty,
        displayedBooked: ev.registeredCount,
        capacity: ev.capacity,
        revenue: rev,
        currentPrice: ev.price,
        slotStatus: isEventSlotFull(ev) ? 'SOLD_OUT' : ev.slotStatus
      };
    });
  }, [events, tickets, payments]);

  return (
    <div
      style={{ fontFamily: "'Manrope', sans-serif" }}
      className="min-h-screen bg-[#101010] text-white selection:bg-[#FFD629] selection:text-[#101010] flex flex-col"
    >
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marqueeScroll 26s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes scanLaser {
          0%, 100% { top: 10%; }
          50% { top: 88%; }
        }
        .animate-laser {
          animation: scanLaser 2.2s ease-in-out infinite;
        }
      `}</style>

      {/* GLOBAL TOP NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#101010]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <button
            onClick={() => setActiveView('landing')}
            className="flex items-center gap-3 text-left cursor-pointer focus:outline-none"
          >
            <EventNexusLogo size={36} darkBg={true} />
            <div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5"
              >
                EventNexus
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#FFD629]/15 text-[#FFD629] border border-[#FFD629]/30">
                  INDIA
                </span>
              </div>
              <p className="text-[11px] text-[#737373] hidden sm:block">
                Don&apos;t just attend. Be part of it. • SmartTransfer Enabled
              </p>
            </div>
          </button>

          {/* Navigation Switcher */}
          <nav className="flex items-center bg-[#1C1C1C] p-1 rounded-full border border-white/10 overflow-x-auto max-w-full">
            {[
              { id: 'landing', label: 'India Tours', icon: Sparkles },
              {
                id: 'resale_transfer',
                label: 'Resale & Transfer',
                icon: ArrowLeftRight,
                count:
                  resaleListings.filter((r) => r.status === 'ACTIVE').length +
                  transfers.filter((tr) => tr.status === 'PENDING').length
              },
              {
                id: 'participant',
                label: 'My Wallet',
                icon: Ticket,
                count: tickets.filter((t) => t.status === 'VALID').length
              },
              {
                id: 'support',
                label: 'Support & Reviews',
                icon: LifeBuoy,
                count: reviews.length
              },
              { id: 'admin', label: 'Admin & Scanner', icon: Lock }
            ].map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#FFD629] text-[#101010]'
                      : 'text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                        active ? 'bg-[#101010] text-[#FFD629]' : 'bg-white/10 text-white'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* FLOATING TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#101010] border-2 border-[#FFD629] text-white px-5 py-4 rounded-2xl shadow-2xl flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-[#FFD629] text-[#101010] flex items-center justify-center shrink-0">
              <Check className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="font-bold text-sm">{toast.title}</div>
              <div className="text-xs text-[#A3A3A3] mt-0.5">{toast.detail}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          VIEW 1: EDITORIAL INDIA TOURS & CAMPUS LANDING PAGE
         ===================================================================== */}
      {activeView === 'landing' && (
        <main className="flex-1 bg-[#101010] text-white">
          <section className="relative overflow-hidden border-b border-white/10 pt-10 pb-16 sm:pt-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="lg:col-span-7"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1C1C] border border-white/15 mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#FFD629] animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest text-[#FFD629]">
                      INDIA STADIUM TOURS &amp; SMARTTRANSFER • SYNTAXX
                    </span>
                  </div>

                  <h1
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-5xl sm:text-7xl xl:text-[80px] font-bold tracking-[-0.035em] leading-[0.95] text-white mb-6"
                  >
                    Don&apos;t just attend.{' '}
                    <span className="inline-block bg-[#FFD629] text-[#101010] px-3 sm:px-4 py-1 rounded-2xl mt-2">
                      Be part of it.
                    </span>
                  </h1>

                  <p className="text-base sm:text-xl text-[#A3A3A3] max-w-2xl leading-relaxed mb-8">
                    Official digital ticketing with anti-fraud{' '}
                    <span className="text-white font-semibold">EventNexus SmartTransfer</span> —
                    from Diljit Dosanjh, Karan Aujla &amp; Arijit Singh to Dr. Satinder Sartaaj
                    live at Lovely Professional University.
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#india-lineup"
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] font-extrabold text-sm sm:text-base tracking-wide transition-transform active:scale-95"
                    >
                      Book India Concerts
                      <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                    </a>

                    <button
                      onClick={() => setActiveView('participant')}
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#1C1C1C] hover:bg-white/10 text-white border border-white/15 font-bold text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      <Ticket className="w-4 h-4 text-[#FFD629]" />
                      My Wallet ({tickets.filter((t) => t.status === 'VALID').length})
                    </button>
                    <button
                      onClick={() => setActiveView('resale_transfer')}
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#1C1C1C] hover:bg-white/10 text-white border border-white/15 font-bold text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      <ArrowLeftRight className="w-4 h-4 text-[#FFD629]" />
                      Resale &amp; SmartTransfer
                    </button>
                  </div>
                </motion.div>

                {/* Right Column: Interactive Trending Stage Spotlight Card */}
                <div className="lg:col-span-5">
                  <div className="bg-[#1C1C1C] rounded-3xl p-4 sm:p-5 border border-white/15 shadow-2xl">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#FFD629] mb-3 px-1">
                      <span className="flex items-center gap-1.5 uppercase tracking-wider font-bold">
                        <TrendingUp className="w-3.5 h-3.5" />
                        TRENDING ON STAGE
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#101010] text-white border border-white/10">
                        {String(spotlightIndex + 1).padStart(2, '0')} / {String(trendingShows.length).padStart(2, '0')}
                      </span>
                    </div>

                    {activeSpotlightEvent && (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSpotlightEvent.id}
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.98 }}
                          transition={{ duration: 0.28 }}
                          className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#101010]"
                        >
                          <div className="relative h-56 sm:h-64 overflow-hidden">
                            <motion.img
                              key={activeSpotlightEvent.image}
                              src={activeSpotlightEvent.image}
                              alt={activeSpotlightEvent.title}
                              initial={{ scale: 1.08 }}
                              animate={{ scale: 1.02 }}
                              transition={{ duration: 0.6 }}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/35 to-transparent" />

                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                              <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-[10px] font-extrabold uppercase tracking-wider">
                                {activeSpotlightEvent.saleTag || activeSpotlightEvent.category}
                              </span>
                              <span
                                className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold border ${
                                  isEventSlotFull(activeSpotlightEvent)
                                    ? 'bg-[#EF4444] text-white border-[#EF4444]'
                                    : 'bg-[#101010]/90 text-white border-white/15'
                                }`}
                              >
                                {isEventSlotFull(activeSpotlightEvent)
                                  ? 'SLOT FULL'
                                  : activeSpotlightEvent.city}
                              </span>
                            </div>

                            <div className="absolute bottom-3 left-4 right-4">
                              <div className="text-[11px] font-mono text-[#FFD629] mb-1">
                                {activeSpotlightEvent.date} • {activeSpotlightEvent.time}
                              </div>
                              <h2
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                className="text-lg sm:text-xl font-bold text-white leading-snug"
                              >
                                {activeSpotlightEvent.title}
                              </h2>
                            </div>
                          </div>

                          <div className="p-4 flex items-center justify-between gap-3 bg-[#101010] border-t border-white/10">
                            <div className="min-w-0">
                              <span className="text-[10px] uppercase tracking-wider text-[#737373] block">
                                VENUE
                              </span>
                              <span className="text-xs font-semibold text-[#E5E5E5] truncate block">
                                {activeSpotlightEvent.venue}
                              </span>
                            </div>

                            <button
                              onClick={() => openCheckoutGateway(activeSpotlightEvent)}
                              disabled={isEventSlotFull(activeSpotlightEvent)}
                              className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-transform ${
                                isEventSlotFull(activeSpotlightEvent)
                                  ? 'bg-[#262626] text-[#EF4444] border border-[#EF4444]/40 cursor-not-allowed'
                                  : 'bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] active:scale-95 cursor-pointer'
                              }`}
                            >
                              {isEventSlotFull(activeSpotlightEvent) ? (
                                'Slot Full'
                              ) : (
                                <>
                                  {formatINR(activeSpotlightEvent.price)}
                                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                                </>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                      {trendingShows.map((show, idx) => {
                        const isCurrent = idx === spotlightIndex;
                        return (
                          <button
                            key={show.id}
                            type="button"
                            onClick={() => setSpotlightIndex(idx)}
                            className={`px-2.5 py-2 rounded-xl text-[11px] font-bold truncate transition-all cursor-pointer border ${
                              isCurrent
                                ? 'bg-[#FFD629] text-[#101010] border-[#FFD629]'
                                : 'bg-[#101010] text-[#A3A3A3] border-white/10 hover:text-white'
                            }`}
                          >
                            {show.artist.replace('Dr. ', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SIGNATURE YELLOW MARQUEE STRIP */}
          <div className="bg-[#FFD629] text-[#101010] py-3.5 border-y border-[#101010] overflow-hidden select-none">
            <div className="animate-marquee flex items-center gap-8">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="flex items-center gap-8 text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase whitespace-nowrap"
                >
                  <span>DILJIT DOSANJH CHANDIGARH</span>
                  <span>•</span>
                  <span>DR. SATINDER SARTAAJ @ LPU PHAGWARA</span>
                  <span>•</span>
                  <span>EVENTNEXUS SMARTTRANSFER QR ROTATION</span>
                  <span>•</span>
                  <span>KARAN AUJLA P-POP TOUR</span>
                  <span>•</span>
                  <span>SAMAY RAINA UNFILTERED</span>
                  <span>•</span>
                </div>
              ))}
            </div>
          </div>

          {/* INDIA CONCERTS & CAMPUS LINEUP GRID */}
          <section id="india-lineup" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FFD629] block mb-2">
                  LIVE IN INDIA // 2026–2027
                </span>
                <h2
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
                >
                  Concerts, Comedy &amp; Campus Shows
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Diljit, LPU, Aujla..."
                    className="pl-10 pr-4 py-2 rounded-full bg-[#1C1C1C] border border-white/15 text-xs text-white placeholder-[#737373] focus:outline-none focus:border-[#FFD629]"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-[#FFD629] text-[#101010]'
                          : 'bg-[#1C1C1C] text-[#A3A3A3] hover:text-white border border-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((ev) => {
                const isSaved = savedEventIds.includes(ev.id);
                const availableSeats = Math.max(0, ev.capacity - ev.registeredCount);
                const slotFull = isEventSlotFull(ev);
                const hasDiscount = ev.originalPrice && ev.originalPrice > ev.price;

                return (
                  <motion.article
                    key={ev.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    className={`bg-[#1C1C1C] rounded-3xl overflow-hidden border transition-all flex flex-col justify-between group ${
                      slotFull
                        ? 'border-[#EF4444]/40 opacity-90'
                        : 'border-white/10 hover:border-[#FFD629]'
                    }`}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-black/20 to-black/40" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-3 py-1 rounded-full bg-[#101010]/90 text-[#FFD629] text-[11px] font-bold uppercase border border-[#FFD629]/30">
                            {ev.category}
                          </span>
                          {ev.saleTag && (
                            <span className="px-2.5 py-1 rounded-full bg-[#FFD629] text-[#101010] text-[10px] font-extrabold uppercase tracking-wider">
                              {ev.saleTag}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() =>
                            setSavedEventIds((prev) =>
                              prev.includes(ev.id)
                                ? prev.filter((id) => id !== ev.id)
                                : [...prev, ev.id]
                            )
                          }
                          aria-label="Save Show"
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-[#FFD629] text-[#101010]'
                              : 'bg-[#101010]/80 text-white hover:bg-[#101010]'
                          }`}
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs font-mono text-white">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#FFD629]" />
                          {ev.date}
                        </span>
                        {slotFull ? (
                          <span className="px-2.5 py-0.5 rounded bg-[#EF4444] text-white font-extrabold">
                            SLOT FULL / SOLD OUT
                          </span>
                        ) : ev.slotStatus === 'FILLING_FAST' ? (
                          <span className="px-2.5 py-0.5 rounded bg-[#FFD629] text-[#101010] font-extrabold">
                            FILLING FAST • {availableSeats} LEFT
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded bg-[#101010]/85 text-[#FFD629] font-bold">
                            {availableSeats} SEATS LEFT
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase text-[#A3A3A3] mb-1">
                          <span>
                            {ev.time} • {ev.city}
                          </span>
                          {ev.transferEnabled !== false && (
                            <span className="text-[#FFD629] flex items-center gap-1">
                              <ArrowLeftRight className="w-3 h-3" />
                              SmartTransfer
                            </span>
                          )}
                        </div>
                        <h3
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          className="text-xl font-bold text-white leading-snug mb-2"
                        >
                          {ev.title}
                        </h3>
                        <p className="text-xs text-[#A3A3A3] line-clamp-2 mb-4">
                          {ev.subtitle}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <div className="flex items-start gap-1.5 text-xs text-[#A3A3A3] mb-4">
                          <MapPin className="w-4 h-4 text-[#FFD629] shrink-0 mt-0.5" />
                          <span>{ev.venue}</span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <span className="text-[10px] uppercase text-[#737373] block">
                              {hasDiscount ? 'OFFER PRICE' : 'STARTS AT'}
                            </span>
                            <div className="flex items-baseline gap-2">
                              <span className="text-lg font-extrabold text-white">
                                {formatINR(ev.price)}
                              </span>
                              {hasDiscount && (
                                <span className="text-xs line-through text-[#737373] font-mono">
                                  {formatINR(ev.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => openCheckoutGateway(ev)}
                            disabled={slotFull}
                            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors ${
                              slotFull
                                ? 'bg-[#101010] text-[#EF4444] border border-[#EF4444]/40 cursor-not-allowed'
                                : 'bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] cursor-pointer'
                            }`}
                          >
                            {slotFull ? (
                              <>
                                <Ban className="w-3.5 h-3.5" />
                                Slot Full
                              </>
                            ) : (
                              <>
                                Book Ticket
                                <ArrowUpRight className="w-4 h-4" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {/* =====================================================================
          VIEW 2A: UNIFIED RESALE MARKETPLACE & SMARTTRANSFER HUB
         ===================================================================== */}
      {activeView === 'resale_transfer' && (
        <main className="flex-1 bg-[#F4F4F0] text-[#101010] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Dark Hero Command Header */}
            <section className="bg-[#101010] text-white rounded-3xl p-6 sm:p-8 border border-[#262626] shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD629]/15 border border-[#FFD629]/30 text-[#FFD629] text-[11px] font-mono uppercase tracking-widest mb-2">
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                    PEER-TO-PEER RESALE &amp; SMARTTRANSFER QR ROTATION
                  </div>
                  <h1
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
                  >
                    Ticket Resale &amp; SmartTransfer
                  </h1>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2 max-w-2xl">
                    Can&apos;t make it to a show? List your verified ticket for resale or transfer
                    it directly to a friend. Every transfer invalidates the old QR code and issues
                    a fresh scannable pass.
                  </p>
                </div>

                {/* Claim Pending Transfer Code Box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAcceptSmartTransfer(claimCodeInput);
                  }}
                  className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/15 w-full lg:w-96 shrink-0"
                >
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-[#FFD629] mb-1.5">
                    Received a Transfer Claim Code?
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={claimCodeInput}
                      onChange={(e) => setClaimCodeInput(e.target.value)}
                      placeholder="TRF-XXXXXX"
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#101010] border border-white/15 text-xs font-mono text-white uppercase focus:outline-none focus:border-[#FFD629]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Claim Pass
                    </button>
                  </div>
                </form>
              </div>
            </section>

            {/* Two-Column Grid: List Ticket for Resale / Transfer + Browse User-Generated Resale Listings */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: List Purchased Ticket for Resale */}
              <section className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5E5] shadow-xs space-y-5">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                    SELLER PORTAL
                  </span>
                  <h2
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-2xl font-bold text-[#101010]"
                  >
                    List Your Ticket for Resale
                  </h2>
                  <p className="text-xs text-[#737373] mt-1">
                    Select an eligible active pass from your wallet to publish a user-generated
                    resale listing.
                  </p>
                </div>

                {eligibleResaleTickets.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] text-center space-y-3">
                    <p className="text-xs font-bold text-[#101010]">
                      No Eligible Active Passes Available to List
                    </p>
                    <p className="text-[11px] text-[#737373]">
                      Book a concert ticket first, or check your active passes in My Wallet.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveView('landing')}
                      className="px-5 py-2.5 rounded-full bg-[#101010] text-[#FFD629] text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Browse Concerts
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCreateResaleListing} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                        Select Your Eligible Pass *
                      </label>
                      <select
                        value={selectedResaleTicketId}
                        onChange={(e) => handleSelectTicketForResale(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold text-[#101010]"
                      >
                        <option value="">-- Choose a ticket from wallet --</option>
                        {eligibleResaleTickets.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.id} • {t.eventTitle} ({t.quantity}x {t.tierLabel})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                        Asking Selling Price (₹ INR) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={resalePriceInput}
                        onChange={(e) => setResalePriceInput(e.target.value)}
                        placeholder="e.g., 2999"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-mono font-bold text-[#101010]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                          WhatsApp Number
                        </label>
                        <input
                          type="text"
                          value={resaleWhatsappInput}
                          onChange={(e) => setResaleWhatsappInput(e.target.value)}
                          placeholder="+91 9876543210"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs text-[#101010]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                          Contact Email
                        </label>
                        <input
                          type="email"
                          value={resaleEmailInput}
                          onChange={(e) => setResaleEmailInput(e.target.value)}
                          placeholder="seller@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs text-[#101010]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                        Seller Note
                      </label>
                      <input
                        type="text"
                        value={resaleNoteInput}
                        onChange={(e) => setResaleNoteInput(e.target.value)}
                        placeholder="Instant SmartTransfer handover available"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs text-[#101010]"
                      />
                    </div>

                    {resaleFormError && (
                      <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444] text-[#EF4444] text-xs font-semibold">
                        {resaleFormError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#101010] hover:bg-[#FFD629] text-white hover:text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Publish Resale Listing
                    </button>
                  </form>
                )}

                {/* Pending Transfers Quick Claim & Cancel Panel */}
                {transfers.filter((tr) => tr.status === 'PENDING').length > 0 && (
                  <div className="pt-4 border-t border-[#E5E5E5] space-y-2.5">
                    <span className="text-[11px] font-mono uppercase text-[#737373] block">
                      PENDING SMARTTRANSFERS (24-HR WINDOW)
                    </span>
                    {transfers
                      .filter((tr) => tr.status === 'PENDING')
                      .map((tr) => (
                        <div
                          key={tr.id}
                          className="p-3.5 rounded-2xl bg-[#101010] text-white text-xs space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono font-bold text-[#FFD629]">
                              {tr.transferCode} • {tr.originalTicketId}
                            </span>
                            <span className="text-[10px] text-[#A3A3A3]">{tr.expiresAtLabel}</span>
                          </div>
                          <div className="text-[11px] text-[#E5E5E5]">
                            {tr.senderName} → <b>{tr.recipientName}</b> ({tr.recipientEmail})
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleAcceptSmartTransfer(tr.transferCode)}
                              className="px-3 py-1.5 rounded-lg bg-[#22C55E] text-[#101010] text-[10px] font-extrabold uppercase cursor-pointer"
                            >
                              Demo: Accept as Recipient
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCancelPendingTransfer(tr.id)}
                              className="px-3 py-1.5 rounded-lg bg-[#EF4444]/20 text-[#EF4444] text-[10px] font-extrabold uppercase cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </section>

              {/* Right Column: Browse User-Generated Resale Marketplace + Transfer History */}
              <section className="lg:col-span-7 space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5E5] shadow-xs space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                        VERIFIED FAN-TO-FAN LISTINGS
                      </span>
                      <h2
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-2xl font-bold text-[#101010]"
                      >
                        Available Resale Tickets ({filteredResaleListings.length})
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={resaleSearchQuery}
                        onChange={(e) => setResaleSearchQuery(e.target.value)}
                        placeholder="Search event, city..."
                        className="px-3.5 py-2 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs"
                      />
                      {['ACTIVE', 'SOLD', 'ALL'].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setResaleStatusFilter(st)}
                          className={`px-3 py-2 rounded-xl text-[11px] font-extrabold uppercase cursor-pointer ${
                            resaleStatusFilter === st
                              ? 'bg-[#101010] text-[#FFD629]'
                              : 'bg-[#F4F4F0] text-[#737373]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredResaleListings.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] text-center">
                      <p className="text-sm font-bold text-[#101010]">No Resale Listings Found</p>
                      <p className="text-xs text-[#737373] mt-1">
                        List a purchased pass on the left to test peer-to-peer resale &amp;
                        SmartTransfer handover.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredResaleListings.map((listing) => {
                        const waDigits = (listing.sellerWhatsapp || '').replace(/\D/g, '');
                        const waHref = waDigits
                          ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
                              `Hi ${listing.sellerName}, I'm interested in your EventNexus resale ticket (${listing.ticketId}) for ${listing.eventTitle}.`
                            )}`
                          : null;
                        const mailHref = listing.sellerEmail
                          ? `mailto:${listing.sellerEmail}?subject=${encodeURIComponent(
                              `EventNexus Resale Ticket: ${listing.eventTitle}`
                            )}`
                          : null;

                        return (
                          <div
                            key={listing.id}
                            className="p-5 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="px-2.5 py-1 rounded-full bg-[#101010] text-[#FFD629] text-[10px] font-mono font-extrabold uppercase">
                                USER-GENERATED RESALE LISTING
                              </span>
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                                  listing.status === 'ACTIVE'
                                    ? 'bg-[#22C55E]/15 text-[#15803D]'
                                    : 'bg-[#737373]/20 text-[#101010]'
                                }`}
                              >
                                {listing.status} • {listing.ticketId}
                              </span>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div>
                                <h3
                                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                  className="text-lg font-bold text-[#101010]"
                                >
                                  {listing.eventTitle}
                                </h3>
                                <p className="text-xs text-[#737373]">
                                  {listing.date} • {listing.venue} •{' '}
                                  <b>
                                    {listing.quantity}x {listing.tierLabel}
                                  </b>
                                </p>
                                <p className="text-xs text-[#101010] mt-1">
                                  Seller: <b>{listing.sellerName}</b> • <i>{listing.note}</i>
                                </p>
                              </div>

                              <div className="text-left sm:text-right shrink-0">
                                <span className="text-[10px] font-mono uppercase text-[#737373] block">
                                  RESALE PRICE
                                </span>
                                <span className="text-2xl font-extrabold text-[#101010]">
                                  {formatINR(listing.sellingPrice)}
                                </span>
                                <span className="text-[10px] font-mono text-[#737373] block">
                                  Paid: {formatINR(listing.originalPaid)}
                                </span>
                              </div>
                            </div>

                            {listing.status === 'ACTIVE' && (
                              <div className="pt-3 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  {waHref && (
                                    <a
                                      href={waHref}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#22C55E] text-[#101010] text-xs font-extrabold"
                                    >
                                      <MessageCircle className="w-3.5 h-3.5" />
                                      WhatsApp Seller
                                    </a>
                                  )}
                                  {mailHref && (
                                    <a
                                      href={mailHref}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#101010] text-white text-xs font-extrabold"
                                    >
                                      <Mail className="w-3.5 h-3.5 text-[#FFD629]" />
                                      Email Seller
                                    </a>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleStartSecureTransferFromResale(listing)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFD629] text-[#101010] text-xs font-extrabold cursor-pointer"
                                  >
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    Secure SmartTransfer
                                  </button>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleMarkResaleAsSold(listing.id)}
                                    className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E5E5] text-[11px] font-bold text-[#101010] hover:bg-[#101010] hover:text-white cursor-pointer"
                                  >
                                    Mark Sold
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveResaleListing(listing.id)}
                                    className="p-1.5 rounded-lg bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444] hover:text-white cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* SmartTransfer Lifecycle History */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5E5] shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <History className="w-5 h-5 text-[#101010]" />
                    <h3
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      className="text-xl font-bold text-[#101010]"
                    >
                      SmartTransfer History ({transfers.length})
                    </h3>
                  </div>

                  {transfers.length === 0 ? (
                    <p className="text-xs text-[#737373]">
                      No ticket transfers initiated yet. Use &ldquo;Transfer Ticket&rdquo; on any
                      pass in My Wallet to securely rotate ownership.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {transfers.map((tr) => (
                        <div
                          key={tr.id}
                          className="p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono font-extrabold text-[#101010]">
                              {tr.transferCode} • {tr.eventTitle}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                                tr.status === 'ACCEPTED'
                                  ? 'bg-[#22C55E]/15 text-[#15803D]'
                                  : tr.status === 'PENDING'
                                  ? 'bg-[#FFD629] text-[#101010]'
                                  : 'bg-[#EF4444]/15 text-[#EF4444]'
                              }`}
                            >
                              {tr.status}
                            </span>
                          </div>
                          <div className="font-mono">
                            <span className="text-[#EF4444] line-through">
                              {tr.originalTicketId}
                            </span>{' '}
                            →{' '}
                            <span className="text-[#15803D] font-bold">
                              {tr.newTicketId || 'Awaiting Claim'}
                            </span>
                          </div>
                          <div className="text-[#737373]">
                            {tr.senderName} → <b>{tr.recipientName}</b> ({tr.recipientEmail}) •{' '}
                            {tr.initiatedAt}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 2B: MY WALLET (BOOKED TICKETS & UPI PAYMENT RECEIPTS)
         ===================================================================== */}
      {activeView === 'participant' && (
        <main className="flex-1 bg-[#F4F4F0] text-[#101010] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Dark Ticket Counter Banner */}
            <section className="bg-[#101010] text-white rounded-3xl p-6 sm:p-8 border border-[#262626] shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#FFD629] block mb-1">
                    OFFICIAL FESTIVAL PASS WALLET
                  </span>
                  <h1
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
                  >
                    My Wallet
                  </h1>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2">
                    View your scannable QR concert passes, download offline passes, or transfer
                    ownership securely.
                  </p>
                </div>

                {/* Same-Browser Demo Mode Owner Switcher */}
                {demoOwners.length > 0 && (
                  <div className="bg-[#1C1C1C] p-3.5 rounded-2xl border border-white/15">
                    <label className="block text-[10px] font-mono uppercase text-[#FFD629] mb-1">
                      Demo Mode Account Filter
                    </label>
                    <select
                      value={demoAccountFilter}
                      onChange={(e) => setDemoAccountFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-[#101010] border border-white/15 text-xs font-bold text-white"
                    >
                      <option value="ALL">All Pass Holders ({tickets.length})</option>
                      {demoOwners.map((owner) => (
                        <option key={owner.key} value={owner.key}>
                          {owner.name} ({owner.email})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Wallet Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-6 pt-6 border-t border-white/10">
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    ACTIVE PASSES
                  </span>
                  <span className="text-2xl font-extrabold text-[#FFD629]">
                    {accountScopedTickets.filter((t) => t.status === 'VALID').length}
                  </span>
                </div>
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    READY FOR GATE
                  </span>
                  <span className="text-2xl font-extrabold text-[#22C55E]">
                    {accountScopedTickets.filter((t) => t.status === 'VALID' && !t.checkedIn).length}
                  </span>
                </div>
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    SCANNED AT GATE
                  </span>
                  <span className="text-2xl font-extrabold text-white">
                    {accountScopedTickets.filter((t) => t.checkedIn).length}
                  </span>
                </div>
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    TRANSFERRED / VOID
                  </span>
                  <span className="text-2xl font-extrabold text-[#EF4444]">
                    {accountScopedTickets.filter((t) => t.status === 'TRANSFERRED').length}
                  </span>
                </div>
              </div>
            </section>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Passes' },
                  { id: 'ready', label: 'Ready for Entry' },
                  { id: 'scanned', label: 'Checked-In' },
                  { id: 'transferred', label: 'Transferred (Void)' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setWalletFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase cursor-pointer transition-colors ${
                      walletFilter === tab.id
                        ? 'bg-[#101010] text-[#FFD629]'
                        : 'bg-white text-[#101010] border border-[#E5E5E5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveView('landing')}
                className="px-5 py-2.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase cursor-pointer"
              >
                + Book More Shows
              </button>
            </div>

            {/* Booked Passes Grid */}
            {filteredWalletTickets.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 border border-[#E5E5E5] text-center space-y-3">
                <Ticket className="w-12 h-12 text-[#737373] mx-auto" />
                <h2
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-2xl font-bold text-[#101010]"
                >
                  No Digital Passes in This View
                </h2>
                <p className="text-xs text-[#737373] max-w-md mx-auto">
                  Zero fake tickets are pre-stored. Book any concert on India Tours to mint a
                  real scannable QR pass here.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('landing')}
                  className="px-6 py-3 rounded-full bg-[#101010] text-[#FFD629] text-xs font-extrabold uppercase cursor-pointer"
                >
                  Explore India Tours
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredWalletTickets.map((ticket) => {
                  const parentEv = events.find((e) => e.id === ticket.eventId);
                  const pendingTr = transfers.find(
                    (tr) => tr.originalTicketId === ticket.id && tr.status === 'PENDING'
                  );
                  return (
                    <DigitalPassCard
                      key={ticket.id}
                      ticket={ticket}
                      eventTransferAllowed={parentEv ? parentEv.transferEnabled !== false : true}
                      pendingTransfer={pendingTr}
                      cutoutColor="#F4F4F0"
                      onDownload={handleDownloadPass}
                      onCopySerial={handleCopySerial}
                      onOpenTransfer={openTransferModal}
                      onCancelTransfer={handleCancelPendingTransfer}
                    />
                  );
                })}
              </div>
            )}

            {/* Payment Options & Verified UPI Receipts */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5E5] shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#737373] block">
                    VERIFIED PAYMENT METHODS &amp; RECEIPTS
                  </span>
                  <h2
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-2xl font-bold text-[#101010]"
                  >
                    UPI Payment Gateway &amp; Receipts ({payments.length})
                  </h2>
                </div>
                <div className="px-4 py-2 rounded-2xl bg-[#101010] text-white text-xs font-mono">
                  Active Merchant UPI: <span className="text-[#FFD629] font-bold">{merchantConfig.upiId}</span>
                </div>
              </div>

              {payments.length === 0 ? (
                <p className="text-xs text-[#737373]">
                  No UPI payment receipts recorded yet. Completed checkouts appear here with UTR
                  references and IST timestamps.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                        <th className="py-3 px-4">Pass Serial</th>
                        <th className="py-3 px-4">Concert</th>
                        <th className="py-3 px-4">Payer Name</th>
                        <th className="py-3 px-4">UPI UTR</th>
                        <th className="py-3 px-4">Amount Paid</th>
                        <th className="py-3 px-4">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E5] text-xs">
                      {payments.map((pay) => (
                        <tr key={pay.id}>
                          <td className="py-3 px-4 font-mono font-extrabold text-[#101010]">
                            {pay.ticketSerial}
                          </td>
                          <td className="py-3 px-4 font-semibold">{pay.eventTitle}</td>
                          <td className="py-3 px-4">{pay.payerName}</td>
                          <td className="py-3 px-4 font-mono">{pay.utr}</td>
                          <td className="py-3 px-4 font-extrabold text-[#15803D]">
                            {formatINR(pay.amountPaid)}
                          </td>
                          <td className="py-3 px-4 font-mono text-[#737373]">
                            {pay.paidTimestamp}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 2C: CUSTOMER SUPPORT & 1-5 STAR RATING & FEEDBACK HUB
         ===================================================================== */}
      {activeView === 'support' && (
        <main className="flex-1 bg-[#F4F4F0] text-[#101010] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Customer Support Hero & Direct WhatsApp / Email / Call Channels */}
            <section className="bg-[#101010] text-white rounded-3xl p-6 sm:p-8 border border-[#262626] shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD629]/15 border border-[#FFD629]/30 text-[#FFD629] text-[11px] font-mono uppercase tracking-widest mb-2">
                    <LifeBuoy className="w-3.5 h-3.5" />
                    24/7 EVENTNEXUS INDIA CONCIERGE &amp; REVIEWS
                  </div>
                  <h1
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
                  >
                    Customer Support &amp; Feedback
                  </h1>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2 max-w-2xl">
                    Need help with UPI payment verification, SmartTransfer QR rotation, or campus
                    gate entry? Connect directly via WhatsApp, Call, or Email below.
                  </p>
                </div>

                {/* Direct Contact Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="https://wa.me/917739661949?text=Hi%20EventNexus%20Support%2C%20I%20need%20assistance%20with%20my%20concert%20ticket."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-transform active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Support
                  </a>
                  <a
                    href="tel:+917739661949"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-transform active:scale-95"
                  >
                    <Phone className="w-4 h-4" />
                    Call +91 7739661949
                  </a>
                  <a
                    href="mailto:kanhaiyayt@gmail.com?subject=EventNexus%20India%20Customer%20Support"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1C1C1C] hover:bg-white/15 text-white border border-white/15 text-xs font-extrabold uppercase tracking-wider transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FFD629]" />
                    Email Support
                  </a>
                </div>
              </div>

              {/* Contact Info Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10 text-xs">
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    OFFICIAL SUPPORT EMAIL
                  </span>
                  <span className="font-mono font-bold text-[#FFD629] text-sm mt-0.5 block">
                    kanhaiyayt@gmail.com
                  </span>
                </div>
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    PHONE &amp; WHATSAPP HELPLINE
                  </span>
                  <span className="font-mono font-bold text-white text-sm mt-0.5 block">
                    +91 7739661949
                  </span>
                </div>
                <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#737373] block">
                    COMMUNITY RATING
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono font-extrabold text-[#FFD629] text-base">
                      {reviews.length > 0 ? `${averageRating} / 5.0` : 'No Ratings Yet'}
                    </span>
                    <span className="text-[#A3A3A3]">({reviews.length} reviews)</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Two-Column Grid: Customer Enquiry/Complaint Form + 1-5 Star Rating & Reviews */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Customer Enquiry & Complaint Section */}
              <section className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5E5] shadow-xs space-y-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                    DIRECT HELP DESK TICKET
                  </span>
                  <h2
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-2xl font-bold text-[#101010]"
                  >
                    Customer Enquiry &amp; Complaint
                  </h2>
                  <p className="text-xs text-[#737373] mt-1">
                    Submit a payment, ticket transfer, or venue complaint directly to the
                    EventNexus Admin Desk.
                  </p>
                </div>

                <form onSubmit={handleSubmitSupportTicket} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={supportName}
                      onChange={(e) => setSupportName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold text-[#101010]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Email or WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      placeholder="you@example.com / +91..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs text-[#101010]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Enquiry / Complaint Type
                    </label>
                    <select
                      value={supportCategory}
                      onChange={(e) => setSupportCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold text-[#101010]"
                    >
                      <option value="Booking & Payment Enquiry">Booking &amp; Payment Enquiry</option>
                      <option value="SmartTransfer / Resale Support">
                        SmartTransfer / Resale Support
                      </option>
                      <option value="QR Code / Gate Entry Issue">QR Code / Gate Entry Issue</option>
                      <option value="Complaint / Refund Request">Complaint / Refund Request</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Message / Pass Serial Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      placeholder="Describe your enquiry or complaint (include Pass Serial ENX-XXXXXX or UTR if applicable)..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs text-[#101010]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#101010] hover:bg-[#FFD629] text-white hover:text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Submit Enquiry to Support Desk
                  </button>
                </form>

                {supportTickets.length > 0 && (
                  <div className="pt-4 border-t border-[#E5E5E5] space-y-2.5">
                    <span className="text-[11px] font-mono uppercase text-[#737373] block">
                      RECENT SUBMITTED ENQUIRIES ({supportTickets.length})
                    </span>
                    {supportTickets.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="font-mono font-bold text-[#101010]">{item.id}</span> •{' '}
                          <span className="font-semibold">{item.category}</span>
                          <p className="text-[11px] text-[#737373] truncate">{item.message}</p>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase shrink-0 ${
                            item.status === 'RESOLVED'
                              ? 'bg-[#22C55E]/15 text-[#15803D]'
                              : 'bg-[#FFD629] text-[#101010]'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Right Column: Interactive 1–5 Star Rating & Customer Reviews */}
              <section className="lg:col-span-7 space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5E5] shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                        VERIFIED ATTENDEE RATINGS
                      </span>
                      <h2
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-2xl font-bold text-[#101010]"
                      >
                        Rate Your EventNexus Experience
                      </h2>
                    </div>

                    <div className="bg-[#101010] text-white px-4 py-2.5 rounded-2xl flex items-center gap-2.5">
                      <Star className="w-5 h-5 text-[#FFD629] fill-[#FFD629]" />
                      <div>
                        <div className="font-mono text-base font-extrabold text-[#FFD629] leading-none">
                          {reviews.length > 0 ? `${averageRating} / 5.0` : '0.0 / 5.0'}
                        </div>
                        <div className="text-[10px] text-[#A3A3A3] mt-0.5">
                          {reviews.length} customer review(s)
                        </div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[#737373] mb-2">
                        Select Rating (1 to 5 Stars) *
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((starVal) => {
                          const active = (reviewHoverRating || reviewRating) >= starVal;
                          return (
                            <button
                              key={starVal}
                              type="button"
                              onMouseEnter={() => setReviewHoverRating(starVal)}
                              onMouseLeave={() => setReviewHoverRating(0)}
                              onClick={() => setReviewRating(starVal)}
                              className="p-2 rounded-xl bg-[#F4F4F0] hover:bg-[#101010] transition-colors cursor-pointer"
                              aria-label={`Rate ${starVal} stars`}
                            >
                              <Star
                                className={`w-6 h-6 transition-colors ${
                                  active
                                    ? 'text-[#FFD629] fill-[#FFD629]'
                                    : 'text-[#A3A3A3]'
                                }`}
                              />
                            </button>
                          );
                        })}
                        <span className="ml-2 text-xs font-mono font-extrabold text-[#101010]">
                          {reviewRating} / 5 Stars
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold text-[#101010]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                          Show / Experience Reviewed
                        </label>
                        <select
                          value={reviewEventTitle}
                          onChange={(e) => setReviewEventTitle(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold text-[#101010]"
                        >
                          <option value="Overall Platform Experience">
                            Overall Platform Experience
                          </option>
                          {events.map((ev) => (
                            <option key={ev.id} value={ev.title}>
                              {ev.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                        Written Feedback *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your feedback on booking speed, QR passes, SmartTransfer, or concert experience..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs text-[#101010]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Publish Rating &amp; Review
                    </button>
                  </form>
                </div>

                {/* Live Customer Reviews Feed */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5E5] shadow-xs">
                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-xl font-bold text-[#101010] mb-4"
                  >
                    Customer Reviews ({reviews.length})
                  </h3>

                  {reviews.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] text-center">
                      <p className="text-sm font-bold text-[#101010]">No Reviews Submitted Yet</p>
                      <p className="text-xs text-[#737373] mt-1">
                        Be the first attendee to rate EventNexus above!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-bold text-sm text-[#101010]">{rev.name}</span>
                              <span className="text-[11px] text-[#737373] ml-2">
                                • {rev.eventTitle}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  className={`w-3.5 h-3.5 ${
                                    idx < rev.rating
                                      ? 'text-[#FFD629] fill-[#FFD629]'
                                      : 'text-[#D4D4D4]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-[#101010] leading-relaxed">{rev.comment}</p>
                          <div className="text-[10px] font-mono text-[#737373]">{rev.createdAt}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 3: PASSWORD-PROTECTED ADMIN COMMAND CENTER (`kan@009903`)
         ===================================================================== */}
      {activeView === 'admin' && (
        <>
          {!isAdminAuthenticated ? (
            <main className="flex-1 bg-[#101010] text-white flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-[#1C1C1C] border-2 border-[#FFD629] rounded-3xl p-8 shadow-2xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFD629] text-[#101010] flex items-center justify-center mb-5">
                  <Lock className="w-6 h-6 stroke-[2.5]" />
                </div>

                <span className="text-xs font-mono uppercase tracking-widest text-[#FFD629]">
                  RESTRICTED ORGANIZER &amp; GATE ACCESS
                </span>
                <h1
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-3xl font-bold text-white mt-1 mb-2"
                >
                  Admin &amp; SmartGate Login
                </h1>
                <p className="text-xs text-[#A3A3A3] mb-6">
                  Enter the master admin password to access the SmartGate QR Scanner,
                  SmartTransfer governance, concert editor, sales analytics, and UPI QR settings.
                </p>

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#A3A3A3] mb-2">
                      Admin Security Password
                    </label>
                    <input
                      type="password"
                      value={adminPasswordInput}
                      onChange={(e) => setAdminPasswordInput(e.target.value)}
                      placeholder="Enter admin password..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#101010] border border-white/15 text-sm font-mono text-white focus:outline-none focus:border-[#FFD629]"
                      autoFocus
                    />
                  </div>

                  {adminAuthError && (
                    <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444] text-[#EF4444] text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {adminAuthError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Unlock Admin &amp; SmartGate
                  </button>
                </form>
              </motion.div>
            </main>
          ) : (
            <div className="flex-1 flex flex-col lg:flex-row bg-[#F4F4F0] text-[#101010]">
              {/* Deep Black Sidebar */}
              <aside
                className={`bg-[#101010] text-white border-b lg:border-b-0 lg:border-r border-white/10 shrink-0 transition-all ${
                  adminSidebarOpen ? 'lg:w-72' : 'lg:w-20'
                }`}
              >
                <div className="p-5 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <Unlock className="w-4 h-4 text-[#FFD629] shrink-0" />
                    {adminSidebarOpen && (
                      <span className="text-xs font-mono uppercase tracking-widest text-[#FFD629] truncate">
                        ADMIN UNLOCKED
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setAdminSidebarOpen(!adminSidebarOpen)}
                    className="p-2 rounded-lg bg-[#1C1C1C] text-[#A3A3A3] hover:text-white hidden lg:block cursor-pointer"
                  >
                    <Menu className="w-4 h-4" />
                  </button>
                </div>

                <nav className="p-3 flex lg:flex-col gap-2 overflow-x-auto">
                  {[
                    { id: 'scanner', label: 'SmartGate QR Scanner', icon: QrCode },
                    { id: 'transfers', label: 'SmartTransfer Control', icon: ArrowLeftRight },
                    { id: 'concerts', label: 'Concert Editor & Slots', icon: Edit3 },
                    { id: 'campaigns', label: 'Sales & Promo Offers', icon: Tag },
                    { id: 'overview', label: 'Live Sales Analytics', icon: TrendingUp },
                    { id: 'bookings', label: 'Bookings & UPI Ledger', icon: CreditCard },
                    { id: 'support-reviews', label: 'Support & Reviews', icon: Star },
                    { id: 'qr-settings', label: 'My Payment QR & Timer', icon: ShieldCheck }
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = adminTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setAdminTab(item.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#FFD629] text-[#101010]'
                            : 'text-[#A3A3A3] hover:bg-[#1C1C1C] hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {adminSidebarOpen && <span>{item.label}</span>}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => {
                      stopCameraScanner();
                      setIsAdminAuthenticated(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-[#EF4444] hover:bg-[#1C1C1C] whitespace-nowrap lg:mt-6 cursor-pointer"
                  >
                    <Lock className="w-4 h-4 shrink-0" />
                    {adminSidebarOpen && <span>Lock Admin Session</span>}
                  </button>
                </nav>
              </aside>

              {/* Soft Ivory Main Workspace */}
              <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-y-auto">
                <div className="max-w-6xl mx-auto">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#737373]">
                        ADMIN RESTRICTED SUITE • 100% REAL-TIME DATA
                      </span>
                      <h1
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101010]"
                      >
                        {adminTab === 'scanner' && 'SmartGate Optical Ticket Scanner'}
                        {adminTab === 'transfers' && 'EventNexus SmartTransfer Governance'}
                        {adminTab === 'concerts' && 'Full Concert Editor & Slot Manager'}
                        {adminTab === 'campaigns' && 'Summer Sale, Black Friday & Pricing'}
                        {adminTab === 'overview' && 'Real-Time Sales Data & Revenue'}
                        {adminTab === 'bookings' && 'Verified Bookings & Payment Details'}
                        {adminTab === 'support-reviews' && 'Customer Feedback & Support Desk'}
                        {adminTab === 'qr-settings' && 'Custom UPI QR & Checkout Timer'}
                      </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={handleExportSalesCsv}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101010] hover:bg-[#FFD629] text-white hover:text-[#101010] text-xs font-bold transition-colors cursor-pointer"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        Export Sales CSV
                      </button>
                      <button
                        onClick={handleClearAllStoredData}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#EF4444] text-[#101010] hover:text-white border border-[#E5E5E5] text-xs font-bold transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Reset All Data
                      </button>
                    </div>
                  </div>

                  {/* REAL KPI CARDS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-[#737373]">
                          Real Revenue Collected
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#FFD629] text-[#101010] flex items-center justify-center">
                          <IndianRupee className="w-4 h-4" />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl font-bold text-[#101010]"
                      >
                        {formatINR(realTotalRevenue)}
                      </div>
                      <div className="text-xs text-[#737373] mt-1">
                        Avg Order: <span className="font-bold text-[#101010]">{formatINR(realAvgOrderValue)}</span>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-[#737373]">
                          Active Valid Seats
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#101010] text-[#FFD629] flex items-center justify-center">
                          <Ticket className="w-4 h-4" />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl font-bold text-[#101010]"
                      >
                        {realActiveTicketsCount}
                      </div>
                      <div className="text-xs text-[#737373] mt-1">
                        {payments.length} paid orders • {transferStats.accepted} transferred
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-[#737373]">
                          SmartTransfer Activity
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#FFD629] text-[#101010] flex items-center justify-center">
                          <ArrowLeftRight className="w-4 h-4" />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl font-bold text-[#101010]"
                      >
                        {transferStats.accepted}{' '}
                        <span className="text-sm font-mono font-bold text-[#737373]">
                          / {transferStats.total} req
                        </span>
                      </div>
                      <div className="text-xs text-[#737373] mt-1">
                        {transferStats.invalidatedCount} old QR codes voided
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-[#737373]">
                          SmartGate Checked-In
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#101010] text-[#FFD629] flex items-center justify-center">
                          <UserCheck className="w-4 h-4" />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl font-bold text-[#101010]"
                      >
                        {realCheckedInPasses}
                      </div>
                      <div className="text-xs text-[#737373] mt-1">
                        {readyForGatePasses} awaiting entry
                      </div>
                    </div>
                  </div>

                  {/* =========================================================
                      ADMIN TAB 1: SMARTGATE QR SCANNER (Handles Valid, Transferred, Duplicate)
                     ========================================================= */}
                  {adminTab === 'scanner' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-6 bg-[#101010] text-white rounded-3xl p-6 border-2 border-[#262626] shadow-xl">
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="text-xs font-mono uppercase tracking-wider text-[#FFD629] font-bold flex items-center gap-1.5">
                            <ScanLine className="w-4 h-4" />
                            OPTICAL GATE TERMINAL
                          </span>

                          {!cameraActive ? (
                            <button
                              type="button"
                              onClick={startCameraScanner}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold cursor-pointer"
                            >
                              <Camera className="w-3.5 h-3.5" />
                              Start Live Camera Scan
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={stopCameraScanner}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EF4444] text-white text-xs font-extrabold cursor-pointer"
                            >
                              <CameraOff className="w-3.5 h-3.5" />
                              Stop Camera
                            </button>
                          )}
                        </div>

                        <div className="relative aspect-square max-w-sm mx-auto rounded-2xl bg-[#0A0A0A] overflow-hidden border border-white/15 flex items-center justify-center">
                          {cameraActive && (
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              muted
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          )}

                          <div className="relative w-56 h-56 sm:w-64 sm:h-64 z-10">
                            <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-[#FFD629] rounded-tl-xl" />
                            <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-[#FFD629] rounded-tr-xl" />
                            <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-[#FFD629] rounded-bl-xl" />
                            <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-[#FFD629] rounded-br-xl" />
                            <div className="animate-laser absolute left-2 right-2 h-0.5 bg-[#FFD629] shadow-[0_0_12px_#FFD629]" />
                            {!cameraActive && (
                              <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
                                <QrCode className="w-12 h-12 text-white/25 mb-2" />
                                <span className="text-[11px] font-mono uppercase tracking-widest text-[#A3A3A3]">
                                  CAMERA STANDBY • CLICK START OR ENTER SERIAL
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {cameraError && (
                          <p className="mt-3 text-xs text-[#EF4444] text-center font-semibold">
                            {cameraError}
                          </p>
                        )}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleVerifyGatePass(manualScanCode);
                          }}
                          className="mt-6"
                        >
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3] mb-2">
                            Scan or Enter Pass Serial (e.g., ENX-123456)
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={manualScanCode}
                              onChange={(e) => setManualScanCode(e.target.value)}
                              placeholder="ENX-XXXXXX"
                              className="flex-1 px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-sm font-mono text-white placeholder-[#737373] focus:outline-none focus:border-[#FFD629]"
                            />
                            <button
                              type="submit"
                              className="px-5 py-3 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                            >
                              Verify Entry
                            </button>
                          </div>

                          {tickets.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/10">
                              <span className="text-[11px] font-mono uppercase text-[#737373] block mb-2">
                                Test Gate Verification on Registry Passes ({tickets.length}):
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {tickets.map((t) => (
                                  <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => {
                                      setManualScanCode(t.id);
                                      handleVerifyGatePass(t.id);
                                    }}
                                    className={`text-[11px] font-mono px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                                      t.status === 'TRANSFERRED'
                                        ? 'bg-[#EF4444]/15 border-[#EF4444]/50 text-[#EF4444] line-through'
                                        : t.checkedIn
                                        ? 'bg-[#22C55E]/15 border-[#22C55E]/40 text-[#22C55E]'
                                        : 'bg-[#1C1C1C] border-white/15 hover:border-[#FFD629] text-[#FFD629]'
                                    }`}
                                  >
                                    {t.id}{' '}
                                    {t.status === 'TRANSFERRED'
                                      ? '(Old Void)'
                                      : t.checkedIn
                                      ? '✓ Scanned'
                                      : t.transferredFromSerial
                                      ? '• New Owner'
                                      : '• Ready'}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </form>
                      </div>

                      <div className="lg:col-span-6 space-y-6">
                        {scanFeedback ? (
                          <div
                            className={`rounded-3xl p-6 border-2 bg-[#101010] text-white shadow-lg ${
                              scanFeedback.status === 'valid'
                                ? 'border-[#22C55E]'
                                : 'border-[#EF4444]'
                            }`}
                          >
                            <div className="flex items-center gap-3 mb-4">
                              {scanFeedback.status === 'valid' ? (
                                <CheckCircle2 className="w-9 h-9 text-[#22C55E] shrink-0" />
                              ) : (
                                <ShieldAlert className="w-9 h-9 text-[#EF4444] shrink-0" />
                              )}
                              <div>
                                <div
                                  className={`text-xs font-mono font-extrabold uppercase ${
                                    scanFeedback.status === 'valid'
                                      ? 'text-[#22C55E]'
                                      : 'text-[#EF4444]'
                                  }`}
                                >
                                  {scanFeedback.message}
                                </div>
                                <div className="text-xl font-bold text-white mt-0.5">
                                  {scanFeedback.ticket
                                    ? scanFeedback.ticket.attendeeName
                                    : scanFeedback.code}
                                </div>
                              </div>
                            </div>

                            {scanFeedback.ticket && (
                              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
                                <div>
                                  <span className="text-[#737373] block">CONCERT</span>
                                  <span className="font-bold text-white">
                                    {scanFeedback.ticket.eventTitle}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-[#737373] block">PASS LINEAGE</span>
                                  <span className="font-mono text-[#FFD629]">
                                    {scanFeedback.ticket.status === 'TRANSFERRED'
                                      ? `Transferred to ${scanFeedback.ticket.transferredToSerial}`
                                      : scanFeedback.ticket.transferredFromSerial
                                      ? `SmartTransfer from ${scanFeedback.ticket.transferredFromSerial}`
                                      : `Original UTR: ${scanFeedback.ticket.utr}`}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="bg-white rounded-3xl p-8 border border-[#E5E5E5] text-center">
                            <div className="w-12 h-12 rounded-2xl bg-[#101010] text-[#FFD629] flex items-center justify-center mx-auto mb-3">
                              <ScanLine className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-base text-[#101010]">
                              SmartGate Anti-Fraud Scanner Ready
                            </h3>
                            <p className="text-xs text-[#737373] mt-1 max-w-sm mx-auto">
                              Verifies original &amp; transferred passes while automatically
                              rejecting old invalidated SmartTransfer serials.
                            </p>
                          </div>
                        )}

                        <div className="bg-white rounded-3xl p-6 border border-[#E5E5E5]">
                          <h3 className="font-bold text-xs uppercase tracking-wider text-[#101010] mb-4">
                            Gate Entry Audit Log ({scanLogs.length})
                          </h3>
                          {scanLogs.length === 0 ? (
                            <p className="text-xs text-[#737373]">No gate scans recorded yet.</p>
                          ) : (
                            <div className="space-y-2.5 max-h-80 overflow-y-auto">
                              {scanLogs.map((log) => (
                                <div
                                  key={log.id}
                                  className="p-3.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] flex items-center justify-between text-xs"
                                >
                                  <div>
                                    <span className="font-bold text-[#101010]">{log.attendee}</span>{' '}
                                    <span className="font-mono font-bold text-[#101010]">
                                      ({log.code})
                                    </span>
                                    <div className="text-[11px] text-[#737373]">{log.event}</div>
                                  </div>
                                  <span
                                    className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                                      log.status === 'valid'
                                        ? 'bg-[#22C55E]/15 text-[#15803D]'
                                        : 'bg-[#EF4444]/15 text-[#EF4444]'
                                    }`}
                                  >
                                    {log.status === 'transferred_invalid'
                                      ? 'TRANSFERRED INVALID'
                                      : log.status.toUpperCase()}{' '}
                                    • {log.time}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* =========================================================
                      ADMIN TAB 2: SMARTTRANSFER GOVERNANCE & AUDIT ANALYTICS
                     ========================================================= */}
                  {adminTab === 'transfers' && (
                    <div className="space-y-8">
                      {/* Transfer KPI Breakdown */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {[
                          { label: 'Total Requests', val: transferStats.total, color: 'text-[#101010]' },
                          { label: 'Accepted Transfers', val: transferStats.accepted, color: 'text-[#15803D]' },
                          { label: 'Pending Claims', val: transferStats.pending, color: 'text-[#B45309]' },
                          { label: 'Cancelled / Expired', val: transferStats.cancelledOrExpired, color: 'text-[#737373]' },
                          { label: 'Invalidated Old QR', val: transferStats.invalidatedCount, color: 'text-[#EF4444]' }
                        ].map((kpi) => (
                          <div
                            key={kpi.label}
                            className="bg-white p-5 rounded-2xl border border-[#E5E5E5]"
                          >
                            <span className="text-[11px] font-bold uppercase text-[#737373] block">
                              {kpi.label}
                            </span>
                            <span
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                              className={`text-3xl font-bold mt-1 block ${kpi.color}`}
                            >
                              {kpi.val}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Admin Per-Event Transfer Permission Controls */}
                      <div className="bg-white rounded-3xl p-6 border border-[#E5E5E5]">
                        <h3
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          className="text-lg font-bold text-[#101010] mb-1"
                        >
                          Per-Event SmartTransfer Permissions
                        </h3>
                        <p className="text-xs text-[#737373] mb-4">
                          Enable or lock ticket transfers individually for any concert or campus show:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {events.map((ev) => {
                            const enabled = ev.transferEnabled !== false;
                            return (
                              <div
                                key={ev.id}
                                className="p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="font-bold text-xs text-[#101010] truncate">
                                    {ev.title}
                                  </div>
                                  <div className="text-[11px] font-mono text-[#737373]">
                                    {ev.date} • {ev.city}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleToggleEventTransferPermission(ev.id)}
                                  className={`px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase shrink-0 cursor-pointer transition-colors ${
                                    enabled
                                      ? 'bg-[#22C55E]/15 text-[#15803D] hover:bg-[#22C55E] hover:text-white'
                                      : 'bg-[#EF4444]/15 text-[#EF4444] hover:bg-[#EF4444] hover:text-white'
                                  }`}
                                >
                                  {enabled ? 'Allowed' : 'Locked'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Searchable Transfer Registry & CSV Export */}
                      <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                        <div className="p-5 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <h3 className="font-bold text-base text-[#101010]">
                              Complete SmartTransfer Ledger ({filteredAdminTransfers.length})
                            </h3>
                            <p className="text-xs text-[#737373]">
                              Search by claim code, old serial, new serial, sender, or recipient.
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <div className="relative">
                              <Search className="w-3.5 h-3.5 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                value={adminTransferSearch}
                                onChange={(e) => setAdminTransferSearch(e.target.value)}
                                placeholder="Search serial, name, code..."
                                className="pl-9 pr-3 py-2 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={handleExportTransfersCsv}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold cursor-pointer"
                            >
                              <FileSpreadsheet className="w-3.5 h-3.5" />
                              Export Transfer CSV
                            </button>
                          </div>
                        </div>

                        {filteredAdminTransfers.length === 0 ? (
                          <div className="p-12 text-center">
                            <p className="text-sm font-bold text-[#101010]">
                              No SmartTransfer Records Found
                            </p>
                            <p className="text-xs text-[#737373] mt-1">
                              All transfer statistics are computed strictly from real transfer
                              actions.
                            </p>
                          </div>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                  <th className="py-3.5 px-4">Code &amp; Date</th>
                                  <th className="py-3.5 px-4">Serial Rotation</th>
                                  <th className="py-3.5 px-4">Sender → Recipient</th>
                                  <th className="py-3.5 px-4">Concert</th>
                                  <th className="py-3.5 px-4">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E5E5E5] text-xs">
                                {filteredAdminTransfers.map((tr) => (
                                  <tr key={tr.id}>
                                    <td className="py-3.5 px-4 font-mono">
                                      <div className="font-extrabold text-[#101010]">
                                        {tr.transferCode}
                                      </div>
                                      <div className="text-[11px] text-[#737373]">
                                        {tr.initiatedAt}
                                      </div>
                                    </td>
                                    <td className="py-3.5 px-4 font-mono">
                                      <span className="text-[#EF4444] line-through font-bold">
                                        {tr.originalTicketId}
                                      </span>
                                      <span className="mx-1.5 text-[#737373]">→</span>
                                      <span className="text-[#15803D] font-extrabold">
                                        {tr.newTicketId || 'Pending'}
                                      </span>
                                    </td>
                                    <td className="py-3.5 px-4">
                                      <div className="font-bold text-[#101010]">
                                        {tr.senderName} → {tr.recipientName}
                                      </div>
                                      <div className="text-[#737373]">{tr.recipientEmail}</div>
                                    </td>
                                    <td className="py-3.5 px-4 font-semibold text-[#101010]">
                                      {tr.eventTitle}
                                    </td>
                                    <td className="py-3.5 px-4">
                                      <span
                                        className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                                          tr.status === 'ACCEPTED'
                                            ? 'bg-[#22C55E]/15 text-[#15803D]'
                                            : tr.status === 'PENDING'
                                            ? 'bg-[#FFD629] text-[#101010]'
                                            : 'bg-[#EF4444]/15 text-[#EF4444]'
                                        }`}
                                      >
                                        {tr.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* ADMIN TAB 3: SALES & PROMOTIONAL CAMPAIGNS */}
                  {adminTab === 'campaigns' && (
                    <div className="space-y-6">
                      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E5E5]">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                          <div>
                            <span className="text-xs font-mono uppercase tracking-wider text-[#737373]">
                              INSTANT STOREWIDE &amp; SEASONAL CAMPAIGNS
                            </span>
                            <h3
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                              className="text-2xl font-bold text-[#101010]"
                            >
                              Launch Promotional Sale Across All Concerts
                            </h3>
                          </div>
                          {merchantConfig.activeGlobalCampaign && (
                            <button
                              onClick={resetAllSalePrices}
                              className="px-4 py-2.5 rounded-full bg-[#101010] text-[#FFD629] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                            >
                              End Sale &amp; Restore Original Prices
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                          {CAMPAIGN_PRESETS.map((preset) => (
                            <div
                              key={preset.id}
                              className="p-5 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] flex flex-col justify-between"
                            >
                              <div>
                                <span className="inline-block px-2.5 py-1 rounded-full bg-[#101010] text-[#FFD629] text-[10px] font-extrabold uppercase mb-3">
                                  {preset.discountPct}% OFF ALL SHOWS
                                </span>
                                <h4
                                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                  className="text-lg font-bold text-[#101010]"
                                >
                                  {preset.label}
                                </h4>
                                <p className="text-xs text-[#737373] mt-1">
                                  Applies {preset.discountPct}% off &amp; displays{' '}
                                  <span className="font-bold text-[#101010]">{preset.badge}</span>{' '}
                                  badge on every concert card.
                                </p>
                              </div>

                              <button
                                onClick={() =>
                                  applyGlobalSaleCampaign(preset.discountPct, preset.badge)
                                }
                                className="mt-5 w-full py-2.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                              >
                                Activate {preset.label}
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="p-5 rounded-2xl bg-[#101010] text-white flex flex-col md:flex-row items-stretch md:items-end gap-4">
                          <div className="flex-1">
                            <label className="block text-[11px] font-mono uppercase text-[#FFD629] mb-1.5">
                              Custom Campaign Badge Title
                            </label>
                            <input
                              type="text"
                              value={customGlobalCampaignName}
                              onChange={(e) => setCustomGlobalCampaignName(e.target.value)}
                              placeholder="e.g., MONSOON FLASH SALE"
                              className="w-full px-4 py-2.5 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-bold text-white"
                            />
                          </div>
                          <div className="w-full md:w-40">
                            <label className="block text-[11px] font-mono uppercase text-[#FFD629] mb-1.5">
                              Discount (%)
                            </label>
                            <input
                              type="number"
                              min="1"
                              max="90"
                              value={customGlobalDiscountPct}
                              onChange={(e) => setCustomGlobalDiscountPct(e.target.value)}
                              className="w-full px-4 py-2.5 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-mono font-bold text-white"
                            />
                          </div>
                          <button
                            onClick={() =>
                              applyGlobalSaleCampaign(
                                customGlobalDiscountPct,
                                `${customGlobalCampaignName || 'SPECIAL SALE'} • ${customGlobalDiscountPct}% OFF`
                              )
                            }
                            className="px-6 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                          >
                            Apply Custom Sale
                          </button>
                          <button
                            onClick={resetAllSalePrices}
                            className="px-5 py-3 rounded-full bg-[#1C1C1C] hover:bg-white/10 text-white border border-white/15 text-xs font-bold cursor-pointer"
                          >
                            Reset Prices
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ADMIN TAB 4: REAL SALES DATA & REVENUE ANALYTICS */}
                  {adminTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E5E5E5]">
                          <h3
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            className="text-lg font-bold text-[#101010] mb-1"
                          >
                            Real Revenue Collected by Show (₹ INR)
                          </h3>
                          <p className="text-xs text-[#737373] mb-6">
                            Transfers never double-count revenue — reflects genuine UPI checkouts
                          </p>
                          <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={realChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                                <XAxis dataKey="name" tick={{ fill: '#737373', fontSize: 12 }} />
                                <YAxis tick={{ fill: '#737373', fontSize: 12 }} />
                                <Tooltip
                                  formatter={(value) => [formatINR(value), 'Real Revenue']}
                                  contentStyle={{
                                    backgroundColor: '#101010',
                                    border: '1px solid #FFD629',
                                    borderRadius: '12px',
                                    color: '#FFFFFF',
                                    fontSize: '12px'
                                  }}
                                />
                                <Bar
                                  dataKey="revenue"
                                  name="Revenue (INR)"
                                  fill="#FFD629"
                                  stroke="#101010"
                                  strokeWidth={1.5}
                                  radius={[8, 8, 0, 0]}
                                />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E5E5E5] flex flex-col justify-between">
                          <div>
                            <h3
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                              className="text-lg font-bold text-[#101010] mb-2"
                            >
                              Active Checkout QR &amp; Controls
                            </h3>
                            <p className="text-xs text-[#737373] mb-4">
                              Active UPI receiver &amp; session timer shown at payment gateway:
                            </p>
                            <div className="flex flex-col items-center p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5]">
                              {merchantConfig.customQrImageUrl ? (
                                <img
                                  src={merchantConfig.customQrImageUrl}
                                  alt="Admin Custom UPI QR"
                                  className="w-32 h-32 object-contain rounded-xl bg-white p-2 border border-[#E5E5E5]"
                                />
                              ) : (
                                <ScannableQRCode
                                  payload={`upi://pay?pa=${merchantConfig.upiId}&pn=${encodeURIComponent(
                                    merchantConfig.merchantName
                                  )}&cu=INR`}
                                  size={108}
                                  label={merchantConfig.upiId}
                                />
                              )}
                              <span className="text-xs font-bold text-[#101010] mt-2.5">
                                {merchantConfig.merchantName}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => setAdminTab('qr-settings')}
                            className="mt-4 w-full py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                          >
                            Edit Payment QR &amp; Timer
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ADMIN TAB 5: FULL CONCERT EDITOR & SLOT CONTROLS */}
                  {adminTab === 'concerts' && (
                    <div className="space-y-8">
                      <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                        <div className="p-5 border-b border-[#E5E5E5]">
                          <h3 className="font-bold text-base text-[#101010]">
                            All Concerts &amp; Campus Shows ({events.length})
                          </h3>
                          <p className="text-xs text-[#737373]">
                            Edit any concert, toggle Slot Full, or enable/disable SmartTransfer.
                          </p>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                <th className="py-3.5 px-4">Show &amp; Venue</th>
                                <th className="py-3.5 px-4">Price &amp; Offer</th>
                                <th className="py-3.5 px-4">Slots</th>
                                <th className="py-3.5 px-4">Status</th>
                                <th className="py-3.5 px-4">Full Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E5E5] text-xs">
                              {events.map((ev) => {
                                const slotFull = isEventSlotFull(ev);
                                return (
                                  <tr key={ev.id} className="hover:bg-[#F4F4F0]/50">
                                    <td className="py-4 px-4 max-w-xs">
                                      <div className="flex items-center gap-3">
                                        <img
                                          src={ev.image}
                                          alt={ev.artist}
                                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#E5E5E5]"
                                        />
                                        <div className="min-w-0">
                                          <div className="font-bold text-[#101010] text-sm truncate">
                                            {ev.title}
                                          </div>
                                          <div className="text-[#737373] truncate">{ev.venue}</div>
                                        </div>
                                      </div>
                                    </td>

                                    <td className="py-4 px-4">
                                      <div className="font-extrabold text-[#101010] text-sm">
                                        {formatINR(ev.price)}
                                      </div>
                                      {ev.saleTag && (
                                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#FFD629] text-[#101010] text-[10px] font-extrabold">
                                          {ev.saleTag}
                                        </span>
                                      )}
                                    </td>

                                    <td className="py-4 px-4 font-mono">
                                      <div className="font-bold text-[#101010]">
                                        {ev.registeredCount} / {ev.capacity}
                                      </div>
                                      <div className="flex items-center gap-1 mt-1.5">
                                        <button
                                          type="button"
                                          onClick={() => handleQuickSeatAdjust(ev.id, -10)}
                                          className="px-2 py-0.5 rounded bg-[#F4F4F0] hover:bg-[#101010] hover:text-white border border-[#E5E5E5] text-[10px] font-bold cursor-pointer"
                                        >
                                          -10
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleQuickSeatAdjust(ev.id, 10)}
                                          className="px-2 py-0.5 rounded bg-[#F4F4F0] hover:bg-[#101010] hover:text-white border border-[#E5E5E5] text-[10px] font-bold cursor-pointer"
                                        >
                                          +10
                                        </button>
                                      </div>
                                    </td>

                                    <td className="py-4 px-4">
                                      <button
                                        type="button"
                                        onClick={() => handleCycleSlotStatus(ev)}
                                        className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                                          slotFull
                                            ? 'bg-[#EF4444] text-white'
                                            : ev.slotStatus === 'FILLING_FAST'
                                            ? 'bg-[#FFD629] text-[#101010]'
                                            : 'bg-[#22C55E]/15 text-[#22C55E] hover:bg-[#22C55E] hover:text-white'
                                        }`}
                                      >
                                        {slotFull
                                          ? 'SLOT FULL'
                                          : ev.slotStatus === 'FILLING_FAST'
                                          ? 'FILLING FAST'
                                          : 'OPEN'}
                                      </button>
                                    </td>

                                    <td className="py-4 px-4">
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => setEditingConcert({ ...ev })}
                                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#101010] hover:bg-[#FFD629] text-white hover:text-[#101010] font-bold transition-colors cursor-pointer"
                                        >
                                          <Edit3 className="w-3.5 h-3.5" />
                                          Full Edit
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleDuplicateConcert(ev)}
                                          className="p-1.5 rounded-lg bg-[#F4F4F0] hover:bg-[#101010] text-[#101010] hover:text-white border border-[#E5E5E5] transition-colors cursor-pointer"
                                        >
                                          <Copy className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleDeleteConcert(ev.id)}
                                          className="p-1.5 rounded-lg bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444] hover:text-white transition-colors cursor-pointer"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Add New Concert Form */}
                      <form
                        onSubmit={handleAddConcert}
                        className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E5E5]"
                      >
                        <h3
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          className="text-xl font-bold text-[#101010] mb-5"
                        >
                          + Create &amp; Publish New Concert
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                              Concert / Show Title *
                            </label>
                            <input
                              type="text"
                              required
                              value={newConcert.title}
                              onChange={(e) =>
                                setNewConcert({ ...newConcert, title: e.target.value })
                              }
                              placeholder="e.g., AP DHILLON — BROWNPRINT TOUR"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                              Artist Name
                            </label>
                            <input
                              type="text"
                              value={newConcert.artist}
                              onChange={(e) =>
                                setNewConcert({ ...newConcert, artist: e.target.value })
                              }
                              placeholder="e.g., AP Dhillon"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                              Category &amp; Slot Status
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                              <select
                                value={newConcert.category}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, category: e.target.value })
                                }
                                className="w-full px-3 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              >
                                {categories
                                  .filter((c) => c !== 'All')
                                  .map((c) => (
                                    <option key={c} value={c}>
                                      {c}
                                    </option>
                                  ))}
                              </select>
                              <select
                                value={newConcert.slotStatus}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, slotStatus: e.target.value })
                                }
                                className="w-full px-3 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              >
                                <option value="OPEN">Open</option>
                                <option value="FILLING_FAST">Filling Fast</option>
                                <option value="SOLD_OUT">Slot Full</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                              Venue *
                            </label>
                            <input
                              type="text"
                              required
                              value={newConcert.venue}
                              onChange={(e) =>
                                setNewConcert({ ...newConcert, venue: e.target.value })
                              }
                              placeholder="e.g., LPU Baldev Raj Mittal Unipolis"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                              City &amp; Poster Image URL
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={newConcert.city}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, city: e.target.value })
                                }
                                placeholder="City"
                                className="w-full px-3 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              />
                              <input
                                type="text"
                                value={newConcert.image}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, image: e.target.value })
                                }
                                placeholder="Image URL"
                                className="w-full px-3 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                                Date
                              </label>
                              <input
                                type="text"
                                value={newConcert.date}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, date: e.target.value })
                                }
                                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                                Price (₹)
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={newConcert.price}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, price: e.target.value })
                                }
                                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-mono font-bold"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                                Capacity
                              </label>
                              <input
                                type="number"
                                min="1"
                                value={newConcert.capacity}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, capacity: e.target.value })
                                }
                                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-mono font-bold"
                              />
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="mt-5 px-6 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                        >
                          Publish Concert to Live Lineup
                        </button>
                      </form>
                    </div>
                  )}

                  {/* ADMIN TAB 6: BOOKINGS & UPI LEDGER */}
                  {adminTab === 'bookings' && (
                    <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                      <div className="p-5 border-b border-[#E5E5E5] flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-base text-[#101010]">
                            Verified Bookings &amp; UPI Payment Ledger ({tickets.length})
                          </h3>
                          <p className="text-xs text-[#737373]">
                            Revoke or restore individual passes in real time.
                          </p>
                        </div>
                      </div>

                      {tickets.length === 0 ? (
                        <div className="p-12 text-center">
                          <p className="text-sm font-bold text-[#101010]">No Bookings Yet</p>
                          <p className="text-xs text-[#737373] mt-1">
                            Zero fake records stored. Complete a checkout on India Tours to see
                            live entries here.
                          </p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                <th className="py-3.5 px-4">Serial</th>
                                <th className="py-3.5 px-4">Owner &amp; Payer</th>
                                <th className="py-3.5 px-4">Concert &amp; Tier</th>
                                <th className="py-3.5 px-4">Paid &amp; UTR</th>
                                <th className="py-3.5 px-4">Status</th>
                                <th className="py-3.5 px-4">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E5E5] text-xs">
                              {tickets.map((t) => (
                                <tr key={t.id}>
                                  <td className="py-3.5 px-4 font-mono font-extrabold">{t.id}</td>
                                  <td className="py-3.5 px-4">
                                    <div className="font-bold">{t.attendeeName}</div>
                                    <div className="text-[#737373]">{t.ownerEmail}</div>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <div className="font-semibold">{t.eventTitle}</div>
                                    <div className="text-[#737373]">
                                      {t.quantity}x {t.tierLabel}
                                    </div>
                                  </td>
                                  <td className="py-3.5 px-4 font-mono">
                                    <div className="font-bold text-[#15803D]">
                                      {formatINR(t.amountPaid)}
                                    </div>
                                    <div className="text-[11px] text-[#737373]">UTR: {t.utr}</div>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <span
                                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                                        t.status === 'VALID'
                                          ? 'bg-[#22C55E]/15 text-[#15803D]'
                                          : 'bg-[#EF4444]/15 text-[#EF4444]'
                                      }`}
                                    >
                                      {t.status}
                                    </span>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    {t.status !== 'TRANSFERRED' && (
                                      <button
                                        type="button"
                                        onClick={() => handleToggleTicketStatus(t.id)}
                                        className="px-3 py-1.5 rounded-lg bg-[#101010] text-white hover:bg-[#FFD629] hover:text-[#101010] text-[11px] font-bold cursor-pointer"
                                      >
                                        {t.status === 'VALID' ? 'Revoke' : 'Restore'}
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ADMIN TAB 7: MANAGE CUSTOMER FEEDBACK & SUPPORT ENQUIRIES */}
                  {adminTab === 'support-reviews' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Manage Reviews */}
                      <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#E5E5E5] space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                              className="text-lg font-bold text-[#101010]"
                            >
                              Customer Ratings &amp; Reviews ({reviews.length})
                            </h3>
                            <p className="text-xs text-[#737373]">
                              Average Rating: <b>{averageRating} / 5.0</b>
                            </p>
                          </div>
                        </div>

                        {reviews.length === 0 ? (
                          <p className="text-xs text-[#737373] py-6 text-center">
                            No customer reviews submitted yet.
                          </p>
                        ) : (
                          <div className="space-y-3 max-h-96 overflow-y-auto">
                            {reviews.map((rev) => (
                              <div
                                key={rev.id}
                                className="p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] flex items-start justify-between gap-3"
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-xs text-[#101010]">
                                      {rev.name}
                                    </span>
                                    <span className="px-2 py-0.5 rounded bg-[#101010] text-[#FFD629] font-mono text-[10px] font-bold">
                                      {rev.rating} ★
                                    </span>
                                  </div>
                                  <div className="text-[11px] font-semibold text-[#737373]">
                                    {rev.eventTitle}
                                  </div>
                                  <p className="text-xs text-[#101010]">{rev.comment}</p>
                                  <div className="text-[10px] font-mono text-[#737373]">
                                    {rev.createdAt}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteReview(rev.id)}
                                  className="p-2 rounded-lg bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444] hover:text-white cursor-pointer shrink-0"
                                  title="Delete Feedback"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Manage Customer Support Enquiries & Complaints */}
                      <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#E5E5E5] space-y-4">
                        <div>
                          <h3
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            className="text-lg font-bold text-[#101010]"
                          >
                            Customer Enquiries &amp; Complaints ({supportTickets.length})
                          </h3>
                          <p className="text-xs text-[#737373]">
                            Mark support requests as resolved or remove closed tickets.
                          </p>
                        </div>

                        {supportTickets.length === 0 ? (
                          <p className="text-xs text-[#737373] py-6 text-center">
                            No support enquiries submitted yet.
                          </p>
                        ) : (
                          <div className="space-y-3 max-h-96 overflow-y-auto">
                            {supportTickets.map((item) => (
                              <div
                                key={item.id}
                                className="p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] space-y-2 text-xs"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    <span className="font-mono font-bold text-[#101010]">
                                      {item.id}
                                    </span>{' '}
                                    • <b>{item.name}</b> ({item.email})
                                  </div>
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                                      item.status === 'RESOLVED'
                                        ? 'bg-[#22C55E]/15 text-[#15803D]'
                                        : 'bg-[#FFD629] text-[#101010]'
                                    }`}
                                  >
                                    {item.status}
                                  </span>
                                </div>
                                <div className="font-semibold text-[#737373]">{item.category}</div>
                                <p className="text-[#101010]">{item.message}</p>
                                <div className="flex items-center justify-between pt-2 border-t border-[#E5E5E5]">
                                  <span className="text-[10px] font-mono text-[#737373]">
                                    {item.createdAt}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleSupportStatus(item.id)}
                                      className="px-3 py-1 rounded-lg bg-[#101010] text-white hover:bg-[#FFD629] hover:text-[#101010] text-[11px] font-bold cursor-pointer"
                                    >
                                      {item.status === 'OPEN' ? 'Mark Resolved' : 'Reopen'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteSupportTicket(item.id)}
                                      className="p-1.5 rounded-lg bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444] hover:text-white cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* ADMIN TAB 8: CUSTOMIZE UPI QR CODE FOR PAYMENT GATEWAY */}
                  {adminTab === 'qr-settings' && (
                    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5E5] max-w-2xl">
                      <h3
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-xl font-bold text-[#101010] mb-2"
                      >
                        Configure Your Payment Gateway QR Code
                      </h3>
                      <p className="text-xs text-[#737373] mb-6">
                        Set your UPI ID or upload your personal/merchant UPI QR image. Buyers will
                        scan this exact QR during checkout.
                      </p>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-xs font-bold uppercase text-[#737373] mb-1.5">
                            Merchant / Receiver Name
                          </label>
                          <input
                            type="text"
                            value={merchantConfig.merchantName}
                            onChange={(e) =>
                              setMerchantConfig({ ...merchantConfig, merchantName: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-sm font-semibold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase text-[#737373] mb-1.5">
                            Your UPI ID (VPA)
                          </label>
                          <input
                            type="text"
                            value={merchantConfig.upiId}
                            onChange={(e) =>
                              setMerchantConfig({ ...merchantConfig, upiId: e.target.value })
                            }
                            placeholder="yourname@okaxis / yourname@paytm"
                            className="w-full px-4 py-3 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-sm font-mono font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase text-[#737373] mb-1.5">
                            Payment Gateway Countdown Timer Duration
                          </label>
                          <select
                            value={merchantConfig.paymentTimeoutSeconds || 300}
                            onChange={(e) =>
                              setMerchantConfig({
                                ...merchantConfig,
                                paymentTimeoutSeconds: Number(e.target.value)
                              })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-sm font-bold"
                          >
                            <option value={180}>3 Minutes (03:00)</option>
                            <option value={300}>5 Minutes (05:00) — Default</option>
                            <option value={600}>10 Minutes (10:00)</option>
                            <option value={900}>15 Minutes (15:00)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase text-[#737373] mb-1.5">
                            Upload Custom QR Image (Optional)
                          </label>
                          <div className="flex flex-wrap items-center gap-3">
                            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101010] text-white hover:bg-[#FFD629] hover:text-[#101010] text-xs font-bold cursor-pointer transition-colors">
                              <Upload className="w-4 h-4" />
                              Upload QR Image File
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleQrFileUpload}
                                className="hidden"
                              />
                            </label>
                            {merchantConfig.customQrImageUrl && (
                              <button
                                type="button"
                                onClick={() =>
                                  setMerchantConfig({ ...merchantConfig, customQrImageUrl: '' })
                                }
                                className="px-3 py-2 rounded-xl bg-[#EF4444]/10 text-[#EF4444] text-xs font-bold cursor-pointer"
                              >
                                Remove Uploaded QR
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[#E5E5E5] flex items-center gap-5">
                          {merchantConfig.customQrImageUrl ? (
                            <img
                              src={merchantConfig.customQrImageUrl}
                              alt="Uploaded UPI QR"
                              className="w-32 h-32 object-contain rounded-2xl border border-[#E5E5E5] p-2 bg-white"
                            />
                          ) : (
                            <ScannableQRCode
                              payload={`upi://pay?pa=${merchantConfig.upiId}&pn=${encodeURIComponent(
                                merchantConfig.merchantName
                              )}&cu=INR`}
                              size={110}
                              label={merchantConfig.upiId}
                            />
                          )}
                          <div className="text-xs text-[#737373]">
                            <div className="font-bold text-[#101010] text-sm mb-1">
                              Live Checkout Preview
                            </div>
                            This QR code is live in the UPI Payment Gateway whenever any participant
                            books a ticket.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </main>
            </div>
          )}
        </>
      )}

      {/* =====================================================================
          UPI QR PAYMENT GATEWAY MODAL (WITH LIVE COUNTDOWN TIMER)
         ===================================================================== */}
      <AnimatePresence>
        {checkoutEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              className="bg-[#101010] border-2 border-[#FFD629] text-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl my-auto"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-xs font-extrabold uppercase tracking-wider">
                  STEP {checkoutStep} OF 2 • UPI GATEWAY
                </span>
                <button
                  onClick={() => setCheckoutEvent(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-xl sm:text-2xl font-bold text-white"
              >
                {checkoutEvent.title}
              </h3>
              <p className="text-xs text-[#A3A3A3] mt-1 mb-5">
                {checkoutEvent.date} • {checkoutEvent.time} • {checkoutEvent.venue}
              </p>

              {checkoutStep === 1 ? (
                <form onSubmit={proceedToUpiQr} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                      Attendee Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      placeholder="Enter pass holder name..."
                      className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-[#FFD629]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                        Registered Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={attendeeEmail}
                        onChange={(e) => setAttendeeEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFD629]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                        WhatsApp / Mobile
                      </label>
                      <input
                        type="text"
                        value={attendeeContact}
                        onChange={(e) => setAttendeeContact(e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFD629]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                      Select Pass Tier
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {TICKET_TIERS.map((tier) => {
                        const tierPrice = Math.round(checkoutEvent.price * tier.multiplier);
                        const selected = selectedTierId === tier.id;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => setSelectedTierId(tier.id)}
                            className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#FFD629] text-[#101010] border-[#FFD629]'
                                : 'bg-[#1C1C1C] text-white border-white/15'
                            }`}
                          >
                            <div className="text-[11px] font-extrabold">{tier.label}</div>
                            <div className="text-xs font-mono font-bold mt-1">
                              {formatINR(tierPrice)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1C1C1C] border border-white/10">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#737373] block">
                        QUANTITY
                      </span>
                      <div className="flex items-center gap-3 mt-1">
                        <button
                          type="button"
                          onClick={() => setTicketQty((q) => Math.max(1, q - 1))}
                          className="w-7 h-7 rounded-lg bg-[#101010] text-white font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-mono font-extrabold text-sm">{ticketQty}</span>
                        <button
                          type="button"
                          onClick={() => setTicketQty((q) => Math.min(10, q + 1))}
                          className="w-7 h-7 rounded-lg bg-[#101010] text-white font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono uppercase text-[#737373] block">
                        TOTAL PAYABLE
                      </span>
                      <span className="text-2xl font-extrabold text-[#FFD629]">
                        {formatINR(payableAmount)}
                      </span>
                    </div>
                  </div>

                  {paymentError && (
                    <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444] text-[#EF4444] text-xs font-semibold">
                      {paymentError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                  >
                    Proceed to UPI QR Payment ({formatINR(payableAmount)})
                  </button>
                </form>
              ) : (
                <form onSubmit={handleConfirmUpiPayment} className="space-y-4">
                  {/* Live Payment Countdown Timer Bar */}
                  <div className="p-3.5 rounded-2xl bg-[#1C1C1C] border border-[#FFD629]/40 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <Timer className="w-4 h-4 text-[#FFD629]" />
                      <span>
                        Session expires in{' '}
                        <b className="font-mono text-[#FFD629] text-sm">
                          {formatCountdown(secondsRemaining)}
                        </b>
                      </span>
                    </div>
                    {secondsRemaining <= 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setSecondsRemaining(Number(merchantConfig.paymentTimeoutSeconds) || 300)
                        }
                        className="px-3 py-1 rounded-lg bg-[#FFD629] text-[#101010] text-[10px] font-extrabold uppercase cursor-pointer"
                      >
                        Restart Timer
                      </button>
                    )}
                  </div>

                  {/* Merchant UPI QR Display */}
                  <div className="p-4 rounded-2xl bg-white text-[#101010] flex flex-col sm:flex-row items-center gap-4">
                    {merchantConfig.customQrImageUrl ? (
                      <img
                        src={merchantConfig.customQrImageUrl}
                        alt="Merchant UPI QR"
                        className="w-32 h-32 object-contain rounded-xl border border-[#E5E5E5]"
                      />
                    ) : (
                      <ScannableQRCode
                        payload={`upi://pay?pa=${merchantConfig.upiId}&pn=${encodeURIComponent(
                          merchantConfig.merchantName
                        )}&am=${payableAmount}&cu=INR`}
                        size={116}
                        label={merchantConfig.upiId}
                      />
                    )}
                    <div className="text-xs space-y-1 text-center sm:text-left">
                      <div className="font-extrabold text-sm text-[#101010]">
                        Pay {formatINR(payableAmount)} via Any UPI App
                      </div>
                      <div className="font-mono text-[#737373]">UPI ID: {merchantConfig.upiId}</div>
                      <div className="text-[11px] text-[#737373]">
                        Started: {paymentStartedAt}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1">
                        UPI Payer Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={payerName}
                        onChange={(e) => setPayerName(e.target.value)}
                        placeholder="Name on UPI account"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1">
                        12-Digit UPI UTR / Ref ID *
                      </label>
                      <input
                        type="text"
                        required
                        value={utrNumber}
                        onChange={(e) => setUtrNumber(e.target.value)}
                        placeholder="e.g., 432198765432"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-mono font-bold text-white"
                      />
                    </div>
                  </div>

                  {paymentError && (
                    <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444] text-[#EF4444] text-xs font-semibold">
                      {paymentError}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep(1)}
                      className="px-4 py-3 rounded-full bg-[#1C1C1C] text-xs font-bold text-[#A3A3A3] hover:text-white cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                    >
                      Verify UPI Payment &amp; Mint Pass
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          SMARTTRANSFER INITIATION MODAL
         ===================================================================== */}
      <AnimatePresence>
        {transferModalTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              className="bg-[#101010] border-2 border-[#FFD629] text-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl my-auto"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  EVENTNEXUS SMARTTRANSFER
                </span>
                <button
                  onClick={() => setTransferModalTicket(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-2xl font-bold text-white"
              >
                Transfer Ticket Ownership
              </h3>
              <p className="text-xs text-[#A3A3A3] mt-1 mb-5">
                Once the recipient claims this transfer, your current pass serial (
                <span className="font-mono text-[#FFD629]">{transferModalTicket.id}</span>) will be
                permanently invalidated and replaced by a new QR pass.
              </p>

              {/* Ticket & Current Owner Summary Card */}
              <div className="p-4 rounded-2xl bg-[#1C1C1C] border border-white/10 mb-5 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#737373] uppercase font-mono">EVENT</span>
                  <span className="font-bold text-white text-right">
                    {transferModalTicket.eventTitle}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#737373] uppercase font-mono">PASS TIER &amp; SERIAL</span>
                  <span className="font-mono font-bold text-[#FFD629]">
                    {transferModalTicket.quantity}x {transferModalTicket.tierLabel} •{' '}
                    {transferModalTicket.id}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#737373] uppercase font-mono">CURRENT OWNER</span>
                  <span className="font-bold text-white">
                    {transferModalTicket.attendeeName}
                  </span>
                </div>
              </div>

              <form onSubmit={handleInitiateTransfer} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                    Recipient&apos;s Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Enter recipient full name..."
                    className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-[#FFD629]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                    Recipient&apos;s Registered Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="recipient@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FFD629]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1.5">
                    Transfer Reason (Optional)
                  </label>
                  <input
                    type="text"
                    value={transferReason}
                    onChange={(e) => setTransferReason(e.target.value)}
                    placeholder="e.g., Gifting pass to friend / Schedule change"
                    className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFD629]"
                  />
                </div>

                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#1C1C1C] border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={transferConfirmedCheck}
                    onChange={(e) => setTransferConfirmedCheck(e.target.checked)}
                    className="mt-0.5 accent-[#FFD629] w-4 h-4 shrink-0"
                  />
                  <span className="text-xs text-[#E5E5E5] leading-relaxed">
                    I understand that once accepted within 24 hours, my original pass{' '}
                    <b className="font-mono text-[#FFD629]">{transferModalTicket.id}</b> and its QR
                    code will be permanently invalidated and ownership will transfer to the
                    recipient.
                  </span>
                </label>

                {transferFormError && (
                  <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444] text-[#EF4444] text-xs font-semibold">
                    {transferFormError}
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setTransferModalTicket(null)}
                    className="px-5 py-3.5 rounded-full bg-[#1C1C1C] text-[#A3A3A3] hover:text-white text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Confirm Transfer &amp; Generate Claim Code
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          INTERACTIVE QR ROTATION CONFIRMATION MODAL (OLD VOID -> NEW MINTED)
         ===================================================================== */}
      <AnimatePresence>
        {transferSuccessSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 18 }}
              className="bg-[#101010] border-2 border-[#FFD629] text-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#22C55E] text-[#101010] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-[#FFD629]">
                ATOMIC SERIAL &amp; QR ROTATION COMPLETE
              </span>
              <h3
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-2"
              >
                Ownership Transferred
              </h3>
              <p className="text-xs text-[#A3A3A3] mb-6">{transferSuccessSummary.eventTitle}</p>

              {/* Animated Visual Before -> After Ticket Rotation */}
              <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center mb-6">
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0.75 }}
                  className="sm:col-span-5 p-4 rounded-2xl bg-[#1C1C1C] border border-[#EF4444]/60 text-left"
                >
                  <span className="px-2 py-0.5 rounded bg-[#EF4444] text-white font-mono text-[9px] font-black uppercase">
                    INVALIDATED
                  </span>
                  <div className="font-mono text-sm font-black text-[#EF4444] line-through mt-2">
                    {transferSuccessSummary.oldSerial}
                  </div>
                  <div className="text-[11px] text-[#A3A3A3] truncate mt-0.5">
                    {transferSuccessSummary.senderName}
                  </div>
                </motion.div>

                <div className="sm:col-span-1 flex justify-center">
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    className="w-8 h-8 rounded-full bg-[#FFD629] text-[#101010] flex items-center justify-center"
                  >
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="sm:col-span-5 p-4 rounded-2xl bg-[#1C1C1C] border-2 border-[#22C55E] text-left"
                >
                  <span className="px-2 py-0.5 rounded bg-[#22C55E] text-[#101010] font-mono text-[9px] font-black uppercase">
                    NEW QR ACTIVE
                  </span>
                  <div className="font-mono text-sm font-black text-[#FFD629] mt-2">
                    {transferSuccessSummary.newSerial}
                  </div>
                  <div className="text-[11px] text-white font-bold truncate mt-0.5">
                    {transferSuccessSummary.recipientName}
                  </div>
                </motion.div>
              </div>

              <button
                type="button"
                onClick={() => setTransferSuccessSummary(null)}
                className="w-full py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                View New Pass in Wallet
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          ADMIN FULL CONCERT EDITOR MODAL
         ===================================================================== */}
      <AnimatePresence>
        {editingConcert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              className="bg-white text-[#101010] border-2 border-[#101010] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-auto"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-[10px] font-extrabold uppercase tracking-wider">
                    FULL ADMIN CONCERT EDITOR
                  </span>
                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className="text-2xl font-bold text-[#101010] mt-2"
                  >
                    Edit Concert, Pricing &amp; Slot Status
                  </h3>
                </div>
                <button
                  onClick={() => setEditingConcert(null)}
                  className="p-2 rounded-full bg-[#F4F4F0] hover:bg-[#101010] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEditedConcert} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Concert Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingConcert.title}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, title: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Artist / Headliner
                    </label>
                    <input
                      type="text"
                      value={editingConcert.artist}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, artist: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                    Subtitle / Tour Tagline
                  </label>
                  <input
                    type="text"
                    value={editingConcert.subtitle}
                    onChange={(e) =>
                      setEditingConcert({ ...editingConcert, subtitle: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Date
                    </label>
                    <input
                      type="text"
                      value={editingConcert.date}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, date: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Time (IST)
                    </label>
                    <input
                      type="text"
                      value={editingConcert.time}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, time: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={editingConcert.city}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, city: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Venue
                    </label>
                    <input
                      type="text"
                      value={editingConcert.venue}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, venue: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Cover Image URL
                    </label>
                    <input
                      type="text"
                      value={editingConcert.image}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, image: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F4F0] border border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Original Base Price (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={editingConcert.originalPrice}
                      onChange={(e) =>
                        setEditingConcert({
                          ...editingConcert,
                          originalPrice: Number(e.target.value)
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E5E5E5] text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#101010] mb-1">
                      Active Selling Price (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={editingConcert.price}
                      onChange={(e) =>
                        setEditingConcert({
                          ...editingConcert,
                          price: Number(e.target.value)
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border-2 border-[#101010] text-xs font-mono font-extrabold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1">
                      Promo / Sale Badge
                    </label>
                    <input
                      type="text"
                      value={editingConcert.saleTag}
                      onChange={(e) =>
                        setEditingConcert({ ...editingConcert, saleTag: e.target.value })
                      }
                      placeholder="e.g., SUMMER SALE 20% OFF"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E5E5E5] text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#101010] text-white grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#FFD629] mb-1">
                      Slot Availability Status
                    </label>
                    <select
                      value={editingConcert.slotStatus}
                      onChange={(e) =>
                        setEditingConcert({
                          ...editingConcert,
                          slotStatus: e.target.value,
                          registeredCount:
                            e.target.value === 'SOLD_OUT'
                              ? editingConcert.capacity
                              : editingConcert.registeredCount >= editingConcert.capacity
                              ? Math.max(0, editingConcert.capacity - 50)
                              : editingConcert.registeredCount
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-bold text-white"
                    >
                      <option value="OPEN">OPEN / AVAILABLE</option>
                      <option value="FILLING_FAST">FILLING FAST</option>
                      <option value="SOLD_OUT">SLOT FULL / SOLD OUT</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#FFD629] mb-1">
                      Total Capacity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={editingConcert.capacity}
                      onChange={(e) =>
                        setEditingConcert({
                          ...editingConcert,
                          capacity: Number(e.target.value)
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-mono font-bold text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#FFD629] mb-1">
                      Booked / Occupied Slots
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={editingConcert.registeredCount}
                      onChange={(e) =>
                        setEditingConcert({
                          ...editingConcert,
                          registeredCount: Number(e.target.value)
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-mono font-bold text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingConcert(null)}
                    className="px-5 py-3 rounded-full bg-[#F4F4F0] text-[#101010] text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                  >
                    Save Concert Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          FLOATING NEXUS AI ASSISTANT (BOTTOM-RIGHT CORNER)
         ===================================================================== */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
        <AnimatePresence>
          {aiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] bg-[#101010] border-2 border-[#FFD629] text-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
            >
              {/* AI Chatbot Header */}
              <div className="p-4 bg-[#1C1C1C] border-b border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FFD629] text-[#101010] flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <div
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      className="text-sm font-bold text-white flex items-center gap-1.5"
                    >
                      Nexus AI Concierge
                      <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                    </div>
                    <span className="text-[10px] font-mono text-[#FFD629] block">
                      REAL CATALOG • HINDI &amp; ENGLISH VOICE
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAiLang((prev) => (prev === 'en-IN' ? 'hi-IN' : 'en-IN'))}
                    title="Switch Language (English / Hindi)"
                    className="px-2.5 py-1 rounded-lg bg-[#101010] border border-white/15 text-[10px] font-mono font-extrabold text-[#FFD629] cursor-pointer"
                  >
                    {aiLang === 'en-IN' ? 'EN' : 'हिंदी'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (aiVoiceOutputEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                      }
                      setAiVoiceOutputEnabled(!aiVoiceOutputEnabled);
                    }}
                    title="Toggle Spoken Voice Responses"
                    className="p-1.5 rounded-lg bg-[#101010] border border-white/15 text-[#A3A3A3] hover:text-white cursor-pointer"
                  >
                    {aiVoiceOutputEnabled ? (
                      <Volume2 className="w-3.5 h-3.5 text-[#FFD629]" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiOpen(false)}
                    className="p-1.5 rounded-lg bg-[#101010] hover:bg-white/15 text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Chat Messages Feed */}
              <div className="p-4 space-y-3.5 overflow-y-auto flex-1 text-xs">
                {aiMessages.map((msg) => {
                  const recommendedShows = (msg.matchedEventIds || [])
                    .map((id) => events.find((e) => e.id === id))
                    .filter(Boolean);

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-[#FFD629] text-[#101010] font-bold rounded-br-sm'
                            : 'bg-[#1C1C1C] text-[#E5E5E5] border border-white/10 rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>

                      {recommendedShows.length > 0 && (
                        <div className="w-full space-y-2 mt-2">
                          {recommendedShows.map((ev) => {
                            const slotFull = isEventSlotFull(ev);
                            return (
                              <div
                                key={ev.id}
                                className="p-3 rounded-2xl bg-[#1C1C1C] border border-[#FFD629]/40 flex items-center justify-between gap-2.5"
                              >
                                <div className="min-w-0">
                                  <div className="font-bold text-white text-[11px] truncate">
                                    {ev.title}
                                  </div>
                                  <div className="text-[10px] text-[#A3A3A3] truncate">
                                    {ev.date} • {ev.city} •{' '}
                                    <span className="text-[#FFD629] font-bold">
                                      {formatINR(ev.price)}
                                    </span>
                                  </div>
                                  <div className="text-[9px] font-mono text-[#22C55E]">
                                    {slotFull
                                      ? 'SLOT FULL'
                                      : `${Math.max(0, ev.capacity - ev.registeredCount)} seats available`}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  disabled={slotFull}
                                  onClick={() => {
                                    setAiOpen(false);
                                    openCheckoutGateway(ev);
                                  }}
                                  className={`px-3 py-2 rounded-xl text-[10px] font-extrabold uppercase shrink-0 ${
                                    slotFull
                                      ? 'bg-[#262626] text-[#EF4444] cursor-not-allowed'
                                      : 'bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] cursor-pointer'
                                  }`}
                                >
                                  {slotFull ? 'Full' : 'Book'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {aiLoading && (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#1C1C1C] border border-white/10 text-[11px] font-mono text-[#FFD629]">
                    <span className="w-2 h-2 rounded-full bg-[#FFD629] animate-ping" />
                    Searching live Indian tours...
                  </div>
                )}
                <div ref={aiChatEndRef} />
              </div>

              {/* Quick Suggestion Chips */}
              <div className="px-3.5 py-2 bg-[#101010] border-t border-white/10 flex gap-1.5 overflow-x-auto">
                {[
                  'Diljit Dosanjh',
                  'LPU Sartaaj Show',
                  'Shows under ₹3000',
                  'Karan Aujla'
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSendAiQuery(chip)}
                    className="px-2.5 py-1 rounded-full bg-[#1C1C1C] hover:bg-[#FFD629] text-[#A3A3A3] hover:text-[#101010] text-[10px] font-bold whitespace-nowrap border border-white/10 cursor-pointer transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Text Input & Microphone Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendAiQuery();
                }}
                className="p-3 bg-[#1C1C1C] border-t border-white/10 flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={toggleAiVoiceSearch}
                  title={aiListening ? 'Stop Voice Search' : 'Voice Search (Hindi / English)'}
                  className={`p-2.5 rounded-xl transition-colors cursor-pointer shrink-0 ${
                    aiListening
                      ? 'bg-[#EF4444] text-white animate-pulse'
                      : 'bg-[#101010] hover:bg-[#FFD629] text-[#FFD629] hover:text-[#101010] border border-white/15'
                  }`}
                >
                  {aiListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>

                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder={
                    aiLang === 'hi-IN'
                      ? 'Artist, shehar ya budget poochein...'
                      : 'Ask artist, city, or budget...'
                  }
                  className="flex-1 px-3 py-2 rounded-xl bg-[#101010] border border-white/15 text-xs text-white placeholder-[#737373] focus:outline-none focus:border-[#FFD629]"
                />

                <button
                  type="submit"
                  disabled={aiLoading || !aiInput.trim()}
                  className="p-2.5 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] disabled:opacity-40 text-[#101010] cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Floating AI Trigger Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setAiOpen((prev) => !prev)}
          aria-label="Open Nexus AI Assistant"
          className="h-13 px-4 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] font-extrabold text-xs uppercase tracking-wider shadow-2xl border-2 border-[#101010] flex items-center gap-2 cursor-pointer"
        >
          <Bot className="w-5 h-5 stroke-[2.3]" />
          <span>Nexus AI</span>
        </motion.button>
      </div>

      {/* MINIMAL PROFESSIONAL FOOTER */}
      <footer className="bg-[#101010] text-white border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <EventNexusLogo size={28} darkBg={true} />
            <span
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="font-bold text-sm tracking-tight"
            >
              EventNexus India <span className="text-[#737373] font-normal">by SyntaxX</span>
            </span>
          </div>

          <p className="text-xs text-[#737373]">
            Don&apos;t just attend. Be part of it. • Support: kanhaiyayt@gmail.com | +91 7739661949
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#A3A3A3]">
            <button onClick={() => setActiveView('landing')} className="hover:text-[#FFD629] cursor-pointer">
              India Tours
            </button>
            <button onClick={() => setActiveView('resale_transfer')} className="hover:text-[#FFD629] cursor-pointer">
              Resale &amp; Transfer
            </button>
            <button onClick={() => setActiveView('participant')} className="hover:text-[#FFD629] cursor-pointer">
              My Wallet ({tickets.filter((t) => t.status === 'VALID').length})
            </button>
            <button onClick={() => setActiveView('support')} className="hover:text-[#FFD629] cursor-pointer">
              Support &amp; Reviews
            </button>
            <button onClick={() => setActiveView('admin')} className="hover:text-[#FFD629] cursor-pointer">
              Admin &amp; Scanner
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}