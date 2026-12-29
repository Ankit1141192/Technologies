import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import Testimonials from '../Components/Testimonials';
import OurGrowth from '../Components/OurGrowth';

const TestimonialsPage = ({ lang = 'en' }) => {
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
              {isHi ? 'लोगों के अनुभव' : 'Testimonials'}
            </span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141c17] tracking-tight">
            {isHi ? 'किसानों और परिवारों का भरोसा' : 'Trusted by farmers & families'}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4a554f] max-w-2xl">
            {isHi
              ? 'हर दिन हजारों लोग माल ढुलाई, कारीगर सेवाओं और सुरक्षित यात्रा के लिए हम पर भरोसा करते हैं।'
              : 'Real stories from villagers, transporters and families using Har Gaon, Har Safar every day.'}
          </p>
        </div>
      </div>

      <Testimonials lang={lang} />
      <OurGrowth lang={lang} />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 text-center">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 bg-[#1d6f3d] hover:bg-[#165930] text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-md transition-all"
        >
          {isHi ? 'सेवाएं देखें और बुक करें' : 'Explore all services'}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};

export default TestimonialsPage;
