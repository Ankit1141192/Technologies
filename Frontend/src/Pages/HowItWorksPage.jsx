import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import HowItWork from '../Components/HowItWork';
import SmartFeature from '../Components/SmartFeature';

const HowItWorksPage = ({ lang = 'en' }) => {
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
              {isHi ? 'कैसे काम करे' : 'How it works'}
            </span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141c17] tracking-tight">
            {isHi ? 'सरल 4 चरणों में बुकिंग' : 'Simple 4-step booking'}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4a554f] max-w-2xl">
            {isHi
              ? 'ऐप हो या साधारण फ़ोन कॉल — अपने गाँव से माल वाहन, कारीगर या सवारी कुछ ही मिनटों में बुक करें।'
              : 'Book goods transport, a verified worker, or a village ride in minutes — online or by a simple phone call.'}
          </p>
        </div>
      </div>

      <HowItWork lang={lang} />
      <SmartFeature lang={lang} />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="bg-[#0f3321] text-white rounded-tl-md rounded-tr-[40px] rounded-br-md rounded-bl-[40px] px-8 py-10 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {isHi ? 'आज ही अपनी पहली बुकिंग शुरू करें' : 'Ready to book your first trip?'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/80 max-w-xl">
              {isHi
                ? 'रूट डालें, उपलब्ध वाहन व तय किराया देखें और तुरंत पुष्टि करें।'
                : 'Enter your route, compare transparent fares, and confirm instantly.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/services/goods-transport"
              className="inline-flex items-center gap-2 bg-[#f0a500] hover:bg-[#d99400] text-[#141c17] font-bold text-sm px-6 py-3 rounded-full transition-all"
            >
              {isHi ? 'माल परिवहन देखें' : 'Goods & Transport'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-3 rounded-full transition-all"
            >
              {isHi ? 'सभी सेवाएं' : 'All Services'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;
