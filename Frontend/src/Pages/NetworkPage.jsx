import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, ArrowRight } from 'lucide-react';
import OurGrowth from '../Components/OurGrowth';
import { REGIONS } from '../data/Data';

const NetworkPage = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <div className="bg-[#f2f5ee]">
      <div className="bg-white border-b border-[#e3e8dc]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#58635c] mb-4"
          >
            <Link to="/" className="hover:text-[#0f3321] font-medium">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9aa59d]" />
            <span className="font-bold text-[#141c17]">
              {isHi ? 'हमारा नेटवर्क' : 'Our network'}
            </span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141c17] tracking-tight">
            {isHi ? '800+ गाँवों तक मजबूत पहुँच' : 'Connecting 800+ villages'}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4a554f] max-w-2xl">
            {isHi
              ? 'पंजाब, उत्तर प्रदेश, मध्य प्रदेश, हरियाणा और राजस्थान में सत्यापित स्थानीय साथी और रोज़ाना मंडी कनेक्टिविटी।'
              : 'Verified local partners and daily mandi connectivity across Punjab, Uttar Pradesh, Madhya Pradesh, Haryana and Rajasthan.'}
          </p>
        </div>
      </div>

      <OurGrowth lang={lang} />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {REGIONS.map((region) => (
            <div
              key={region.state}
              className="bg-white rounded-tl-md rounded-tr-[28px] rounded-br-md rounded-bl-[28px] border border-[#dce3d5] p-6 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-[#d3ecdc] text-[#1d6f3d] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#141c17]">
                {isHi ? region.stateHi : region.state}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#1d6f3d]">
                {isHi ? region.villagesHi : region.villages}
              </p>
              <Link
                to="/services/goods-transport"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0f3321] hover:underline"
              >
                {isHi ? 'वाहन खोजें' : 'Find vehicles'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-[#f0a500] rounded-tl-[36px] rounded-tr-md rounded-br-[36px] rounded-bl-md p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141c17]">
              {isHi
                ? 'अपने गाँव में साथी बनकर कमाई शुरू करें'
                : 'Become a verified partner in your village'}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#2b2410] font-medium">
              {isHi
                ? 'पिकअप, ट्रैक्टर, ऑटो या कारीगरी कौशल के साथ रोज़ाना बुकिंग पाएं।'
                : 'Earn daily from nearby transport, ride, and repair bookings.'}
            </p>
          </div>
          <Link
            to="/register"
            className="bg-[#0f3321] hover:bg-[#174a30] text-white font-bold text-sm px-7 py-3.5 rounded-full shrink-0 transition-all"
          >
            {isHi ? 'अभी जुड़ें' : 'Register as partner'}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default NetworkPage;
