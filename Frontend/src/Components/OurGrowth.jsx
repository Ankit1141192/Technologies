import { IMPACT_STATS } from '../data/Data';

const OurGrowth = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <section id="growth" className="relative bg-white overflow-hidden scroll-mt-20">
      {/* Curved Top Arch Transition from White into Forest Green */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block w-full h-10 sm:h-14 text-[#1d6f3d]"
        aria-hidden="true"
      >
        <path
          d="M0,66 Q720,-24 1440,66 L1440,80 L0,80 Z"
          fill="currentColor"
        />
      </svg>

      {/* Solid Mid-Forest Green Stats Band */}
      <div className="bg-[#1d6f3d] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 text-center">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm sm:text-[15px] text-white/90 font-medium">
                  {isHi ? stat.labelHi : stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurGrowth;
