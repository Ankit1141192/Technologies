import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, LogIn, ArrowRight } from 'lucide-react';
import { SERVICE_LIST } from '../data/Data';

const Navbar = ({ lang = 'en', setLang, setSelectedService }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const isHi = lang === 'hi';
  const isHome = pathname === '/';
  const isServicesActive = pathname.startsWith('/services');
  // Transparent only at the top of the home page, over the hero
  const solid = scrolled || isOpen || !isHome;

  const closeMenus = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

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

  const toggleLang = () => setLang?.((prev) => (prev === 'en' ? 'hi' : 'en'));

  const text = solid
    ? 'text-slate-700 hover:text-amber-600'
    : 'text-white hover:text-amber-300';
  const activeText = solid ? 'text-amber-600 font-bold' : 'text-amber-300 font-bold';
  const linkClass = ({ isActive }) =>
    `font-medium transition-colors ${isActive ? activeText : text}`;

  const navLinks = [
    { to: '/how-it-works', label: isHi ? 'कैसे काम करे' : 'How it works' },
    { to: '/about', label: isHi ? 'हमारे बारे में' : 'About' },
    { to: '/support', label: isHi ? 'सहायता' : 'Support' },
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
            <Link to="/" onClick={closeMenus} className="flex items-center space-x-3">
              <div className="w-11 h-11 shrink-0 bg-gradient-to-tr from-emerald-600 to-amber-500 rounded-full flex items-center justify-center text-white shadow-md">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h-2zm0 6h2v4h-2z" />
                </svg>
              </div>
              <div>
                <span
                  className={`text-lg sm:text-xl font-bold tracking-tight block ${
                    solid ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  Har Gaon, Har Safar
                </span>
                <span
                  className={`text-xs font-medium block ${
                    solid ? 'text-amber-600' : 'text-amber-300'
                  }`}
                >
                  Gaon Gaon Tak Transport
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              <NavLink to="/" end onClick={closeMenus} className={linkClass}>
                {isHi ? 'होम' : 'Home'}
              </NavLink>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsServicesOpen((v) => !v)}
                  aria-expanded={isServicesOpen}
                  className={`flex items-center space-x-1 font-medium transition-colors cursor-pointer ${
                    isServicesActive ? activeText : text
                  }`}
                >
                  <span>{isHi ? 'सेवाएं' : 'Services'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isServicesOpen && (
                  <div className="absolute left-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 animate-fadeIn">
                    {SERVICE_LIST.map((s) => {
                      const active = pathname === s.route;
                      return (
                        <Link
                          key={s.key}
                          to={s.route}
                          onClick={() => {
                            setSelectedService?.(s.key);
                            setIsServicesOpen(false);
                          }}
                          className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl transition-colors ${
                            active
                              ? 'bg-amber-50 text-amber-800'
                              : 'hover:bg-[#f2f5ee] text-slate-900'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-bold leading-snug">
                              {isHi ? s.titleHi : s.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {s.items
                                .slice(0, 2)
                                .map((i) => (isHi ? i.nameHi : i.name))
                                .join(' · ')}{' '}
                              …
                            </div>
                          </div>
                          <span
                            className="text-[11px] font-extrabold px-2 py-0.5 rounded-full shrink-0"
                            style={{
                              backgroundColor: s.accentBg,
                              color: s.accentText,
                            }}
                          >
                            {s.hindiLabel}
                          </span>
                        </Link>
                      );
                    })}
                    <div className="mt-1 pt-1 border-t border-slate-100">
                      <Link
                        to="/services"
                        onClick={() => setIsServicesOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#1d6f3d] hover:bg-[#f2f5ee]"
                      >
                        <span>
                          {isHi ? 'सभी सेवाएं एक साथ देखें' : 'View all services'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {navLinks.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={closeMenus} className={linkClass}>
                  {l.label}
                </NavLink>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-4">
              <button
                type="button"
                onClick={toggleLang}
                className={`flex items-center space-x-1.5 text-sm font-medium border px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  solid ? 'border-slate-200' : 'border-white/40'
                } ${text}`}
              >
                <Globe className="w-4 h-4" />
                <span>{isHi ? 'English' : 'हिन्दी'}</span>
              </button>
              <NavLink
                to="/login"
                onClick={closeMenus}
                className={({ isActive }) =>
                  `flex items-center space-x-1 font-medium transition-colors ${
                    isActive ? activeText : text
                  }`
                }
              >
                <LogIn className="w-4 h-4" />
                <span>{isHi ? 'लॉगिन' : 'Login'}</span>
              </NavLink>
              <Link
                to="/services/goods-transport"
                onClick={closeMenus}
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md hover:-translate-y-0.5 transition-all"
              >
                {isHi ? 'शुरू करें' : "Let's start"}
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className={`lg:hidden p-2 cursor-pointer ${text}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto shadow-lg">
            <NavLink
              to="/"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg font-medium ${
                  isActive
                    ? 'bg-amber-50 text-amber-700 font-bold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {isHi ? 'होम' : 'Home'}
            </NavLink>
            <p className="px-3 pt-2 pb-1 text-xs font-semibold text-slate-400">
              {isHi ? 'सेवाएं' : 'Services'}
            </p>
            {SERVICE_LIST.map((s) => (
              <NavLink
                key={s.key}
                to={s.route}
                onClick={() => {
                  setSelectedService?.(s.key);
                  closeMenus();
                }}
                className={({ isActive }) =>
                  `block px-6 py-2 text-sm rounded-lg ${
                    isActive
                      ? 'bg-amber-50 text-amber-700 font-bold'
                      : 'text-slate-700 hover:bg-amber-50'
                  }`
                }
              >
                {isHi ? s.titleHi : s.title}
              </NavLink>
            ))}
            <NavLink
              to="/services"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `block px-6 py-2 text-sm rounded-lg ${
                  isActive
                    ? 'bg-amber-50 text-amber-700 font-bold'
                    : 'text-[#1d6f3d] font-semibold hover:bg-amber-50'
                }`
              }
            >
              {isHi ? 'सभी सेवाएं →' : 'All services →'}
            </NavLink>
            <div className="pt-1 border-t border-slate-100">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg font-medium ${
                      isActive
                        ? 'bg-amber-50 text-amber-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
              <button
                type="button"
                onClick={toggleLang}
                className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 border border-slate-200 py-2.5 rounded-lg cursor-pointer"
              >
                <Globe className="w-4 h-4" /> {isHi ? 'English' : 'हिन्दी'}
              </button>
              <Link
                to="/login"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 text-slate-700 font-medium py-2.5"
              >
                <LogIn className="w-4 h-4" /> {isHi ? 'लॉगिन' : 'Login'}
              </Link>
              <Link
                to="/services/goods-transport"
                onClick={closeMenus}
                className="w-full text-center bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl shadow-md"
              >
                {isHi ? 'शुरू करें' : "Let's start"}
              </Link>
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
