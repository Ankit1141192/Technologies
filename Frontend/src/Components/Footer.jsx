import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Heart, Clock, Smartphone } from 'lucide-react';

const linkClass = 'text-slate-400 hover:text-amber-400 transition-colors';

const Footer = ({ lang = 'en' }) => {
  const t = (en, hi) => (lang === 'hi' ? hi : en);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // Sections that live on the home page
  const toSection = (hash) => (e) => {
    e.preventDefault();
    const scroll = () => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    if (pathname === '/') return scroll();
    navigate('/');
    setTimeout(scroll, 80);
  };

  // [label, route] or [label, home section]
  const columns = [
    [t('Services', 'सेवाएं'), [
      [t('Goods and agri', 'माल और कृषि परिवहन'), '/services'],
      [t('Local services', 'स्थानीय सेवाएं'), '/services'],
      [t('Passenger rides', 'यात्री सवारी'), '/services'],
    ]],
    [t('Company', 'कंपनी'), [
      [t('About us', 'हमारे बारे में'), '/about'],
      [t('How it works', 'कैसे काम करे'), '#how-it-works'],
      [t('Our network', 'हमारा नेटवर्क'), '#growth'],
      [t('Testimonials', 'लोगों के अनुभव'), '#testimonials'],
    ]],
    [t('Support', 'सहायता'), [
      [t('Help center', 'सहायता केंद्र'), '/support'],
      [t('Contact us', 'संपर्क करें'), '#contact-form'],
    ]],
  ];

  return (
    <footer className="bg-[#0b1726] text-slate-300">
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" onClick={toTop} className="inline-flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center text-white">
                <MapPin className="w-6 h-6" />
              </span>
              <span>
                <span className="block text-xl font-bold text-white">Har Gaon, Har Safar</span>
                <span className="block text-xs font-medium text-amber-400">{t('Gaon gaon tak transport', 'गाँव गाँव तक परिवहन')}</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t(
                'Connecting rural India with reliable goods movement, verified local professionals and safe everyday passenger rides.',
                'भरोसेमंद माल ढुलाई, सत्यापित स्थानीय कारीगर और सुरक्षित सवारी से ग्रामीण भारत को जोड़ना।'
              )}
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" /> {t('Verified local network', 'सत्यापित स्थानीय नेटवर्क')}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 text-amber-300">
                <Clock className="w-3.5 h-3.5" /> {t('24×7 support', '24×7 सहायता')}
              </span>
            </div>
          </div>

          {columns.map(([heading, items]) => (
            <div key={heading} className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-4">{heading}</h3>
              <ul className="space-y-2.5 text-sm">
                {items.map(([label, to]) => (
                  <li key={label}>
                    {to.startsWith('#') ? (
                      <a href={to} onClick={toSection(to)} className={linkClass}>{label}</a>
                    ) : (
                      <Link to={to} onClick={toTop} className={linkClass}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2 space-y-3 text-sm">
            <h3 className="font-semibold text-white">{t('Download the app', 'ऐप डाउनलोड करें')}</h3>
            {['Google Play', 'App Store'].map((store) => (
              <Link key={store} to="/support" onClick={toTop} className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/60 rounded-xl px-3.5 py-3 font-semibold text-white">
                <Smartphone className="w-5 h-5 text-emerald-400" /> {store}
              </Link>
            ))}
            <a href="tel:18002004567" className="flex items-center gap-1.5 font-semibold text-amber-400">
              <Phone className="w-3.5 h-3.5" /> 1800-200-4567
            </a>
            <a href="mailto:support@hargaonharsafar.com" className={`flex items-start gap-1.5 break-all ${linkClass}`}>
              <Mail className="w-3.5 h-3.5 mt-1 shrink-0" /> support@hargaonharsafar.com
            </a>
            <p className="text-xs text-slate-500">
              {t('Serving 800+ villages across Punjab, UP, MP, Haryana and Rajasthan', 'पंजाब, यूपी, एमपी, हरियाणा और राजस्थान के 800+ गाँवों में सेवा')}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Har Gaon, Har Safar. {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</p>
          <div className="flex items-center gap-4">
            <Link to="/support" onClick={toTop} className={linkClass}>{t('Terms and privacy', 'नियम और गोपनीयता')}</Link>
            <span className="inline-flex items-center gap-1">
              {t('Made with', 'प्यार से')} <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {t('for rural India', 'ग्रामीण भारत के लिए')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;