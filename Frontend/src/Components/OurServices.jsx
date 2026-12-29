import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CARDS } from '../data/Data';
import goodsPhoto from '../assets/GoodsPhoto.png';
import proPhoto from '../assets/proPhoto.png';
import ridePhoto from '../assets/ridePhoto.png';

const PHOTOS = { goods: goodsPhoto, professional: proPhoto, passenger: ridePhoto };

const OurServices = ({ lang, onSelectService }) => {
  const isHi = lang === 'hi';

  return (
    <section id="services" className="bg-[#f2f5ee] pt-16 pb-20 sm:pt-20 sm:pb-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-11">
          <h2 className="font-display text-3xl sm:text-[38px] font-extrabold text-[#141c17] tracking-tight">
            {isHi ? 'हमारी सेवाएं' : 'Our services'}
          </h2>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d6f3d] hover:text-[#0f3321] transition-colors"
          >
            {isHi ? 'सभी सेवाएं देखें' : 'View all services'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className="group flex flex-col overflow-hidden rounded-tl-xl rounded-br-xl rounded-tr-[44px] rounded-bl-[44px] bg-white border border-[#e6ebe0] shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* Photo header */}
                <Link
                  to={card.route}
                  onClick={() => onSelectService?.(card.bookingValue)}
                  className="relative h-52 block"
                  style={{ backgroundColor: card.waveBg }}
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={PHOTOS[card.bookingValue]}
                      alt={isHi ? card.titleHi : card.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 motion-reduce:transform-none"
                    />
                  </div>
                  <span
                    lang="hi"
                    className="absolute top-4 right-4 rounded-full px-4 py-1 font-display text-xl font-extrabold shadow"
                    style={{ backgroundColor: card.waveBg, color: card.hindiColor }}
                  >
                    {card.hindiLabel}
                  </span>
                  <svg
                    viewBox="0 0 400 72"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute -bottom-px left-0 w-full h-14 text-white"
                  >
                    <path d="M0,18 C110,72 260,64 400,6 L400,72 L0,72 Z" fill="currentColor" />
                  </svg>
                  <div
                    className={`absolute left-7 -bottom-3 w-16 h-16 rounded-2xl flex items-center justify-center ring-4 ring-white shadow-lg -rotate-6 group-hover:rotate-0 transition-transform ${card.iconBg}`}
                  >
                    <Icon className="w-7 h-7" strokeWidth={2.2} />
                  </div>
                </Link>

                <div className="px-7 pt-8 pb-7 flex flex-col flex-1">
                  <Link
                    to={card.route}
                    onClick={() => onSelectService?.(card.bookingValue)}
                    className="font-display text-[22px] font-extrabold text-[#141c17] group-hover:text-[#0f3321] leading-snug transition-colors"
                  >
                    {isHi ? card.titleHi : card.title}
                  </Link>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#4a554f]">
                    {isHi ? card.descriptionHi : card.description}
                  </p>
                  <Link
                    to={card.route}
                    onClick={() => onSelectService?.(card.bookingValue)}
                    className={`mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-bold text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141c17] ${card.ctaStyle}`}
                  >
                    {isHi ? card.ctaHi : card.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
