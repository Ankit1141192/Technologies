import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Heart,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0b1726] text-slate-300">
      {/* Indian Flag Gradient Top Accent Line */}
      <div
        className="w-full h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center space-x-3 group">
              <div className="w-11 h-11 bg-gradient-to-tr from-emerald-600 to-amber-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h-2zm0 6h2v4h-2z" />
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight block group-hover:text-amber-400 transition-colors">
                  Har Gaon, Har Safar
                </span>
                <span className="text-xs text-amber-400 font-medium tracking-wide uppercase block -mt-0.5">
                  Gaon Gaon Tak Transport
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Gaon Gaon Tak Transport. Connecting rural India with reliable goods movement,
              verified local professionals, and safe everyday passenger rides.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Local Network
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/25 px-3 py-1.5 rounded-full">
                <Clock className="w-3.5 h-3.5" />
                24×7 Support
              </span>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#goods" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Goods &amp; Agri
                </a>
              </li>
              <li>
                <a href="#professional" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Local Services
                </a>
              </li>
              <li>
                <a href="#passenger" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Passenger Rides
                </a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-amber-400 transition-colors inline-flex items-center gap-1">
                  All Services <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-slate-400 hover:text-amber-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-400 hover:text-amber-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#growth" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Our Network
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#support" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#contact-form" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Contact Us
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="tel:18002004567"
                  className="text-amber-400 hover:text-amber-300 font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  1800-200-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@hargaonharsafar.com"
                  className="text-slate-400 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  support@hargaonharsafar.com
                </a>
              </li>
            </ul>
          </div>

          {/* Download App */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Download the App
            </h3>
            <div className="space-y-3">
              <a
                href="#support"
                className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/60 rounded-xl px-3.5 py-2.5 transition-all"
              >
                <svg className="w-5 h-5 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                </svg>
                <div className="leading-tight">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                    Get it on
                  </span>
                  <span className="text-sm font-semibold text-white">Google Play</span>
                </div>
              </a>

              <a
                href="#support"
                className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/60 rounded-xl px-3.5 py-2.5 transition-all"
              >
                <svg className="w-5 h-5 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.38c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1 2.97 1.07.08 2.16-.54 2.82-1.35z" />
                </svg>
                <div className="leading-tight">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                    Download on the
                  </span>
                  <span className="text-sm font-semibold text-white">App Store</span>
                </div>
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-500 flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              Serving 800+ villages across Punjab, UP, MP, Haryana &amp; Rajasthan
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Har Gaon, Har Safar. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#support" className="hover:text-amber-400 transition-colors">
              Terms
            </a>
            <span className="text-slate-700">|</span>
            <a href="#support" className="hover:text-amber-400 transition-colors">
              Privacy
            </a>
            <span className="text-slate-700">|</span>
            <span className="inline-flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Rural India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
