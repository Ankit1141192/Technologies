import { SMART_FEATURES } from '../data/Data';

const SmartFeature = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <section className="bg-[#f2f5ee] pt-16 pb-8 sm:pt-20 sm:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <h2 className="font-display text-3xl sm:text-[38px] font-extrabold text-[#141c17] tracking-tight mb-9 sm:mb-11">
          {isHi ? 'गाँव की सड़कों के लिए बनाया गया' : 'Built for village roads'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SMART_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-tl-md rounded-tr-[28px] rounded-br-md rounded-bl-[28px] px-6 py-7 shadow-[0_8px_24px_-14px_rgba(15,46,31,0.1)] border border-[#e6ebe0] hover:border-[#1d6f3d]/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              <h3 className="font-display text-lg font-extrabold text-[#141c17]">
                {isHi ? feature.titleHi : feature.title}
              </h3>
              <p className="mt-2 text-sm text-[#4a554f] leading-relaxed">
                {isHi ? feature.descriptionHi : feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartFeature;
