import { QRCodeSVG } from 'qrcode.react';
import { Html5Qrcode } from 'html5-qrcode';
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ticket,
  QrCode,
  LayoutDashboard,
  Compass,
  Plus,
  Search,
  Calendar,
  MapPin,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Download,
  Bookmark,
  Users,
  TrendingUp,
  ScanLine,
  Sparkles,
  ChevronRight,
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
  Percent,
  Copy,
  FileSpreadsheet,
  Sliders,
  Flame,
  Ban,
  Eye
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

/**
 * LOCALSTORAGE PERSISTENCE KEY
 * Stores only real user-created bookings, payments, custom shows, and gate scan logs.
 * Zero pre-filled fake bookings, fake revenue, or fake participants.
 */
const STORAGE_KEY = 'eventnexus_india_demo_v3';

/**
 * SAMPLE INDIAN CONCERTS & CAMPUS SHOWS (INR ₹)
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
    slotStatus: 'OPEN', // 'OPEN' | 'FILLING_FAST' | 'SOLD_OUT'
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
    capacity: 4000,
    registeredCount: 0,
    featured: false,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
    organizer: 'Rolling Loud x SyntaxX'
  }
].map(event => ({...event, title: "[DEMO] " + event.title}));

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

/**
 * Helper: Determine if a concert slot is effectively full / sold out
 */
const isEventSlotFull = (ev) => {
  if (!ev) return false;
  return ev.slotStatus === 'SOLD_OUT' || ev.registeredCount >= ev.capacity;
};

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
 * Crisp Deterministic SVG QR Code Renderer
 * Renders a high-contrast scannable geometric matrix on pure white (#FFFFFF).
 */
const CrispQRMatrix = ({ payload = 'ENX-PASS', size = 120, label = '' }) => (
  <div className="bg-white p-3 rounded-2xl border border-[#E5E5E5] inline-flex flex-col items-center justify-center">
    <QRCodeSVG value={payload.startsWith('upi:') ? 'EVENTNEXUS DEMO ONLY - NO PAYMENT' : payload} size={size} marginSize={4} level="M" />
    {label && <span className="mt-1.5 text-[10px] font-mono font-bold text-[#101010]">{label}</span>}
  </div>
);

function CameraScanner({onScan}) {
  const [error,setError] = useState('');
  useEffect(() => {
    const scanner = new Html5Qrcode('camera-reader');
    let closed = false, done = false;
    const stop = async () => { try { if(scanner.isScanning) await scanner.stop(); scanner.clear(); } catch {} };
    scanner.start({facingMode:'environment'}, {fps:10,qrbox:220}, async (value) => {
      if(closed || done) return; done=true; await stop(); if(!closed) onScan(value);
    }, () => {}).then(() => {if(closed) stop();}).catch(() => {if(!closed) setError('Camera unavailable. Enter the pass serial manually.');});
    return () => {closed=true; stop();};
  }, []);
  return <div><div id="camera-reader" className="w-full overflow-hidden rounded-xl" />{error && <p role="alert">{error}</p>}</div>;
}

/**
 * Format Indian Rupees cleanly
 */
const formatINR = (amount) => {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
};

/**
 * Signature Perforated EventNexus Festival Pass Component
 */
const DigitalPassCard = ({ ticket, cutoutColor = '#F4F4F0', onDownload, previewMode = false }) => {
  const statusStyles = {
    VALID: {
      badgeBg: 'bg-[#101010]',
      text: ticket.checkedIn ? 'text-[#22C55E]' : 'text-[#22C55E]',
      dot: 'bg-[#22C55E]',
      label: ticket.checkedIn ? `SCANNED • ${ticket.checkedInAt}` : 'DEMO PASS • NO PAYMENT'
    },
    CANCELLED: {
      badgeBg: 'bg-[#101010]',
      text: 'text-[#EF4444]',
      dot: 'bg-[#EF4444]',
      label: 'CANCELLED / REVOKED'
    }
  };

  const st = statusStyles[ticket.status] || statusStyles.VALID;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="relative w-full max-w-[420px] mx-auto select-none drop-shadow-xl"
    >
      {/* Top Stub: Deep Black & Signature Yellow */}
      <div className="bg-[#101010] text-white rounded-t-3xl p-6 border-x border-t border-[#2A2A2A]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <EventNexusLogo size={28} darkBg={true} />
            <div>
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#FFD629] block leading-none">
                EVENTNEXUS INDIA
              </span>
              <span className="text-[10px] text-[#737373] font-mono">
                {previewMode ? 'SAMPLE PASS TEMPLATE' : `UTR: ${ticket.utr}`}
              </span>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-[11px] font-extrabold tracking-wider uppercase">
            {ticket.tierLabel} ({ticket.quantity}x)
          </span>
        </div>

        <h3
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          className="text-lg sm:text-xl font-bold tracking-tight leading-snug text-white mb-4"
        >
          {ticket.eventTitle}
        </h3>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              DATE & TIME
            </span>
            <span className="font-semibold text-white">{ticket.date}</span>
            <span className="text-[#A3A3A3] block text-[11px]">{ticket.time}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              VENUE
            </span>
            <span className="font-semibold text-white line-clamp-1">{ticket.venue}</span>
            <span className="text-[#FFD629] block text-[11px] font-mono">{ticket.gate}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              ATTENDEE
            </span>
            <span className="font-bold text-white uppercase">{ticket.attendeeName}</span>
            <span className="text-[#A3A3A3] block text-[10px]">Paid by: {ticket.payerName}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#737373] block mb-0.5">
              DEMO BOOKED AT (IST)
            </span>
            <span className="font-mono font-semibold text-white text-[11px]">
              {ticket.paidTimestamp}
            </span>
            <span className="text-[#FFD629] block text-[11px] font-bold">
              {formatINR(ticket.amountPaid)}
            </span>
          </div>
        </div>
      </div>

      {/* Perforated Tear-Off Divider */}
      <div className="relative bg-[#101010] h-7 flex items-center px-6 border-x border-[#2A2A2A]">
        <div
          className="w-7 h-7 rounded-full absolute -left-3.5 top-0"
          style={{ backgroundColor: cutoutColor }}
        />
        <div className="w-full border-t-2 border-dashed border-[#FFD629]/50" />
        <div
          className="w-7 h-7 rounded-full absolute -right-3.5 top-0"
          style={{ backgroundColor: cutoutColor }}
        />
      </div>

      {/* Bottom Stub: Crisp White QR Matrix */}
      <div className="bg-white text-[#101010] rounded-b-3xl p-6 border-x border-b border-[#E5E5E5]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${st.badgeBg} mb-3`}>
              <span className={`w-2 h-2 rounded-full ${st.dot}`} />
              <span className={`text-[10px] font-bold tracking-wider uppercase ${st.text}`}>
                {st.label}
              </span>
            </div>

            <div className="mb-3">
              <span className="text-[10px] uppercase tracking-widest text-[#737373] block">
                PASS SERIAL
              </span>
              <span className="font-mono text-sm sm:text-base font-extrabold tracking-wider text-[#101010]">
                {ticket.id}
              </span>
            </div>

            {!previewMode && onDownload && (
              <button
                onClick={() => onDownload(ticket)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-bold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Pass
              </button>
            )}
          </div>

          <div className="shrink-0">
            <CrispQRMatrix payload={ticket.id} size={96} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  // Active View: 'landing' | 'participant' | 'admin' | 'scanner'
  const [activeView, setActiveView] = useState('landing');

  // Load clean state from localStorage (Zero fake pre-stored tickets/payments/logs!)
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
                slotStatus: ev.slotStatus ?? 'OPEN'
              }))
            : DEFAULT_INDIAN_EVENTS;
        return {
          events: normalizedEvents,
          tickets: Array.isArray(parsed.tickets) ? parsed.tickets : [],
          payments: Array.isArray(parsed.payments) ? parsed.payments : [],
          scanLogs: Array.isArray(parsed.scanLogs) ? parsed.scanLogs : [],
          merchantConfig: {
            ...DEFAULT_MERCHANT_CONFIG,
            ...(parsed.merchantConfig || {})
          }
        };
      }
    } catch (err) {
      // Fallback safely to clean defaults
    }
    return {
      events: DEFAULT_INDIAN_EVENTS,
      tickets: [],
      payments: [],
      scanLogs: [],
      merchantConfig: DEFAULT_MERCHANT_CONFIG
    };
  };

  const initialData = useMemo(() => loadInitialState(), []);

  // Core Synchronized State (Starts with 0 fake bookings/payments/logs)
  const [events, setEvents] = useState(initialData.events);
  const [tickets, setTickets] = useState(initialData.tickets);
  const [payments, setPayments] = useState(initialData.payments);
  const [scanLogs, setScanLogs] = useState(initialData.scanLogs);
  const [merchantConfig, setMerchantConfig] = useState(initialData.merchantConfig);
  const [savedEventIds, setSavedEventIds] = useState([]);

  // Sync changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ events, tickets, payments, scanLogs, merchantConfig })
      );
    } catch (err) {
      // Ignore storage quota errors
    }
  }, [events, tickets, payments, scanLogs, merchantConfig]);

  // Toast feedback state
  const [toast, setToast] = useState(null);
  const showToast = (title, detail) => {
    setToast({ title, detail });
    setTimeout(() => setToast(null), 3800);
  };

  // Load Space Grotesk + Manrope Google Fonts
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
  const [participantTab, setParticipantTab] = useState('discover'); // 'discover' | 'wallet' | 'saved'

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

  // =========================================================================
  // UPI QR PAYMENT GATEWAY MODAL STATE & LIVE COUNTDOWN TIMER
  // =========================================================================
  const [checkoutEvent, setCheckoutEvent] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1 = Attendee & Tier, 2 = UPI QR & Timer
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeContact, setAttendeeContact] = useState('');
  const [selectedTierId, setSelectedTierId] = useState('GENERAL');
  const [ticketQty, setTicketQty] = useState(1);
  const [payerName, setPayerName] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(300);
  const [paymentStartedAt, setPaymentStartedAt] = useState('');

  // Open Checkout Modal cleanly (blocks checkout if admin marked Slot Full / Sold Out)
  const openCheckoutGateway = (ev) => {
    if (isEventSlotFull(ev)) {
      showToast('Slot Full / Sold Out', `${ev.title} has no open slots right now.`);
      return;
    }
    const timeoutSecs = Number(merchantConfig.paymentTimeoutSeconds) || 300;
    setCheckoutEvent(ev);
    setCheckoutStep(1);
    setAttendeeName('');
    setAttendeeContact('');
    setSelectedTierId('GENERAL');
    setTicketQty(1);
    setPayerName('');
    setUtrNumber('');
    setPaymentError('');
    setSecondsRemaining(timeoutSecs);
  };

  // Advance to Step 2 (UPI QR & Live Timer)
  const proceedToUpiQr = (e) => {
    e.preventDefault();
    if (!attendeeName.trim()) {
      setPaymentError('Please enter the attendee full name.');
      return;
    }
    const available = Math.max(0, checkoutEvent.capacity - checkoutEvent.registeredCount);
    if (isEventSlotFull(checkoutEvent) || ticketQty > available) {
      setPaymentError(`Only ${available} slot(s) remaining for this concert.`);
      return;
    }
    setPaymentError('');
    setPayerName(attendeeName.trim());
    const nowStr = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    setPaymentStartedAt(`${nowStr} IST`);
    setSecondsRemaining(Number(merchantConfig.paymentTimeoutSeconds) || 300);
    setCheckoutStep(2);
  };

  // Live 1-second Countdown Timer while Payment Gateway Step 2 is open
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

  // Compute Payable Amount in INR
  const activeTier = TICKET_TIERS.find((t) => t.id === selectedTierId) || TICKET_TIERS[0];
  const payableAmount = checkoutEvent
    ? Math.round(checkoutEvent.price * activeTier.multiplier * ticketQty)
    : 0;

  // Complete UPI Payment -> Record Real Transaction & Mint Digital Pass
  const handleConfirmUpiPayment = (e) => {
    e.preventDefault();
    if (secondsRemaining <= 0) {
      setPaymentError('Payment session expired. Click "Restart Timer" to generate a fresh session.');
      return;
    }
    if (!payerName.trim()) {
      setPaymentError('Please enter the dummy payer name.');
      return;
    }
    const cleanUtr = utrNumber.trim().toUpperCase();
    if (cleanUtr.length < 6) {
      setPaymentError('Please enter a dummy reference ID (min 6 characters).');
      return;
    }

    const completedTimestamp = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }) + ' IST';

    const serialCode = `ENX-${crypto.randomUUID().toUpperCase()}`;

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
      attendeeContact: attendeeContact.trim() || 'Verified Attendee',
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
    setParticipantTab('wallet');
    showToast(
      'Demo booking confirmed & pass issued',
      `${formatINR(payableAmount)} paid by ${newTicket.payerName} • Serial ${serialCode}`
    );
  };

  // Download Pass HTML File
  const handleDownloadPass = (ticket) => {
    const htmlContent = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${ticket.id} - EventNexus India Pass</title></head>
<body style="background:#101010;color:#fff;font-family:sans-serif;padding:40px;display:flex;justify-content:center;">
  <div style="max-width:440px;width:100%;border:2px solid #FFD629;border-radius:24px;padding:28px;background:#1C1C1C;">
    <div style="color:#FFD629;font-weight:800;letter-spacing:2px;font-size:12px;">EVENTNEXUS INDIA BY SYNTAXX</div>
    <h1 style="font-size:22px;margin:12px 0;">${ticket.eventTitle}</h1>
    <p style="color:#ccc;font-size:13px;">${ticket.date} • ${ticket.time}<br/>${ticket.venue}</p>
    <hr style="border:1px dashed #FFD629;margin:20px 0;"/>
    <div style="background:#fff;color:#101010;padding:18px;border-radius:14px;">
      <div style="font-family:monospace;font-size:20px;font-weight:900;">${ticket.id}</div>
      <div style="font-size:12px;margin-top:6px;">ATTENDEE: <b>${ticket.attendeeName}</b> (${ticket.quantity}x ${ticket.tierLabel})</div>
      <div style="font-size:12px;margin-top:4px;">PAYER: <b>${ticket.payerName}</b> • UTR: ${ticket.utr}</div>
      <div style="font-size:12px;margin-top:4px;">DEMO AMOUNT: <b>${formatINR(ticket.amountPaid)}</b> at ${ticket.paidTimestamp}</div>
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
    showToast('Pass Downloaded', `${ticket.id} saved for SmartGate entry.`);
  };

  // =========================================================================
  // PASSWORD-PROTECTED ADMIN PORTAL (`syntaxx-demo`) — FULL EDIT & SALES SUITE
  // =========================================================================
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminAuthError, setAdminAuthError] = useState('');
  const [adminTab, setAdminTab] = useState('concerts'); // 'overview' | 'concerts' | 'campaigns' | 'bookings' | 'qr-settings'
  const [adminSidebarOpen, setAdminSidebarOpen] = useState(true);

  // Full Concert Editor Modal State
  const [editingConcert, setEditingConcert] = useState(null);
  const [customGlobalDiscountPct, setCustomGlobalDiscountPct] = useState(15);
  const [customGlobalCampaignName, setCustomGlobalCampaignName] = useState('FLASH SALE');

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPasswordInput === 'syntaxx-demo') {
      setIsAdminAuthenticated(true);
      setAdminAuthError('');
      setAdminPasswordInput('');
      showToast('Admin Access Unlocked', 'Full Concert Editor, Sales & Campaign Controls Ready.');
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

    const basePrice = Math.max(0, Number(newConcert.price) || 0);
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

  // Admin: Save Full Concert Edits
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

  // Admin: Quick Slot Status Toggle ('OPEN' -> 'FILLING_FAST' -> 'SOLD_OUT' -> 'OPEN')
  const handleCycleSlotStatus = (ev) => {
    const order = ['OPEN', 'FILLING_FAST', 'SOLD_OUT'];
    const nextStatus = order[(order.indexOf(ev.slotStatus || 'OPEN') + 1) % order.length];
    setEvents((prev) =>
      prev.map((item) => {
        if (item.id !== ev.id) return item;
        // If reopening from SOLD_OUT when registeredCount === capacity, give headroom or keep booked count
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

  // Admin: Adjust Booked Seats (+10 / -10 / Mark Full / Reset)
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

  // Admin: Duplicate Concert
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

  // Admin: Apply Storewide Sale Campaign (Summer Sale, Black Friday, Diwali, Custom % Off)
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

  // Admin: Reset All Concert Prices to Original Base Price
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

  // Admin: Export Real Sales Ledger & Concert Inventory as CSV
  const handleExportSalesCsv = () => {
    const headers = [
      'Pass Serial',
      'Concert Title',
      'Attendee Name',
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
    showToast('Sales CSV Exported', `${tickets.length} demo transaction record(s) downloaded.`);
  };

  // Admin: Upload custom QR image file from device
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

  // Reset all stored bookings/transactions (verifies zero fake data)
  const handleClearAllStoredData = () => {
    setTickets([]);
    setPayments([]);
    setScanLogs([]);
    setEvents(DEFAULT_INDIAN_EVENTS);
    localStorage.removeItem(STORAGE_KEY);
    showToast('All Stored Data Cleared', 'Bookings, payments, and scan logs reset to zero.');
  };

  // =========================================================================
  // SMARTGATE QR SCANNER (Zero fake initial logs)
  // =========================================================================
  const [manualScanCode, setManualScanCode] = useState('');
  const [cameraOpen,setCameraOpen] = useState(false);
  const [scanFeedback, setScanFeedback] = useState(null);

  const handleVerifyGatePass = (rawSerial) => {
    const code = rawSerial.trim().toUpperCase();
    if (!code) return;

    const nowTime = new Date().toLocaleTimeString('en-IN', {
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
        attendee: 'UNREGISTERED SERIAL',
        event: 'NOT FOUND IN BOOKINGS',
        status: 'invalid',
        time: nowTime
      };
      setScanFeedback({
        status: 'invalid',
        code,
        message: 'INVALID SERIAL // NO REAL BOOKING FOUND',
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
        message: `DUPLICATE ENTRY // ALREADY SCANNED AT ${match.checkedInAt}`,
        time: nowTime
      });
      setScanLogs((prev) => [entry, ...prev]);
      return;
    }

    // Valid First-Time Entry
    setTickets((prev) =>
      prev.map((t) =>
        t.id === match.id ? { ...t, checkedIn: true, checkedInAt: nowTime } : t
      )
    );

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
      message: 'ENTRY VERIFIED // GATE UNLOCKED',
      time: nowTime
    });
    setScanLogs((prev) => [validEntry, ...prev]);
  };

  // Real-time Computed Admin Metrics (Strictly from actual bookings!)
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
  const realTotalTicketsBooked = useMemo(
    () =>
      tickets
        .filter((t) => t.status !== 'CANCELLED')
        .reduce((sum, t) => sum + Number(t.quantity || 1), 0),
    [tickets]
  );
  const realAvgOrderValue = useMemo(() => {
    const validCount = tickets.filter((t) => t.status !== 'CANCELLED').length;
    return validCount > 0 ? Math.round(realTotalRevenue / validCount) : 0;
  }, [realTotalRevenue, tickets]);
  const realCheckedInPasses = useMemo(
    () => tickets.filter((t) => t.checkedIn).length,
    [tickets]
  );
  const soldOutShowsCount = useMemo(
    () => events.filter((ev) => isEventSlotFull(ev)).length,
    [events]
  );

  // Chart & Table Data computed strictly from real bookings per concert
  const realChartData = useMemo(() => {
    return events.map((ev) => {
      const evTickets = tickets.filter((t) => t.eventId === ev.id && t.status !== 'CANCELLED');
      const rev = evTickets.reduce((acc, t) => acc + Number(t.amountPaid || 0), 0);
      const soldQty = evTickets.reduce((acc, t) => acc + Number(t.quantity || 1), 0);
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
  }, [events, tickets]);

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

      <div role="note" className="bg-[#FFD629] text-[#101010] text-center px-4 py-2 text-xs font-bold">HACK-NOVA DEMO • Fictional event listings • No real payments • Use dummy details only • Data stays in this browser</div>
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
                Don&apos;t just attend. Be part of it. • SyntaxX Live
              </p>
            </div>
          </button>

          {/* Navigation Switcher */}
          <nav className="flex items-center bg-[#1C1C1C] p-1 rounded-full border border-white/10 overflow-x-auto max-w-full">
            {[
              { id: 'landing', label: 'India Tours', icon: Sparkles },
              { id: 'participant', label: 'My Wallet', icon: Ticket, count: tickets.length },
              { id: 'scanner', label: 'SmartGate', icon: QrCode },
              { id: 'admin', label: 'Admin Access', icon: Lock }
            ].map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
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
          {/* Asymmetric Hero */}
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
                      INDIA STADIUM TOURS &amp; CAMPUS ARENAS • SYNTAXX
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
                    Official digital ticketing for India&apos;s biggest stadium concerts, comedy
                    arenas, and university festivals — from Diljit Dosanjh, Karan Aujla &amp;
                    Arijit Singh to Dr. Satinder Sartaaj live at Lovely Professional University.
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
                      onClick={() => setActiveView('admin')}
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#1C1C1C] hover:bg-white/10 text-white border border-white/15 font-bold text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      <Lock className="w-4 h-4 text-[#FFD629]" />
                      Admin Portal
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

                    {/* Interactive Spotlight Pills */}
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
                  <span>KARAN AUJLA P-POP TOUR</span>
                  <span>•</span>
                  <span>SAMAY RAINA UNFILTERED</span>
                  <span>•</span>
                  <span>ARIJIT SINGH STADIUM TOUR</span>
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

              {/* Search & Category Filter */}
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
                        <div className="text-[11px] font-mono uppercase text-[#A3A3A3] mb-1">
                          {ev.time} • {ev.city}
                        </div>
                        <h3
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          className="text-xl font-bold text-white mb-2 group-hover:text-[#FFD629] transition-colors"
                        >
                          {ev.title}
                        </h3>
                        <p className="text-xs text-[#A3A3A3] leading-relaxed mb-4">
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
          VIEW 2: PARTICIPANT DIGITAL TICKET WALLET (Zero Fake Passes!)
         ===================================================================== */}
      {activeView === 'participant' && (
        <main className="flex-1 bg-[#F4F4F0] text-[#101010] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#737373]">
                  REAL BOOKED PASSES • ZERO FAKE DATA
                </span>
                <h1
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101010] mt-1"
                >
                  My Digital Ticket Wallet ({tickets.length})
                </h1>
              </div>

              <button
                onClick={() => setActiveView('landing')}
                className="px-5 py-3 rounded-full bg-[#101010] hover:bg-[#FFD629] text-white hover:text-[#101010] text-xs font-extrabold uppercase tracking-wider transition-colors self-start cursor-pointer"
              >
                + Book Another Show
              </button>
            </div>

            {tickets.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-[#E5E5E5] max-w-2xl mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-[#101010] text-[#FFD629] flex items-center justify-center mx-auto mb-4">
                  <Ticket className="w-7 h-7" />
                </div>
                <h2
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-2xl font-bold text-[#101010]"
                >
                  No Tickets Booked Yet
                </h2>
                <p className="text-sm text-[#737373] mt-2 mb-6 max-w-md mx-auto">
                  Your wallet is 100% clean with zero pre-stored fake tickets. Book any concert
                  (Diljit Dosanjh, Karan Aujla, Arijit Singh, Samay Raina, or Satinder Sartaaj at
                  LPU) via our demo checkout to mint your pass here.
                </p>
                <button
                  onClick={() => setActiveView('landing')}
                  className="px-6 py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Explore Shows &amp; Book Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tickets.map((t) => (
                  <DigitalPassCard
                    key={t.id}
                    ticket={t}
                    cutoutColor="#F4F4F0"
                    onDownload={handleDownloadPass}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 3: SMARTGATE QR SCANNER (Validates Real Booked Passes)
         ===================================================================== */}
      {activeView === 'scanner' && (
        <main className="flex-1 bg-[#101010] text-white py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD629] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  SMARTGATE OPTICAL TERMINAL
                </div>
                <h1
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-3xl sm:text-4xl font-bold tracking-tight"
                >
                  Gate Pass Verification
                </h1>
              </div>

              <div className="text-xs font-mono bg-[#1C1C1C] px-4 py-2.5 rounded-full border border-white/10">
                ACTIVE REAL PASSES IN REGISTRY: <span className="text-[#FFD629] font-bold">{tickets.length}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Scanner Frame & Manual Verification */}
              <div className="lg:col-span-6 bg-[#1C1C1C] rounded-3xl p-6 border border-white/15">
                <div className="relative aspect-square max-w-sm mx-auto rounded-2xl bg-[#0A0A0A] overflow-hidden border border-white/10 flex items-center justify-center">
                  <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                    <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-[#FFD629] rounded-tl-xl" />
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-[#FFD629] rounded-tr-xl" />
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-[#FFD629] rounded-bl-xl" />
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-[#FFD629] rounded-br-xl" />
                    <div className="animate-laser absolute left-2 right-2 h-0.5 bg-[#FFD629] shadow-[0_0_12px_#FFD629]" />
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
                      <QrCode className="w-12 h-12 text-white/25 mb-2" />
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#A3A3A3]">
                        SCAN EVENTNEXUS PASS QR
                      </span>
                    </div>
                  </div>
                </div>

                <button type="button" className="mt-4 px-4 py-2 rounded-xl bg-[#FFD629] text-black font-bold" onClick={()=>setCameraOpen(v=>!v)}>{cameraOpen ? 'Close camera' : 'Scan with camera'}</button>
                {cameraOpen && <CameraScanner onScan={(code)=>{setCameraOpen(false);setManualScanCode(code);handleVerifyGatePass(code);}} />}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleVerifyGatePass(manualScanCode);
                  }}
                  className="mt-6"
                >
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3] mb-2">
                    Enter Pass Serial (e.g., ENX-123456)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={manualScanCode}
                      onChange={(e) => setManualScanCode(e.target.value)}
                      placeholder="ENX-XXXXXX"
                      className="flex-1 px-4 py-3 rounded-xl bg-[#101010] border border-white/15 text-sm font-mono text-white placeholder-[#737373] focus:outline-none focus:border-[#FFD629]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-3 rounded-xl bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                    >
                      Verify
                    </button>
                  </div>

                  {tickets.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] text-[#737373]">Booked passes:</span>
                      {tickets.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setManualScanCode(t.id);
                            handleVerifyGatePass(t.id);
                          }}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#101010] border border-white/15 hover:border-[#FFD629] text-[#FFD629] cursor-pointer"
                        >
                          {t.id} {t.checkedIn ? '(Scanned)' : ''}
                        </button>
                      ))}
                    </div>
                  )}
                </form>
              </div>

              {/* Verification Status & Real Scan Logs */}
              <div className="lg:col-span-6 space-y-6">
                {scanFeedback ? (
                  <div
                    className={`rounded-3xl p-6 border-2 bg-[#101010] ${
                      scanFeedback.status === 'valid' ? 'border-[#22C55E]' : 'border-[#EF4444]'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      {scanFeedback.status === 'valid' ? (
                        <CheckCircle2 className="w-8 h-8 text-[#22C55E]" />
                      ) : (
                        <XCircle className="w-8 h-8 text-[#EF4444]" />
                      )}
                      <div>
                        <div
                          className={`text-xs font-mono font-extrabold uppercase ${
                            scanFeedback.status === 'valid' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                          }`}
                        >
                          {scanFeedback.message}
                        </div>
                        <div className="text-xl font-bold text-white">
                          {scanFeedback.ticket ? scanFeedback.ticket.attendeeName : scanFeedback.code}
                        </div>
                      </div>
                    </div>

                    {scanFeedback.ticket && (
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
                        <div>
                          <span className="text-[#737373] block">SHOW</span>
                          <span className="font-bold text-white">{scanFeedback.ticket.eventTitle}</span>
                        </div>
                        <div>
                          <span className="text-[#737373] block">PAYER &amp; UTR</span>
                          <span className="font-mono text-[#FFD629]">
                            {scanFeedback.ticket.payerName} ({scanFeedback.ticket.utr})
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#1C1C1C] rounded-3xl p-8 border border-white/10 text-center">
                    <ScanLine className="w-10 h-10 text-[#FFD629] mx-auto mb-2" />
                    <h3 className="font-bold text-base">Ready to Scan Real Booked Passes</h3>
                    <p className="text-xs text-[#A3A3A3] mt-1">
                      Book a ticket first, then enter or click its pass serial here to verify entry.
                    </p>
                  </div>
                )}

                <div className="bg-[#1C1C1C] rounded-3xl p-6 border border-white/10">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-white mb-4">
                    Live Gate Scan Log ({scanLogs.length})
                  </h3>
                  {scanLogs.length === 0 ? (
                    <p className="text-xs text-[#737373]">No gate scans recorded yet.</p>
                  ) : (
                    <div className="space-y-2.5 max-h-72 overflow-y-auto">
                      {scanLogs.map((log) => (
                        <div
                          key={log.id}
                          className="p-3 rounded-xl bg-[#101010] border border-white/10 flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="font-bold text-white">{log.attendee}</span>{' '}
                            <span className="font-mono text-[#FFD629]">({log.code})</span>
                            <div className="text-[11px] text-[#737373]">{log.event}</div>
                          </div>
                          <span
                            className={`font-mono text-[11px] font-bold ${
                              log.status === 'valid' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                            }`}
                          >
                            {log.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* =====================================================================
          VIEW 4: PASSWORD-PROTECTED ADMIN COMMAND CENTER (`syntaxx-demo`)
         ===================================================================== */}
      {activeView === 'admin' && (
        <>
          {!isAdminAuthenticated ? (
            /* ADMIN PASSWORD GATE */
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
                  RESTRICTED ACCESS • SYNTAXX ADMIN
                </span>
                <h1
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-3xl font-bold text-white mt-1 mb-2"
                >
                  Demo Admin Access (not secure authentication)
                </h1>
                <p className="text-xs text-[#A3A3A3] mb-6">
                  Enter the public demo access code (syntaxx-demo) to manage concerts, inspect simulated payment
                  records, and configure your payment QR code.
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
                    Unlock Admin Command Center
                  </button>
                </form>
              </motion.div>
            </main>
          ) : (
            /* UNLOCKED HYBRID BLACK + IVORY ADMIN DASHBOARD */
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
                    { id: 'concerts', label: 'Concert Editor & Slots', icon: Edit3 },
                    { id: 'campaigns', label: 'Sales & Promo Offers', icon: Tag },
                    { id: 'overview', label: 'Live Sales Analytics', icon: TrendingUp },
                    { id: 'bookings', label: 'Bookings & UPI Ledger', icon: CreditCard },
                    { id: 'qr-settings', label: 'My Payment QR & Timer', icon: QrCode }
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
                    onClick={() => setIsAdminAuthenticated(false)}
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
                        100% REAL-TIME LEDGER • FULL ADMIN CONTROL
                      </span>
                      <h1
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101010]"
                      >
                        {adminTab === 'concerts' && 'Full Concert Editor & Slot Manager'}
                        {adminTab === 'campaigns' && 'Summer Sale, Black Friday & Pricing'}
                        {adminTab === 'overview' && 'Real-Time Sales Data & Revenue'}
                        {adminTab === 'bookings' && 'Verified Bookings & Payment Details'}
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

                  {/* REAL KPI CARDS (Strictly ₹0 and 0 until real user checkout) */}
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
                          Real Tickets Sold
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#101010] text-[#FFD629] flex items-center justify-center">
                          <Ticket className="w-4 h-4" />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl font-bold text-[#101010]"
                      >
                        {realTotalTicketsBooked}
                      </div>
                      <div className="text-xs text-[#737373] mt-1">
                        {payments.length} demo orders
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-[#737373]">
                          Concerts &amp; Sold Out
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#FFD629] text-[#101010] flex items-center justify-center">
                          <Layers className="w-4 h-4" />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        className="text-3xl font-bold text-[#101010]"
                      >
                        {events.length}{' '}
                        <span className="text-sm font-mono font-bold text-[#EF4444]">
                          ({soldOutShowsCount} Full)
                        </span>
                      </div>
                      <div className="text-xs text-[#737373] mt-1">
                        {merchantConfig.activeGlobalCampaign || 'Standard Pricing Active'}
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
                        Verified at venue gate
                      </div>
                    </div>
                  </div>

                  {/* ADMIN TAB: SALES & PROMOTIONAL CAMPAIGNS (SUMMER SALE, BLACK FRIDAY, ETC.) */}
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

                        {/* One-Click Seasonal Presets */}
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

                        {/* Custom Campaign Generator */}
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

                      {/* Per-Concert Quick Price & Discount Control Table */}
                      <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                        <div className="p-5 border-b border-[#E5E5E5]">
                          <h3 className="font-bold text-base text-[#101010]">
                            Individual Concert Pricing &amp; Offer Tags
                          </h3>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                <th className="py-3.5 px-5">Concert</th>
                                <th className="py-3.5 px-5">Base Price</th>
                                <th className="py-3.5 px-5">Active Selling Price</th>
                                <th className="py-3.5 px-5">Active Badge</th>
                                <th className="py-3.5 px-5">Edit Price / Offer</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E5E5] text-xs">
                              {events.map((ev) => (
                                <tr key={ev.id}>
                                  <td className="py-4 px-5 font-bold text-[#101010]">{ev.title}</td>
                                  <td className="py-4 px-5 font-mono text-[#737373]">
                                    {formatINR(ev.originalPrice || ev.price)}
                                  </td>
                                  <td className="py-4 px-5 font-extrabold text-[#101010] text-sm">
                                    {formatINR(ev.price)}
                                  </td>
                                  <td className="py-4 px-5">
                                    {ev.saleTag ? (
                                      <span className="px-2.5 py-1 rounded-full bg-[#FFD629] text-[#101010] font-extrabold text-[10px]">
                                        {ev.saleTag}
                                      </span>
                                    ) : (
                                      <span className="text-[#737373]">None</span>
                                    )}
                                  </td>
                                  <td className="py-4 px-5">
                                    <button
                                      onClick={() => setEditingConcert({ ...ev })}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#101010] hover:bg-[#FFD629] text-white hover:text-[#101010] font-bold transition-colors cursor-pointer"
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                      Edit Price &amp; Tag
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ADMIN TAB: REAL SALES DATA & REVENUE ANALYTICS */}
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
                            Simulated revenue from demo bookings only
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
                                <CrispQRMatrix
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
                              <span className="text-[11px] font-mono text-[#737373]">
                                Timer: {Math.floor((merchantConfig.paymentTimeoutSeconds || 300) / 60)} min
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

                      {/* Show-by-Show Real Sales Breakdown Table */}
                      <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                        <div className="p-5 border-b border-[#E5E5E5] flex items-center justify-between">
                          <div>
                            <h3 className="font-bold text-base text-[#101010]">
                              Show-Wise Real Sales Performance Table
                            </h3>
                            <p className="text-xs text-[#737373]">
                              Tracks verified tickets sold, live price, seat occupancy, and net INR
                              revenue per concert.
                            </p>
                          </div>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                <th className="py-3.5 px-5">Concert</th>
                                <th className="py-3.5 px-5">Ticket Price</th>
                                <th className="py-3.5 px-5">Verified Sold</th>
                                <th className="py-3.5 px-5">Slot Occupancy</th>
                                <th className="py-3.5 px-5">Real Revenue</th>
                                <th className="py-3.5 px-5">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E5E5] text-xs">
                              {realChartData.map((row) => (
                                <tr key={row.id}>
                                  <td className="py-3.5 px-5 font-bold text-[#101010]">
                                    {row.fullTitle}
                                  </td>
                                  <td className="py-3.5 px-5 font-mono font-bold">
                                    {formatINR(row.currentPrice)}
                                  </td>
                                  <td className="py-3.5 px-5 font-mono font-bold">
                                    {row.bookings} pass(es)
                                  </td>
                                  <td className="py-3.5 px-5 font-mono">
                                    {row.displayedBooked} / {row.capacity}
                                  </td>
                                  <td className="py-3.5 px-5 font-extrabold text-[#101010]">
                                    {formatINR(row.revenue)}
                                  </td>
                                  <td className="py-3.5 px-5">
                                    <span
                                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                                        row.slotStatus === 'SOLD_OUT'
                                          ? 'bg-[#EF4444]/15 text-[#EF4444]'
                                          : 'bg-[#22C55E]/15 text-[#22C55E]'
                                      }`}
                                    >
                                      {row.slotStatus === 'SOLD_OUT' ? 'SLOT FULL' : 'ACTIVE'}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ADMIN TAB: FULL CONCERT EDITOR & SLOT CONTROLS */}
                  {adminTab === 'concerts' && (
                    <div className="space-y-8">
                      {/* Existing Shows Table with Full Edit, Slot Full Toggle, Seat Controls, Duplicate, Delete */}
                      <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                        <div className="p-5 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-base text-[#101010]">
                              All Concerts &amp; Campus Shows ({events.length})
                            </h3>
                            <p className="text-xs text-[#737373]">
                              Click &ldquo;Full Edit&rdquo; to change title, price, image, venue,
                              capacity, or toggle &ldquo;Slot Full / Sold Out&rdquo; instantly.
                            </p>
                          </div>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                <th className="py-3.5 px-4">Show &amp; Venue</th>
                                <th className="py-3.5 px-4">Price &amp; Offer</th>
                                <th className="py-3.5 px-4">Slots &amp; Quick Adjust</th>
                                <th className="py-3.5 px-4">Booking Status</th>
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
                                          <div className="text-[11px] font-mono text-[#737373]">
                                            {ev.date} • {ev.time}
                                          </div>
                                        </div>
                                      </div>
                                    </td>

                                    <td className="py-4 px-4">
                                      <div className="font-extrabold text-[#101010] text-sm">
                                        {formatINR(ev.price)}
                                      </div>
                                      {ev.originalPrice > ev.price && (
                                        <div className="text-[11px] line-through text-[#737373] font-mono">
                                          {formatINR(ev.originalPrice)}
                                        </div>
                                      )}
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
                                        title="Click to cycle Open / Filling Fast / Slot Full"
                                        className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                                          slotFull
                                            ? 'bg-[#EF4444] text-white'
                                            : ev.slotStatus === 'FILLING_FAST'
                                            ? 'bg-[#FFD629] text-[#101010]'
                                            : 'bg-[#22C55E]/15 text-[#22C55E] hover:bg-[#22C55E] hover:text-white'
                                        }`}
                                      >
                                        {slotFull
                                          ? 'SLOT FULL (CLICK TO REOPEN)'
                                          : ev.slotStatus === 'FILLING_FAST'
                                          ? 'FILLING FAST'
                                          : 'OPEN • AVAILABLE'}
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
                                          title="Duplicate Show"
                                          className="p-1.5 rounded-lg bg-[#F4F4F0] hover:bg-[#101010] text-[#101010] hover:text-white border border-[#E5E5E5] transition-colors cursor-pointer"
                                        >
                                          <Copy className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleDeleteConcert(ev.id)}
                                          title="Delete Show"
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
                              Category &amp; Initial Slot Status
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
                                value={newConcert.price}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, price: e.target.value })
                                }
                                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-[#737373] mb-1.5">
                                Capacity
                              </label>
                              <input
                                type="number"
                                value={newConcert.capacity}
                                onChange={(e) =>
                                  setNewConcert({ ...newConcert, capacity: e.target.value })
                                }
                                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F4F4F0] border border-[#E5E5E5] text-xs font-semibold"
                              />
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="mt-5 px-6 py-3 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                        >
                          Publish Concert Live
                        </button>
                      </form>
                    </div>
                  )}

                  {/* ADMIN TAB 3: REAL BOOKINGS & UPI PAYMENT LEDGER */}
                  {adminTab === 'bookings' && (
                    <div className="bg-white rounded-3xl border border-[#E5E5E5] overflow-hidden">
                      <div className="p-5 border-b border-[#E5E5E5] flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-base text-[#101010]">
                            Demo Bookings &amp; Simulated Transactions ({tickets.length})
                          </h3>
                          <p className="text-xs text-[#737373]">
                            Every row below is a real booking with payer name, UTR ID, and exact IST
                            timestamp.
                          </p>
                        </div>
                      </div>

                      {tickets.length === 0 ? (
                        <div className="p-12 text-center">
                          <p className="text-sm font-bold text-[#101010]">
                            No Bookings Recorded Yet
                          </p>
                          <p className="text-xs text-[#737373] mt-1">
                            Zero fake details are stored. Book a ticket on the India Tours page to
                            see live payment details appear here.
                          </p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F4F4F0] text-[11px] font-mono uppercase text-[#737373] border-b border-[#E5E5E5]">
                                <th className="py-3.5 px-4">Pass Serial</th>
                                <th className="py-3.5 px-4">Attendee &amp; Payer Name</th>
                                <th className="py-3.5 px-4">Concert</th>
                                <th className="py-3.5 px-4">UPI UTR &amp; Timing</th>
                                <th className="py-3.5 px-4">Amount</th>
                                <th className="py-3.5 px-4">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E5E5] text-xs">
                              {tickets.map((t) => (
                                <tr key={t.id}>
                                  <td className="py-4 px-4 font-mono font-extrabold text-[#101010]">
                                    {t.id}
                                  </td>
                                  <td className="py-4 px-4">
                                    <div className="font-bold text-[#101010]">
                                      Attendee: {t.attendeeName}
                                    </div>
                                    <div className="text-[#737373]">
                                      Paid by: <span className="font-semibold">{t.payerName}</span>
                                    </div>
                                  </td>
                                  <td className="py-4 px-4">
                                    <div className="font-bold text-[#101010]">{t.eventTitle}</div>
                                    <div className="text-[#737373]">
                                      {t.quantity}x {t.tierLabel}
                                    </div>
                                  </td>
                                  <td className="py-4 px-4 font-mono">
                                    <div className="font-bold text-[#101010]">UTR: {t.utr}</div>
                                    <div className="text-[11px] text-[#737373]">{t.paidTimestamp}</div>
                                  </td>
                                  <td className="py-4 px-4 font-extrabold text-[#101010]">
                                    {formatINR(t.amountPaid)}
                                  </td>
                                  <td className="py-4 px-4">
                                    <button
                                      onClick={() => handleToggleTicketStatus(t.id)}
                                      className={`px-3 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${
                                        t.status === 'VALID'
                                          ? 'bg-[#22C55E]/15 text-[#22C55E]'
                                          : 'bg-[#EF4444]/15 text-[#EF4444]'
                                      }`}
                                    >
                                      {t.status} (Toggle)
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ADMIN TAB 4: CUSTOMIZE UPI QR CODE FOR PAYMENT GATEWAY */}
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
                            Upload Custom QR Image (Optional — overrides auto-generated UPI QR)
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
                            <CrispQRMatrix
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
                            This preview is for demonstration only whenever any participant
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

                {/* Pricing & Promotional Sale Tag Box */}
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

                {/* Slot Status & Capacity Controls */}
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
          UPI QR PAYMENT GATEWAY MODAL (WITH LIVE COUNTDOWN TIMER & PAYER NAME)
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
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FFD629] text-[#101010] text-xs font-extrabold uppercase">
                    DEMO PAYMENT SIMULATOR
                  </span>
                  <span className="text-xs font-mono text-[#A3A3A3]">
                    STEP {checkoutStep}/2
                  </span>
                </div>
                <button
                  onClick={() => setCheckoutEvent(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-xl sm:text-2xl font-bold text-white mb-1"
              >
                {checkoutEvent.title}
              </h3>
              <p className="text-xs text-[#A3A3A3] mb-6">
                {checkoutEvent.date} • {checkoutEvent.time} • {checkoutEvent.venue}
              </p>

              {/* STEP 1: ATTENDEE & PASS TIER SELECTION */}
              {checkoutStep === 1 && (
                <form onSubmit={proceedToUpiQr} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#A3A3A3] mb-1.5">
                      Attendee Full Name (Printed on Pass) *
                    </label>
                    <input
                      type="text"
                      required
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      placeholder="Enter full name..."
                      className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-[#FFD629]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#A3A3A3] mb-1.5">
                      Mobile / Email for Digital Pass
                    </label>
                    <input
                      type="text"
                      value={attendeeContact}
                      onChange={(e) => setAttendeeContact(e.target.value)}
                      placeholder="+91 98XXX XXXXX or email"
                      className="w-full px-4 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FFD629]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {TICKET_TIERS.map((tier) => {
                      const tierPrice = Math.round(checkoutEvent.price * tier.multiplier);
                      const active = selectedTierId === tier.id;
                      return (
                        <button
                          type="button"
                          key={tier.id}
                          onClick={() => setSelectedTierId(tier.id)}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-[#FFD629] text-[#101010] border-[#FFD629]'
                              : 'bg-[#1C1C1C] text-white border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="text-[11px] font-extrabold uppercase">{tier.label}</div>
                          <div className="text-base font-extrabold mt-1">
                            {formatINR(tierPrice)}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1C1C1C] border border-white/10">
                    <div>
                      <span className="text-xs text-[#A3A3A3] block">Ticket Quantity</span>
                      <div className="flex items-center gap-2 mt-1">
                        {[1, 2, 3, 4].map((q) => (
                          <button
                            type="button"
                            key={q}
                            onClick={() => setTicketQty(q)}
                            className={`w-8 h-8 rounded-lg text-xs font-extrabold cursor-pointer ${
                              ticketQty === q
                                ? 'bg-[#FFD629] text-[#101010]'
                                : 'bg-[#101010] text-white border border-white/15'
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-[#A3A3A3] block">Total Payable</span>
                      <span className="text-2xl font-extrabold text-[#FFD629]">
                        {formatINR(payableAmount)}
                      </span>
                    </div>
                  </div>

                  {paymentError && (
                    <p className="text-xs text-[#EF4444] font-semibold">{paymentError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] font-extrabold text-sm uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Proceed to Demo Checkout →
                  </button>
                </form>
              )}

              {/* STEP 2: SCAN UPI QR + LIVE COUNTDOWN TIMER + PAYER NAME */}
              {checkoutStep === 2 && (
                <form onSubmit={handleConfirmUpiPayment} className="space-y-4">
                  {/* Live Payment Countdown Banner */}
                  <div
                    className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                      secondsRemaining > 60
                        ? 'bg-[#1C1C1C] border-[#FFD629]/40 text-white'
                        : 'bg-[#EF4444]/15 border-[#EF4444] text-[#EF4444]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <Timer className="w-4 h-4 text-[#FFD629]" />
                      <span>Demo Session Expires In:</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-extrabold text-[#FFD629]">
                        {formatCountdown(secondsRemaining)}
                      </span>
                      {secondsRemaining === 0 && (
                        <button
                          type="button"
                          onClick={() => setSecondsRemaining(300)}
                          className="px-2.5 py-1 rounded bg-[#FFD629] text-[#101010] text-[10px] font-extrabold uppercase cursor-pointer"
                        >
                          Restart Timer
                        </button>
                      )}
                    </div>
                  </div>

                  {/* QR Code & Merchant Info Box */}
                  <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center gap-5">
                    <div className="shrink-0">
                      <CrispQRMatrix payload="EVENTNEXUS DEMO ONLY - NO PAYMENT" size={124} label="DEMO QR — DO NOT PAY" />
                    </div>

                    <div className="text-center sm:text-left space-y-1.5 flex-1">
                      <div className="text-[11px] font-mono uppercase text-[#FFD629]">
                        DEMO MERCHANT: {merchantConfig.merchantName}
                      </div>
                      <div className="text-2xl font-extrabold text-white">
                        {formatINR(payableAmount)}
                      </div>
                      <div className="text-xs font-mono text-[#A3A3A3]">
                        Demo UPI ID: <span className="text-white">{merchantConfig.upiId}</span>
                      </div>
                      <div className="text-[11px] text-[#737373]">
                        Session Initiated: {paymentStartedAt}
                      </div>
                    </div>
                  </div>

                  {/* Payer Name & UTR Verification Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1">
                        Payer Name (Account Holder) *
                      </label>
                      <input
                        type="text"
                        required
                        value={payerName}
                        onChange={(e) => setPayerName(e.target.value)}
                        placeholder="Dummy payer name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-bold text-white focus:outline-none focus:border-[#FFD629]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#A3A3A3] mb-1">
                        Demo transaction reference *
                      </label>
                      <input
                        type="text"
                        required
                        value={utrNumber}
                        onChange={(e) => setUtrNumber(e.target.value)}
                        placeholder="DEMO123456 (dummy reference)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C1C] border border-white/15 text-xs font-mono text-white focus:outline-none focus:border-[#FFD629]"
                      />
                    </div>
                  </div>

                  {paymentError && (
                    <p className="text-xs text-[#EF4444] font-semibold">{paymentError}</p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep(1)}
                      className="px-4 py-3.5 rounded-full bg-[#1C1C1C] text-[#A3A3A3] hover:text-white text-xs font-bold cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 rounded-full bg-[#FFD629] hover:bg-[#F5C400] text-[#101010] font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Simulate Payment &amp; Issue Pass
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
            Don&apos;t just attend. Be part of it. • Zero Fake Bookings • Demo Checkout &amp; SmartGate
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold text-[#A3A3A3]">
            <button onClick={() => setActiveView('landing')} className="hover:text-[#FFD629] cursor-pointer">
              India Tours
            </button>
            <button onClick={() => setActiveView('participant')} className="hover:text-[#FFD629] cursor-pointer">
              Wallet ({tickets.length})
            </button>
            <button onClick={() => setActiveView('scanner')} className="hover:text-[#FFD629] cursor-pointer">
              SmartGate
            </button>
            <button onClick={() => setActiveView('admin')} className="hover:text-[#FFD629] cursor-pointer">
              Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}