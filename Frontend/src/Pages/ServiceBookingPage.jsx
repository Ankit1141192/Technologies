import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Navigation,
  ArrowLeftRight,
  Clock,
  Search,
  Star,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  ChevronRight,
  X,
  ArrowRight,
  Sparkles,
  Calendar,
  Truck,
} from 'lucide-react';
import { SERVICE_DETAILS, SERVICE_LIST } from '../data/Data';
import goodsPhoto from '../assets/GoodsPhoto.png';
import proPhoto from '../assets/proPhoto.png';
import ridePhoto from '../assets/ridePhoto.png';

const PHOTOS = {
  goods: goodsPhoto,
  professional: proPhoto,
  passenger: ridePhoto,
};

const TIMING_OPTIONS = [
  { value: 'now', en: 'Immediate (Now)', hi: 'तुरंत (अभी)' },
  { value: 'today-morning', en: 'Today Morning (6–11 AM)', hi: 'आज सुबह (6–11 बजे)' },
  { value: 'today-evening', en: 'Today Evening (4–8 PM)', hi: 'आज शाम (4–8 बजे)' },
  { value: 'tomorrow', en: 'Tomorrow', hi: 'कल' },
  { value: 'custom', en: 'Pick date & time', hi: 'तारीख और समय चुनें' },
];

const estimateDistance = (from, to, quickRoutes) => {
  const f = from.trim().toLowerCase();
  const t = to.trim().toLowerCase();
  if (!f || !t) return null;
  const preset = quickRoutes.find(
    (r) =>
      r.from.toLowerCase() === f &&
      r.to.toLowerCase() === t &&
      typeof r.distKm === 'number'
  );
  if (preset) return preset.distKm;
  // Deterministic lightweight estimate based on route string length for demo UX
  const hash = (f + '|' + t)
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return 10 + (hash % 36);
};

const ServiceBookingPage = ({ serviceKey = 'goods', lang = 'en' }) => {
  const isHi = lang === 'hi';
  const service = SERVICE_DETAILS[serviceKey] || SERVICE_DETAILS.goods;
  const [searchParams, setSearchParams] = useSearchParams();

  const [from, setFrom] = useState(searchParams.get('from') || '');
  const [to, setTo] = useState(searchParams.get('to') || '');
  const [timing, setTiming] = useState(searchParams.get('timing') || 'now');
  const [customDateTime, setCustomDateTime] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [searchedRoute, setSearchedRoute] = useState(() => {
    const qFrom = searchParams.get('from');
    const qTo = searchParams.get('to');
    if (qFrom || qTo) {
      return {
        from: qFrom || '',
        to: qTo || '',
        timing: searchParams.get('timing') || 'now',
        customDateTime: '',
      };
    }
    return null;
  });
  const [swapSpin, setSwapSpin] = useState(false);

  // Booking drawer/modal state
  const [selectedItem, setSelectedItem] = useState(() => {
    const qSelected = searchParams.get('selected');
    return qSelected ? service.items.find((i) => i.id === qSelected) || null : null;
  });
  const [packets, setPackets] = useState(5);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingNotes, setBookingNotes] = useState('');
  const [confirmedRef, setConfirmedRef] = useState(null);

  const distanceKm = useMemo(() => {
    if (service.mode !== 'route' || !searchedRoute) return null;
    return estimateDistance(
      searchedRoute.from,
      searchedRoute.to,
      service.quickRoutes
    );
  }, [service.mode, service.quickRoutes, searchedRoute]);

  const timingLabel = useMemo(() => {
    const tValue = searchedRoute?.timing || timing;
    if (tValue === 'custom' && (searchedRoute?.customDateTime || customDateTime)) {
      return new Date(
        searchedRoute?.customDateTime || customDateTime
      ).toLocaleString(isHi ? 'hi-IN' : 'en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    }
    const found = TIMING_OPTIONS.find((o) => o.value === tValue);
    return found ? (isHi ? found.hi : found.en) : TIMING_OPTIONS[0].en;
  }, [searchedRoute, timing, customDateTime, isHi]);

  const sortedItems = useMemo(() => {
    const list = [...service.items];
    if (sortBy === 'price-low') {
      return list.sort((a, b) => {
        if (a.rate == null && b.rate == null) return 0;
        if (a.rate == null) return 1;
        if (b.rate == null) return -1;
        return a.rate - b.rate;
      });
    }
    if (sortBy === 'rating') {
      return list.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    return list;
  }, [service.items, sortBy]);

  const handleSwap = () => {
    setSwapSpin(true);
    setFrom(to);
    setTo(from);
    setTimeout(() => setSwapSpin(false), 320);
  };

  const runSearch = (nextFrom = from, nextTo = to, nextTiming = timing) => {
    const cleanFrom = nextFrom.trim();
    const cleanTo = nextTo.trim();
    const params = {};
    if (cleanFrom) params.from = cleanFrom;
    if (cleanTo) params.to = cleanTo;
    if (nextTiming && nextTiming !== 'now') params.timing = nextTiming;
    setSearchParams(params, { replace: true });
    setSearchedRoute({
      from: cleanFrom,
      to: cleanTo,
      timing: nextTiming,
      customDateTime,
    });
    document
      .getElementById('available-results')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch();
  };

  const handleQuickRoute = (route) => {
    setFrom(route.from);
    setTo(route.to);
    runSearch(route.from, route.to, timing);
  };

  const openBooking = (item) => {
    setConfirmedRef(null);
    setSelectedItem(item);
  };

  const closeBooking = () => {
    setSelectedItem(null);
    setConfirmedRef(null);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const refId = `HGHS-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef({
      id: refId,
      item: selectedItem,
      from: from.trim() || (isHi ? 'आपका गाँव' : 'Your village'),
      to: to.trim() || (isHi ? 'पुष्टि कॉल पर' : 'Confirm on call'),
      timing: timingLabel,
      name: customerName.trim(),
      phone: customerPhone.trim(),
    });
  };

  const getEstimatedText = (item) => {
    if (item.priceType === 'per_km' && distanceKm) {
      return `Est. ₹${(item.rate * distanceKm).toLocaleString('en-IN')} (~${distanceKm} km)`;
    }
    if (item.priceType === 'per_packet') {
      return `₹${(item.rate * 5).toLocaleString('en-IN')} for 5 packets`;
    }
    if (item.priceType === 'visit') {
      return isHi ? 'तय विज़िट शुल्क' : 'Fixed visit fee';
    }
    return isHi ? 'वजन व दूरी अनुसार' : 'Quote after details';
  };

  const otherServices = SERVICE_LIST.filter((s) => s.key !== service.key);

  return (
    <div className="bg-[#f2f5ee] min-h-screen pb-20">
      {/* Top Service Header Band */}
      <section className="relative bg-white border-b border-[#e3e8dc] overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: service.accentBg }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-10 sm:pt-10 sm:pb-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#58635c] mb-5"
          >
            <Link to="/" className="hover:text-[#0f3321] font-medium transition-colors">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9aa59d]" />
            <Link
              to="/services"
              className="hover:text-[#0f3321] font-medium transition-colors"
            >
              {isHi ? 'सेवाएं' : 'Services'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9aa59d]" />
            <span className="font-bold text-[#141c17]">
              {isHi ? service.shortLabelHi : service.shortLabel}
            </span>
          </nav>

          {/* Service Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-2.5 mb-7">
            {SERVICE_LIST.map((s) => {
              const active = s.key === service.key;
              return (
                <Link
                  key={s.key}
                  to={s.route}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                    active
                      ? `${s.pillActive} border-transparent`
                      : 'bg-[#f2f5ee] text-[#3f4a43] border-[#dce3d5] hover:bg-white hover:border-[#1d6f3d]/40'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: active ? 'currentColor' : s.accentText,
                    }}
                  />
                  {isHi ? s.shortLabelHi : s.shortLabel}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span
                lang="hi"
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs sm:text-sm font-extrabold mb-3"
                style={{
                  backgroundColor: service.accentBg,
                  color: service.accentText,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {service.hindiLabel} •{' '}
                {isHi ? service.shortLabelHi : service.shortLabel}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#141c17] tracking-tight leading-[1.12]">
                {isHi ? service.titleHi : service.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#4a554f] max-w-2xl leading-relaxed">
                {isHi ? service.subtitleHi : service.subtitle}
              </p>
            </div>

            <div className="hidden lg:block lg:col-span-4">
              <div className="relative h-44 rounded-tl-xl rounded-br-xl rounded-tr-[40px] rounded-bl-[40px] overflow-hidden shadow-lg border border-[#e3e8dc]">
                <img
                  src={PHOTOS[service.key]}
                  alt={isHi ? service.titleHi : service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#f0a500]" />
                    {isHi ? 'सत्यापित साथी' : 'Verified partners'}
                  </span>
                  <span className="bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {isHi ? 'तय किराया' : 'Upfront fares'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Route & Timing Search Panel (Matches Excalidraw Wireframe) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-5 sm:-mt-6 relative z-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[28px] border border-[#dce3d5] shadow-[0_20px_50px_-20px_rgba(15,46,31,0.18)] p-5 sm:p-7 lg:p-8"
        >
          {/* Connected From ⇄ To + Search Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            {/* From Input */}
            <div className="lg:col-span-4">
              <label
                htmlFor="route-from"
                className="flex items-center gap-1.5 text-xs font-bold text-[#141c17] mb-2"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#1d6f3d] ring-4 ring-[#d3ecdc]" />
                {isHi ? service.fromLabelHi : service.fromLabel}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#1d6f3d] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="route-from"
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder={
                    isHi ? service.fromPlaceholderHi : service.fromPlaceholder
                  }
                  className="w-full bg-[#f8faf6] hover:bg-white focus:bg-white border border-[#cfd8c8] focus:border-[#1d6f3d] rounded-2xl pl-10 pr-4 py-3.5 text-sm font-medium text-[#141c17] placeholder:text-[#7c8880] focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/20 transition-all"
                />
              </div>
            </div>

            {/* Connector & Swap Button */}
            <div className="lg:col-span-1 flex items-center justify-center lg:pb-1">
              {service.mode === 'route' ? (
                <button
                  type="button"
                  onClick={handleSwap}
                  title={isHi ? 'स्थान बदलें' : 'Swap From and To'}
                  aria-label={isHi ? 'स्थान बदलें' : 'Swap From and To'}
                  className="w-11 h-11 rounded-full bg-[#f2f5ee] hover:bg-[#e7ece1] border border-[#cfd8c8] flex items-center justify-center text-[#0f3321] shadow-sm cursor-pointer transition-all hover:scale-105"
                >
                  <ArrowLeftRight
                    className={`w-4 h-4 transition-transform duration-300 ${
                      swapSpin ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <div className="hidden lg:flex w-10 h-10 rounded-full bg-[#f2f5ee] border border-[#dce3d5] items-center justify-center text-[#1d6f3d]">
                  <ChevronRight className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* To / Work Input */}
            <div className="lg:col-span-4">
              <label
                htmlFor="route-to"
                className="flex items-center gap-1.5 text-xs font-bold text-[#141c17] mb-2"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#f0a500] ring-4 ring-[#fdebc1]" />
                {isHi ? service.toLabelHi : service.toLabel}
              </label>
              <div className="relative">
                <Navigation className="w-4 h-4 text-[#d99400] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="route-to"
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder={
                    isHi ? service.toPlaceholderHi : service.toPlaceholder
                  }
                  className="w-full bg-[#f8faf6] hover:bg-white focus:bg-white border border-[#cfd8c8] focus:border-[#f0a500] rounded-2xl pl-10 pr-4 py-3.5 text-sm font-medium text-[#141c17] placeholder:text-[#7c8880] focus:outline-none focus:ring-2 focus:ring-[#f0a500]/25 transition-all"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-3">
              <button
                type="submit"
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-[15px] shadow-md cursor-pointer transition-all hover:-translate-y-0.5 ${service.ctaStyle}`}
              >
                <Search className="w-4 h-4" />
                {isHi ? service.searchCtaHi : service.searchCta}
              </button>
            </div>
          </div>

          {/* Timing Row + Quick Popular Routes */}
          <div className="mt-5 pt-5 border-t border-[#e8ece2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="route-timing"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141c17]"
              >
                <Clock className="w-4 h-4 text-[#1d6f3d]" />
                {isHi ? service.timingLabelHi : service.timingLabel}:
              </label>
              <select
                id="route-timing"
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                className="bg-[#f8faf6] border border-[#cfd8c8] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#141c17] focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/20 cursor-pointer"
              >
                {TIMING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {isHi ? opt.hi : opt.en}
                  </option>
                ))}
              </select>

              {timing === 'custom' && (
                <div className="relative flex items-center">
                  <Calendar className="w-3.5 h-3.5 text-[#58635c] absolute left-3 pointer-events-none" />
                  <input
                    type="datetime-local"
                    value={customDateTime}
                    onChange={(e) => setCustomDateTime(e.target.value)}
                    className="bg-[#f8faf6] border border-[#cfd8c8] rounded-xl pl-8 pr-3 py-2 text-xs sm:text-sm font-medium text-[#141c17] focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/20"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#58635c]">
                {isHi ? 'लोकप्रिय:' : 'Popular:'}
              </span>
              {service.quickRoutes.slice(0, 3).map((r) => (
                <button
                  key={`${r.from}-${r.to}`}
                  type="button"
                  onClick={() => handleQuickRoute(r)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f2f5ee] hover:bg-[#e7ece1] border border-[#dce3d5] text-[#141c17] cursor-pointer transition-colors"
                >
                  {r.from} → {r.to}
                </button>
              ))}
            </div>
          </div>
        </form>
      </section>

      {/* Available to this Location Results Section */}
      <section
        id="available-results"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-10 sm:mt-12 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141c17] tracking-tight">
              {isHi ? service.availableHeadingHi : service.availableHeading}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#4a554f]">
              {searchedRoute ? (
                <>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0f3321] bg-[#d3ecdc]/70 px-3 py-1 rounded-full text-xs sm:text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    {searchedRoute.from || (isHi ? 'कोई भी गाँव' : 'Any village')}
                    {searchedRoute.to ? ` → ${searchedRoute.to}` : ''}
                  </span>
                  {distanceKm && (
                    <span className="text-xs font-bold text-[#141c17] bg-white border border-[#dce3d5] px-2.5 py-1 rounded-full">
                      ~{distanceKm} km
                    </span>
                  )}
                  <span className="text-xs font-semibold text-[#58635c] inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {timingLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFrom('');
                      setTo('');
                      setSearchedRoute(null);
                      setSearchParams({}, { replace: true });
                    }}
                    className="text-xs font-bold text-[#8a5a00] hover:underline ml-1 cursor-pointer"
                  >
                    {isHi ? 'हटाएं' : 'Clear'}
                  </button>
                </>
              ) : (
                <span>
                  {isHi
                    ? 'अनुमानित किराया और समय जानने के लिए ऊपर अपना रूट खोजें, या नीचे सीधे चुनें।'
                    : 'Enter your route above for trip estimates, or pick an option below to book directly.'}
                </span>
              )}
            </div>
          </div>

          {/* Sort Filter Pills */}
          <div className="inline-flex items-center gap-1.5 bg-white border border-[#dce3d5] rounded-full p-1 self-start md:self-auto">
            {[
              { id: 'recommended', en: 'Recommended', hi: 'सुझाए गए' },
              { id: 'price-low', en: 'Lowest fare', hi: 'कम किराया' },
              { id: 'rating', en: 'Top rated', hi: 'उच्च रेटिंग' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSortBy(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                  sortBy === tab.id
                    ? 'bg-[#0f3321] text-white'
                    : 'text-[#4a554f] hover:text-[#141c17]'
                }`}
              >
                {isHi ? tab.hi : tab.en}
              </button>
            ))}
          </div>
        </div>

        {/* Stacked Wide Professional Option Cards (Matches Excalidraw Wireframe) */}
        <div className="space-y-4">
          {sortedItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => openBooking(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBooking(item);
                  }
                }}
                className="group bg-white rounded-2xl sm:rounded-[24px] border border-[#dce3d5] hover:border-[#1d6f3d]/50 px-5 py-5 sm:px-7 sm:py-6 shadow-[0_8px_24px_-16px_rgba(15,46,31,0.16)] hover:shadow-[0_16px_38px_-16px_rgba(15,46,31,0.22)] transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                {/* Left: Icon + Name + Description + Meta */}
                <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-1 min-w-0">
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${service.iconBg} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.1} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#141c17] group-hover:text-[#0f3321] transition-colors">
                        {isHi ? item.nameHi : item.name}
                      </h3>
                      <span
                        className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: service.accentBg,
                          color: service.accentText,
                        }}
                      >
                        {isHi ? item.tagHi : item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#4a554f] leading-relaxed max-w-2xl">
                      {isHi ? item.descHi : item.desc}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#58635c]">
                      <span className="inline-flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-[#1d6f3d]" />
                        {isHi ? item.capacityHi : item.capacity}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#d99400]" />
                        {isHi ? `पहुँच: ${item.etaHi}` : `ETA: ${item.eta}`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#141c17]">
                        <Star className="w-3.5 h-3.5 text-[#f0a500] fill-[#f0a500]" />
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Rate + Estimate + Book Action */}
                <div className="flex flex-row md:flex-col lg:flex-row items-center justify-between md:items-end lg:items-center gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-[#edf1e8] shrink-0">
                  <div className="text-left md:text-right">
                    <div className="font-display text-2xl sm:text-[26px] font-extrabold text-[#141c17] leading-none">
                      {item.priceLabel}
                    </div>
                    <div className="mt-1.5 text-xs font-semibold text-[#1d6f3d]">
                      {getEstimatedText(item)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openBooking(item);
                    }}
                    className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-bold whitespace-nowrap cursor-pointer transition-all shadow-sm ${service.ctaStyle}`}
                  >
                    {isHi ? 'बुक करें' : 'Book now'}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Service Guarantee Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: ShieldCheck,
              title: isHi ? 'सत्यापित वाहन और साथी' : 'Verified partners & vehicles',
              desc: isHi
                ? 'सरकारी पहचान पत्र और गाँव संदर्भ जाँच के बाद ही जुड़ाव।'
                : 'Every partner passes ID and local village reference checks.',
            },
            {
              icon: Clock,
              title: isHi ? 'समय पर पिकअप और ट्रैकिंग' : 'On-time pickup & live updates',
              desc: isHi
                ? 'बुक करने से पहले पूरा किराया और पहुँचने का समय जानें।'
                : 'Clear fare and arrival window confirmed before dispatch.',
            },
            {
              icon: PhoneCall,
              title: isHi ? 'बिना स्मार्टफ़ोन के बुकिंग' : '24×7 phone booking desk',
              desc: isHi
                ? 'मदद या तुरंत बुकिंग के लिए 1800-200-4567 पर कॉल करें।'
                : 'Prefer a call? Dial 1800-200-4567 anytime in Hindi or English.',
            },
          ].map((perk) => {
            const PerkIcon = perk.icon;
            return (
              <div
                key={perk.title}
                className="bg-white rounded-2xl border border-[#e3e8dc] p-5 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f2f5ee] text-[#1d6f3d] flex items-center justify-center shrink-0">
                  <PerkIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#141c17]">
                    {perk.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#4a554f] leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore Other Services */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-display text-2xl font-extrabold text-[#141c17]">
              {isHi ? 'अन्य सेवाएं देखें' : 'Explore other services'}
            </h2>
            <Link
              to="/services"
              className="text-sm font-bold text-[#1d6f3d] hover:underline inline-flex items-center gap-1"
            >
              {isHi ? 'सभी सेवाएं' : 'View all services'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.key}
                to={other.route}
                className="group bg-white rounded-2xl border border-[#dce3d5] hover:border-[#1d6f3d]/40 p-5 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={PHOTOS[other.key]}
                    alt=""
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: other.accentBg,
                        color: other.accentText,
                      }}
                    >
                      {other.hindiLabel}
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-[#141c17] mt-1 group-hover:text-[#1d6f3d] transition-colors">
                      {isHi ? other.titleHi : other.title}
                    </h3>
                    <p className="text-xs text-[#58635c]">
                      {other.items.map((i) => (isHi ? i.nameHi : i.name)).join(' · ')}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#1d6f3d] shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeBooking}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-[28px] border border-[#dce3d5] shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#0f3321] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#f0a500] uppercase tracking-wider">
                  {isHi ? service.shortLabelHi : service.shortLabel}
                </p>
                <h3 className="font-display text-2xl font-extrabold mt-0.5">
                  {isHi ? selectedItem.nameHi : selectedItem.name}
                </h3>
                <p className="text-sm text-white/80 mt-0.5">
                  {selectedItem.priceLabel} •{' '}
                  {isHi ? selectedItem.capacityHi : selectedItem.capacity}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

            <div className="p-6">
              {confirmedRef ? (
                <div className="text-center py-4 animate-fadeIn">
                  <CheckCircle2 className="w-14 h-14 text-[#1d6f3d] mx-auto mb-3" />
                  <h4 className="font-display text-2xl font-extrabold text-[#0f3321]">
                    {isHi ? 'बुकिंग अनुरोध मिल गया!' : 'Booking request received!'}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#4a554f]">
                    {confirmedRef.from} → {confirmedRef.to}
                  </p>
                  <p className="text-xs font-semibold text-[#58635c] mt-1">
                    {confirmedRef.timing}
                  </p>
                  <div className="mt-4 inline-block bg-[#f2f5ee] border border-[#dce3d5] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#141c17]">
                    Ref ID: {confirmedRef.id}
                  </div>
                  <p className="mt-4 text-xs sm:text-sm text-[#4a554f]">
                    {isHi
                      ? 'हमारा नज़दीकी साथी जल्द ही आपसे संपर्क करेगा। तुरंत मदद के लिए कॉल करें:'
                      : 'A verified local partner will call you shortly. Need urgent dispatch? Call:'}
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="tel:18002004567"
                      className="inline-flex items-center justify-center gap-2 bg-[#1d6f3d] hover:bg-[#165930] text-white font-bold text-sm px-6 py-3 rounded-full"
                    >
                      <PhoneCall className="w-4 h-4" /> 1800-200-4567
                    </a>
                    <button
                      type="button"
                      onClick={closeBooking}
                      className="bg-[#f2f5ee] hover:bg-[#e7ece1] text-[#141c17] font-bold text-sm px-6 py-3 rounded-full cursor-pointer"
                    >
                      {isHi ? 'बंद करें' : 'Done'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirmBooking} className="space-y-4">
                  {/* Route Summary */}
                  <div className="bg-[#f8faf6] border border-[#e3e8dc] rounded-2xl p-4 text-sm space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#58635c] font-semibold">
                        {isHi ? 'रूट:' : 'Route:'}
                      </span>
                      <span className="font-bold text-[#141c17] text-right">
                        {from.trim() || (isHi ? 'आपका गाँव' : 'Your village')} →{' '}
                        {to.trim() || (isHi ? 'कॉल पर तय' : 'To be confirmed')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#58635c] font-semibold">
                        {isHi ? 'समय:' : 'Timing:'}
                      </span>
                      <span className="font-bold text-[#141c17]">{timingLabel}</span>
                    </div>
                    {selectedItem.priceType === 'per_km' && distanceKm && (
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#e8ece2]">
                        <span className="text-[#58635c] font-semibold">
                          {isHi ? 'अनुमानित किराया:' : 'Estimated fare:'}
                        </span>
                        <span className="font-extrabold text-[#1d6f3d]">
                          ₹{(selectedItem.rate * distanceKm).toLocaleString('en-IN')}{' '}
                          <span className="font-medium text-xs text-[#58635c]">
                            (~{distanceKm} km)
                          </span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Live packet calculator for Mandi Express */}
                  {selectedItem.priceType === 'per_packet' && (
                    <div className="flex items-center justify-between gap-4 bg-[#fdebc1]/50 border border-[#f0a500]/40 rounded-2xl px-4 py-3">
                      <label
                        htmlFor="packet-count"
                        className="text-xs sm:text-sm font-bold text-[#141c17]"
                      >
                        {isHi ? 'पैकेट / बोरियों की संख्या' : 'Number of packets / sacks'}
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          id="packet-count"
                          type="number"
                          min={1}
                          max={200}
                          value={packets}
                          onChange={(e) =>
                            setPackets(Math.max(1, Number(e.target.value) || 1))
                          }
                          className="w-20 bg-white border border-[#cfd8c8] rounded-xl px-2.5 py-1.5 text-sm font-bold text-center text-[#141c17]"
                        />
                        <span className="font-display text-lg font-extrabold text-[#8a5a00]">
                          ₹{(packets * selectedItem.rate).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-xs font-bold text-[#141c17] mb-1.5"
                    >
                      {isHi ? 'आपका पूरा नाम' : 'Full name'}
                    </label>
                    <input
                      id="book-name"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={isHi ? 'जैसे राम सिंह' : 'e.g. Ram Singh'}
                      className="w-full border border-[#cfd8c8] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/25 focus:border-[#1d6f3d]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-phone"
                      className="block text-xs font-bold text-[#141c17] mb-1.5"
                    >
                      {isHi ? 'मोबाइल नंबर' : 'Mobile number'}
                    </label>
                    <input
                      id="book-phone"
                      type="tel"
                      required
                      pattern="[0-9+\-\s]{10,15}"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={isHi ? '10 अंकों का नंबर' : '10-digit mobile number'}
                      className="w-full border border-[#cfd8c8] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/25 focus:border-[#1d6f3d]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-notes"
                      className="block text-xs font-bold text-[#141c17] mb-1.5"
                    >
                      {isHi ? 'सामान या काम की जानकारी (वैकल्पिक)' : 'Load / job details (optional)'}
                    </label>
                    <input
                      id="book-notes"
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      placeholder={
                        isHi
                          ? 'जैसे 20 बोरी गेहूँ, घर के बाहर से लोड'
                          : 'e.g. 20 wheat sacks, gate pickup'
                      }
                      className="w-full border border-[#cfd8c8] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/25 focus:border-[#1d6f3d]"
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3.5 rounded-full font-bold text-sm sm:text-[15px] shadow-md cursor-pointer transition-all ${service.ctaStyle}`}
                  >
                    {isHi ? 'बुकिंग पक्की करें' : 'Confirm booking request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceBookingPage;
