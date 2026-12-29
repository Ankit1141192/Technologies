import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, LogIn } from 'lucide-react';

const SERVICES = [
  { key: 'goods', en: 'Goods, agriculture and local transport', hi: 'माल, कृषि और स्थानीय परिवहन' },
  { key: 'professional', en: 'Local professional services', hi: 'स्थानीय कारीगर सेवाएं' },
  { key: 'passenger', en: 'Passenger ride booking', hi: 'यात्री सवारी बुकिंग' },
];

const Navbar = ({ lang = 'en', setLang, onStartClick, setSelectedService }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHi = lang === 'hi';
  const isHome = pathname === '/';
  // Transparent only at the top of the home page, over the hero
  const solid = scrolled || isOpen || !isHome;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setIsServicesOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const goTo = (selector) => {
    setIsOpen(false);
    setIsServicesOpen(false);
    const scroll = () => document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    if (!isHome) {
      navigate('/');
      setTimeout(scroll, 80);
    } else {
      scroll();
    }
  };

  const anchor = (selector) => (e) => {
    e.preventDefault();
    goTo(selector);
  };

  const pickService = (key) => (e) => {
    e.preventDefault();
    setSelectedService?.(key);
    goTo('#booking-bar');
  };

  const start = () => {
    setIsOpen(false);
    onStartClick ? onStartClick() : goTo('#booking-bar');
  };

  const toggleLang = () => setLang?.((prev) => (prev === 'en' ? 'hi' : 'en'));

  const text = solid ? 'text-slate-700 hover:text-amber-600' : 'text-white hover:text-amber-300';
  const link = `font-medium transition-colors ${text}`;

  const links = [
    { href: '#how-it-works', label: isHi ? 'कैसे काम करे' : 'How it works' },
    { href: '#about', label: isHi ? 'हमारे बारे में' : 'About' },
    { href: '#support', label: isHi ? 'सहायता' : 'Support' },
  ];

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        {/* Tricolour scroll progress line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"
          style={{ transform: `scaleX(${progress})` }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center space-x-3">
              <div className="w-11 h-11 shrink-0 bg-gradient-to-tr from-emerald-600 to-amber-500 rounded-full flex items-center justify-center text-white shadow-md">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h-2zm0 6h2v4h-2z" />
                </svg>
              </div>
              <div>
                <span className={`text-lg sm:text-xl font-bold tracking-tight block ${solid ? 'text-slate-900' : 'text-white'}`}>
                  Har Gaon, Har Safar
                </span>
                <span className={`text-xs font-medium block ${solid ? 'text-amber-600' : 'text-amber-300'}`}>
                  Gaon Gaon Tak Transport
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={link}>
                {isHi ? 'होम' : 'Home'}
              </Link>
              <div className="relative" ref={dropdownRef}>
                <button type="button" onClick={() => setIsServicesOpen((v) => !v)} aria-expanded={isServicesOpen} className={`flex items-center space-x-1 ${link}`}>
                  <span>{isHi ? 'सेवाएं' : 'Services'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="absolute left-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-slate-100 py-2">
                    {SERVICES.map((s) => (
                      <a key={s.key} href="#booking-bar" onClick={pickService(s.key)} className="block px-4 py-3 text-sm font-medium text-slate-900 hover:bg-amber-50 hover:text-amber-700">
                        {isHi ? s.hi : s.en}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={anchor(l.href)} className={link}>{l.label}</a>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-4">
              <button type="button" onClick={toggleLang} className={`flex items-center space-x-1.5 text-sm font-medium border px-3 py-1.5 rounded-lg ${solid ? 'border-slate-200' : 'border-white/40'} ${text}`}>
                <Globe className="w-4 h-4" />
                <span>{isHi ? 'English' : 'हिन्दी'}</span>
              </button>
              <a href="/login" onClick={anchor('/login')} className={`flex items-center space-x-1 ${link}`}>
                <LogIn className="w-4 h-4" />
                <span>{isHi ? 'लॉगिन' : 'Login'}</span>
              </a>
              <button type="button" onClick={start} className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md hover:-translate-y-0.5 transition-all">
                {isHi ? 'शुरू करें' : "Let's start"}
              </button>
            </div>

            <button type="button" onClick={() => setIsOpen((v) => !v)} aria-label={isOpen ? 'Close menu' : 'Open menu'} className={`lg:hidden p-2 ${text}`}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <p className="px-3 py-2 text-xs font-semibold text-slate-400">{isHi ? 'सेवाएं' : 'Services'}</p>
            {SERVICES.map((s) => (
              <a key={s.key} href="#booking-bar" onClick={pickService(s.key)} className="block px-6 py-2 text-sm text-slate-700 hover:bg-amber-50 rounded-lg">
                {isHi ? s.hi : s.en}
              </a>
            ))}
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={anchor(l.href)} className="block px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">
                {l.label}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
              <button type="button" onClick={toggleLang} className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 border border-slate-200 py-2.5 rounded-lg">
                <Globe className="w-4 h-4" /> {isHi ? 'English' : 'हिन्दी'}
              </button>
              <a href="/login" onClick={anchor('/login')} className="flex items-center justify-center gap-2 text-slate-700 font-medium py-2.5">
                <LogIn className="w-4 h-4" /> {isHi ? 'लॉगिन' : 'Login'}
              </a>
              <button type="button" onClick={start} className="w-full bg-amber-500 text-white font-semibold py-3 rounded-xl shadow-md">
                {isHi ? 'शुरू करें' : "Let's start"}
              </button>
            </div>
          </div>
        )}
      </nav>
      {/* Other pages have no hero behind the fixed navbar, so reserve its height */}
      {!isHome && <div className="h-20" />}
    </>
  );
};

export default Navbar;