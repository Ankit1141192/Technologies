import { HOW_IT_WORKS } from '../data/Data';

const HowItWork = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <section id="how-it-works" className="bg-white pt-16 pb-16 sm:pt-20 sm:pb-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <h2 className="font-display text-3xl sm:text-[38px] font-extrabold text-[#141c17] tracking-tight mb-10 sm:mb-12">
          {isHi ? 'यह कैसे काम करता है' : 'How it works'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="relative">
              {/* Numbered Circle + Dashed Forest Connector Line */}
              <div className="flex items-center mb-5">
                <div className="w-11 h-11 rounded-full bg-[#f0a500] text-[#141c17] font-display text-lg font-extrabold flex items-center justify-center shrink-0 shadow-sm">
                  {item.step}
                </div>
                <div
                  className="hidden sm:block flex-1 ml-3 border-t-2 border-dashed border-[#1d6f3d]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-display text-lg sm:text-[19px] font-extrabold text-[#141c17]">
                {isHi ? item.titleHi : item.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#4a554f] leading-relaxed max-w-[230px]">
                {isHi ? item.descHi : item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWork;
