import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import goodsPhoto from '../assets/GoodsPhoto.png';
import proPhoto from '../assets/proPhoto.png';
import ridePhoto from '../assets/ridePhoto.png';

const SERVICE_ROUTES = {
  goods: '/services/goods-transport',
  professional: '/services/local-professionals',
  passenger: '/services/passenger-rides',
};

// Each entry is [English, Hindi]
const SLIDES = [
  {
    key: 'goods',
    image: goodsPhoto,
    name: ['Goods and farm transport', 'माल और कृषि परिवहन'],
    title: ['Har Gaon, Har Safar.', 'हर गाँव, हर सफ़र।'],
    subtitle: ['Transport ab aasaan.', 'परिवहन अब आसान।'],
    text: ['Book vehicles for goods and farm produce, from your field to the mandi.', 'खेत से मंडी तक माल और उपज के लिए वाहन बुक करें।'],
    from: ['Pickup village', 'पिकअप गाँव'],
    to: ['Destination mandi', 'मंडी / गंतव्य'],
    cta: ['Search vehicles', 'वाहन खोजें'],
  },
  {
    key: 'professional',
    image: proPhoto,
    name: ['Local professionals', 'स्थानीय कारीगर'],
    title: ['Har Gaon, Har Ghar.', 'हर गाँव, हर घर।'],
    subtitle: ['Professional services ab aasaan.', 'कारीगर सेवाएं अब आसान।'],
    text: ['Book local electricians, plumbers, painters and skilled workers.', 'स्थानीय इलेक्ट्रीशियन, प्लंबर और पेंटर बुक करें।'],
    from: ['Your village', 'आपका गाँव'],
    to: ['Work needed', 'कौन सा काम'],
    cta: ['Find professional', 'कारीगर खोजें'],
  },
  {
    key: 'passenger',
    image: ridePhoto,
    name: ['Passenger rides', 'यात्री सवारी'],
    title: ['Har Gaon, Har Safar.', 'हर गाँव, हर सफ़र।'],
    subtitle: ['Ride booking ab aasaan.', 'सवारी बुकिंग अब आसान।'],
    text: ['Book autos, cars and local passenger rides in your area.', 'अपने इलाके में ऑटो, कार और सवारी बुक करें।'],
    from: ['Pickup village', 'पिकअप गाँव'],
    to: ['Destination', 'कहाँ जाना है'],
    cta: ['Book your ride', 'सवारी बुक करें'],
  },
];

const field = 'w-full bg-white border border-[#d7ddd2] rounded-xl px-3.5 py-2.5 text-sm text-[#141c17] focus:outline-none focus:ring-2 focus:ring-amber-500';

const HeroSection = ({ lang = 'en', selectedService = 'goods', setSelectedService }) => {
  const navigate = useNavigate();
  const l = lang === 'hi' ? 1 : 0;
  const index = Math.max(0, SLIDES.findIndex((s) => s.key === selectedService));
  const slide = SLIDES[index];
  const [hovered, setHovered] = useState(false);
  const [typing, setTyping] = useState(false);
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');

  const goTo = (i) => {
    setDestination('');
    setSelectedService(SLIDES[(i + SLIDES.length) % SLIDES.length].key);
  };

  // Auto-advance, paused while hovering or typing
  useEffect(() => {
    if (hovered || typing) return;
    const timer = setTimeout(() => {
      setDestination('');
      setSelectedService(SLIDES[(index + 1) % SLIDES.length].key);
    }, 6000);
    return () => clearTimeout(timer);
  }, [index, hovered, typing, setSelectedService]);

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (pickup.trim()) params.set('from', pickup.trim());
    if (destination.trim()) params.set('to', destination.trim());
    const targetRoute = SERVICE_ROUTES[slide.key] || '/services/goods-transport';
    const qs = params.toString();
    navigate(qs ? `${targetRoute}?${qs}` : targetRoute);
  };

  return (
    <section id="home" className="bg-[#f2f5ee]">
      <div
        className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden bg-[#0a1118]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {SLIDES.map((s, i) => (
          <img key={s.key} src={s.image} alt={s.name[l]} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-44 text-white">
          <h1 className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            <span className="block text-amber-400">{slide.title[l]}</span>
            {slide.subtitle[l]}
          </h1>
          <p className="mt-4 max-w-xl text-base sm:text-xl text-neutral-200">{slide.text[l]}</p>

          <div className="mt-8 flex items-center gap-3">
            {[[-1, ChevronLeft, 'Previous slide'], [1, ChevronRight, 'Next slide']].map(([step, Icon, label]) => (
              <button key={label} type="button" onClick={() => goTo(index + step)} aria-label={label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </button>
            ))}
            {SLIDES.map((s, i) => (
              <button key={s.key} type="button" onClick={() => goTo(i)} aria-label={s.name[l]} className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-amber-400' : 'w-2 bg-white/40'}`} />
            ))}
          </div>
        </div>

        {/* Curved bottom edge */}
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-px left-0 w-full h-10 sm:h-16 text-[#f2f5ee]">
          <path d="M0,78 C360,10 1080,10 1440,78 L1440,90 L0,90 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Floating booking card */}
      <div id="booking-bar" className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 -mt-24 pb-10 scroll-mt-24">
        <div className="bg-white rounded-[28px] border border-[#e3e8dc] shadow-xl p-5 sm:p-7">
          <form onSubmit={submit} onFocus={() => setTyping(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setTyping(false)} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <label className="text-xs font-bold text-[#141c17] space-y-1.5">
              <span>{l ? 'सेवा' : 'Service'}</span>
              <select
                value={slide.key}
                onChange={(e) => {
                  setDestination('');
                  setSelectedService(e.target.value);
                }}
                className={field}
              >
                {SLIDES.map((s) => <option key={s.key} value={s.key}>{s.name[l]}</option>)}
              </select>
            </label>
            <label className="text-xs font-bold text-[#141c17] space-y-1.5">
              <span>{slide.from[l]}</span>
              <input required value={pickup} onChange={(e) => setPickup(e.target.value)} className={field} />
            </label>
            <label className="text-xs font-bold text-[#141c17] space-y-1.5">
              <span>{slide.to[l]}</span>
              <input required value={destination} onChange={(e) => setDestination(e.target.value)} className={field} />
            </label>
            <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-[#141c17] font-bold text-sm py-3 rounded-full">
              {slide.cta[l]}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;