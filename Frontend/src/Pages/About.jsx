import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { REGIONS } from '../data/Data';

const About = ({ lang = 'en', standalone = false }) => {
  const isHi = lang === 'hi';

  return (
    <section
      id="about"
      className={`bg-[#f2f5ee] ${
        standalone ? 'pb-20' : 'pt-12 pb-16 sm:pt-16 sm:pb-20 border-t border-[#e2e7dc]'
      } scroll-mt-20`}
    >
      {standalone && (
        <div className="bg-white border-b border-[#e3e8dc] mb-12">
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
                {isHi ? 'हमारे बारे में' : 'About'}
              </span>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141c17] tracking-tight">
              {isHi ? 'हमारे बारे में' : 'About Har Gaon, Har Safar'}
            </h1>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Two-column Intro + Active Rural Network */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 sm:mb-16">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-[40px] lg:text-[44px] font-extrabold text-[#141c17] tracking-tight leading-[1.12]">
              {isHi
                ? 'हर गाँव को भरोसेमंद परिवहन और स्थानीय कौशल से जोड़ना'
                : 'Bridging every village with reliable transport and local skills'}
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-[#4a554f] leading-relaxed max-w-xl">
              {isHi
                ? 'दूरी कभी किसी किसान की फसल, किसी परिवार की ज़रूरी यात्रा या किसी कारीगर की आजीविका को न रोके।'
                : 'Distance should never hold back a farmer’s harvest, a family’s urgent trip or a craftsman’s livelihood.'}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#0f3321] text-white rounded-tl-md rounded-tr-[40px] rounded-br-md rounded-bl-[40px] p-8 sm:p-10 shadow-[0_18px_40px_-14px_rgba(15,46,31,0.28)]">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mb-6">
                {isHi ? 'सक्रिय ग्रामीण नेटवर्क' : 'Active rural network'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                {REGIONS.map((region) => (
                  <div key={region.state}>
                    <div className="font-display text-base sm:text-lg font-extrabold text-white">
                      {isHi ? region.stateHi : region.state}
                    </div>
                    <div className="mt-0.5 text-sm text-white/80 font-medium">
                      {isHi ? region.villagesHi : region.villages}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Partner CTA Banner */}
        <div className="bg-[#f0a500] rounded-tl-[40px] rounded-tr-md rounded-br-[40px] rounded-bl-md px-8 py-9 sm:px-12 sm:py-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_16px_38px_-14px_rgba(240,165,0,0.45)]">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl sm:text-[30px] font-extrabold text-[#141c17] leading-snug">
              {isHi
                ? 'क्या आपके पास पिकअप, ट्रैक्टर, ऑटो या कोई कारीगरी है?'
                : 'Own a pickup, tractor, auto or trade skill?'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#2b2410] font-medium">
              {isHi
                ? 'नज़दीकी बुकिंग से रोज़ाना कमाई करने वाले सत्यापित ग्रामीण साथियों से जुड़ें।'
                : 'Join verified rural partners earning from nearby bookings.'}
            </p>
          </div>

          <Link
            to="/register"
            className="bg-[#0f3321] hover:bg-[#174a30] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-full shadow-md transition-all hover:-translate-y-0.5 shrink-0"
          >
            {isHi ? 'साथी बनें' : 'Register as partner'}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
