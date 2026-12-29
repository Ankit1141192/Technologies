import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Star, Clock, ShieldCheck } from 'lucide-react';
import { SERVICE_LIST } from '../data/Data';
import goodsPhoto from '../assets/GoodsPhoto.png';
import proPhoto from '../assets/proPhoto.png';
import ridePhoto from '../assets/ridePhoto.png';

const PHOTOS = {
  goods: goodsPhoto,
  professional: proPhoto,
  passenger: ridePhoto,
};

const Services = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <section id="services-catalog" className="bg-[#f2f5ee] pb-20 scroll-mt-20">
      <div className="bg-white border-b border-[#e3e8dc]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#58635c] mb-4"
          >
            <Link to="/" className="hover:text-[#0f3321] font-medium">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9aa59d]" />
            <span className="font-bold text-[#141c17]">
              {isHi ? 'सेवाएं' : 'Services'}
            </span>
          </nav>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#141c17] tracking-tight">
            {isHi ? 'सभी सेवाएं' : 'All services'}
          </h1>
          <p className="mt-3 text-[#4a554f] text-base sm:text-lg max-w-2xl">
            {isHi
              ? 'अपनी सेवा चुनें, रूट और समय डालें और तय किराए के साथ तुरंत उपलब्ध वाहन या कारीगर देखें।'
              : 'Pick a service to enter your route, check timing, and view available options with upfront pricing.'}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {SERVICE_LIST.map((s) => (
              <Link
                key={s.key}
                to={s.route}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border border-[#dce3d5] bg-[#f2f5ee] hover:bg-white hover:border-[#1d6f3d]/50 text-[#141c17] transition-all"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: s.accentText }}
                />
                {isHi ? s.shortLabelHi : s.shortLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 space-y-16">
        {SERVICE_LIST.map((section) => (
          <div key={section.key} id={section.key} className="scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div className="flex items-start gap-4">
                <img
                  src={PHOTOS[section.key]}
                  alt=""
                  className="hidden sm:block w-16 h-16 rounded-2xl object-cover shrink-0 border border-[#dce3d5]"
                />
                <div>
                  <span
                    className="font-display text-xs font-extrabold px-3 py-0.5 rounded-full inline-block mb-1.5"
                    style={{
                      backgroundColor: section.accentBg,
                      color: section.accentText,
                    }}
                  >
                    {section.hindiLabel}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141c17]">
                    {isHi ? section.titleHi : section.title}
                  </h2>
                  <p className="mt-1 text-sm sm:text-base text-[#4a554f] max-w-2xl">
                    {isHi ? section.subtitleHi : section.subtitle}
                  </p>
                </div>
              </div>

              <Link
                to={section.route}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold shrink-0 self-start md:self-auto shadow-sm transition-all ${section.ctaStyle}`}
              >
                {isHi ? 'रूट खोजें व बुक करें' : 'Search route & book'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    to={`${section.route}?selected=${item.id}`}
                    className="group bg-white rounded-tl-md rounded-tr-[28px] rounded-br-md rounded-bl-[28px] border border-[#dce3d5] hover:border-[#1d6f3d]/50 p-6 flex flex-col shadow-[0_8px_24px_-14px_rgba(15,46,31,0.12)] hover:-translate-y-1 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl ${section.iconBg} flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold text-[#141c17] bg-[#f2f5ee] border border-[#dce3d5] px-3 py-1 rounded-full">
                        {item.priceLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#141c17] group-hover:text-[#0f3321]">
                      {isHi ? item.nameHi : item.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4a554f] leading-relaxed flex-1">
                      {isHi ? item.descHi : item.desc}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-[11px] font-semibold text-[#58635c]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#d99400]" />
                        {isHi ? item.etaHi : item.eta}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#141c17]">
                        <Star className="w-3 h-3 text-[#f0a500] fill-[#f0a500]" />
                        {item.rating}
                      </span>
                    </div>
                    <span
                      className={`mt-5 w-full py-2.5 px-4 rounded-full text-sm font-bold text-center inline-flex items-center justify-center gap-1.5 transition-colors ${section.ctaStyle}`}
                    >
                      {isHi ? 'बुक करें' : 'Book now'}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        <div className="bg-white rounded-[28px] border border-[#dce3d5] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-7 h-7 text-[#1d6f3d] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#141c17]">
                {isHi ? 'बुक करने में मदद चाहिए?' : 'Need help choosing a service?'}
              </h3>
              <p className="text-sm text-[#4a554f]">
                {isHi
                  ? 'हमारे सहायता केंद्र पर जाएं या 24×7 टोल-फ्री नंबर पर कॉल करें।'
                  : 'Visit our help center or reach our 24×7 toll-free booking desk.'}
              </p>
            </div>
          </div>
          <Link
            to="/support"
            className="bg-[#0f3321] hover:bg-[#174a30] text-white font-bold text-sm px-6 py-3 rounded-full shrink-0"
          >
            {isHi ? 'सहायता केंद्र' : 'Help center'}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
