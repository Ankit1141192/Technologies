import { TESTIMONIALS } from '../data/Data';

const Testimonials = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <section
      id="testimonials"
      className="bg-[#f2f5ee] pt-14 pb-16 sm:pt-16 sm:pb-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <h2 className="font-display text-3xl sm:text-[38px] font-extrabold text-[#141c17] tracking-tight mb-9 sm:mb-11">
          {isHi ? 'हमारे ग्राहकों का अनुभव' : 'What our customers say'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="flex flex-col">
              <blockquote className="bg-white rounded-tl-md rounded-tr-[28px] rounded-br-md rounded-bl-[28px] px-7 py-7 shadow-[0_8px_24px_-14px_rgba(15,46,31,0.1)] border border-[#e6ebe0] text-[15px] text-[#28332c] leading-relaxed flex-1">
                “{isHi ? item.quoteHi : item.quote}”
              </blockquote>
              <figcaption className="mt-4 pl-1">
                <div className="font-display text-base font-extrabold text-[#141c17]">
                  {item.name}
                </div>
                <div className="text-xs sm:text-sm text-[#58635c] font-medium">
                  {isHi ? item.roleHi : item.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
