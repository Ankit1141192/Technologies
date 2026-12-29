import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { FAQS } from '../data/Data';

const Support = ({ lang = 'en', standalone = false, focusContact = false }) => {
  const isHi = lang === 'hi';
  const [openFaq, setOpenFaq] = useState(0);
  const [ticket, setTicket] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (focusContact) {
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 300);
    }
  }, [focusContact]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const refId = `HGHS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef({ id: refId, name: ticket.name.trim() });
    setTicket({ name: '', phone: '', message: '' });
  };

  return (
    <section
      id="support"
      className={`bg-[#f2f5ee] ${standalone ? 'pb-20' : 'pt-8 pb-20 sm:pt-12 sm:pb-24'} scroll-mt-20`}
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
                {focusContact
                  ? isHi
                    ? 'संपर्क करें'
                    : 'Contact us'
                  : isHi
                  ? 'सहायता'
                  : 'Support'}
              </span>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141c17] tracking-tight">
              {focusContact
                ? isHi
                  ? 'हमसे संपर्क करें'
                  : 'Contact us'
                : isHi
                ? 'सहायता केंद्र'
                : 'Help & Support Center'}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#4a554f] max-w-2xl">
              {isHi
                ? 'किसी भी बुकिंग, किराए या यात्रा से जुड़े सवाल के लिए 24×7 सहायता उपलब्ध है।'
                : '24×7 assistance for bookings, fare queries, partner registration, and trip safety.'}
            </p>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Questions, answered */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-[38px] font-extrabold text-[#141c17] tracking-tight mb-7 sm:mb-8">
              {isHi ? 'सवाल, और उनके जवाब' : 'Questions, answered'}
            </h2>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-2xl border border-[#e6ebe0] shadow-[0_6px_20px_-14px_rgba(15,46,31,0.12)] overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center gap-3.5 text-left px-6 py-4.5 cursor-pointer hover:bg-[#fafcf8] transition-colors"
                    >
                      <span
                        className={`text-xs text-[#141c17] transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-90 text-[#1d6f3d]' : ''
                        }`}
                        aria-hidden="true"
                      >
                        ▸
                      </span>
                      <span className="font-display text-base sm:text-[17px] font-extrabold text-[#141c17]">
                        {isHi ? faq.qHi : faq.q}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-11 pb-5 text-sm sm:text-[15px] text-[#4a554f] leading-relaxed animate-fadeIn">
                        {isHi ? faq.aHi : faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-sm sm:text-[15px] text-[#141c17]">
              <span className="font-bold">
                {isHi ? 'यात्रा के दौरान आपात स्थिति?' : 'Emergency on a trip?'}
              </span>{' '}
              {isHi ? (
                <>
                  कॉल करें{' '}
                  <a href="tel:18002004567" className="font-bold text-[#0f3321] hover:underline">
                    1800-200-4567
                  </a>{' '}
                  और 9 दबाएं।
                </>
              ) : (
                <>
                  Call{' '}
                  <a href="tel:18002004567" className="font-bold text-[#0f3321] hover:underline">
                    1800-200-4567
                  </a>{' '}
                  and press 9.
                </>
              )}
            </p>
          </div>

          {/* Right: Contact us Card */}
          <div id="contact-form" className="lg:col-span-5 scroll-mt-24">
            <div className="bg-white rounded-[28px] border border-[#e6ebe0] p-7 sm:p-8 shadow-[0_14px_38px_-14px_rgba(15,46,31,0.12)]">
              <h3 className="font-display text-2xl font-extrabold text-[#141c17] mb-5">
                {isHi ? 'संपर्क करें' : 'Contact us'}
              </h3>

              {submittedRef ? (
                <div className="bg-[#f2f5ee] border border-[#cfe0d3] rounded-2xl p-6 text-center animate-fadeIn">
                  <CheckCircle2 className="w-11 h-11 text-[#1d6f3d] mx-auto mb-3" />
                  <h4 className="font-display text-lg font-extrabold text-[#0f3321]">
                    {isHi ? `धन्यवाद, ${submittedRef.name}!` : `Thank you, ${submittedRef.name}!`}
                  </h4>
                  <p className="mt-1 text-sm text-[#4a554f]">
                    {isHi
                      ? 'आपका अनुरोध दर्ज हो गया है। हमारी टीम जल्द ही आपको कॉल करेगी।'
                      : 'Your request has been received. Our team will call you shortly.'}
                  </p>
                  <div className="mt-4 inline-block bg-white border border-[#d7ddd2] px-4 py-1.5 rounded-full text-xs font-bold text-[#141c17]">
                    ID: {submittedRef.id}
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="bg-[#1d6f3d] hover:bg-[#165930] text-white font-bold text-sm px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      {isHi ? 'नया अनुरोध भेजें' : 'Send another request'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-[#141c17] mb-1.5"
                    >
                      {isHi ? 'पूरा नाम' : 'Full name'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={ticket.name}
                      onChange={(e) => setTicket((p) => ({ ...p, name: e.target.value }))}
                      className="w-full bg-white border border-[#d7ddd2] rounded-xl px-3.5 py-2.5 text-sm text-[#141c17] focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/30 focus:border-[#1d6f3d]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold text-[#141c17] mb-1.5"
                    >
                      {isHi ? 'मोबाइल नंबर' : 'Mobile number'}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      pattern="[0-9+\-\s]{10,15}"
                      value={ticket.phone}
                      onChange={(e) => setTicket((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full bg-white border border-[#d7ddd2] rounded-xl px-3.5 py-2.5 text-sm text-[#141c17] focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/30 focus:border-[#1d6f3d]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#141c17] mb-1.5"
                    >
                      {isHi ? 'हम आपकी क्या मदद कर सकते हैं?' : 'How can we help?'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={ticket.message}
                      onChange={(e) => setTicket((p) => ({ ...p, message: e.target.value }))}
                      className="w-full bg-white border border-[#d7ddd2] rounded-xl px-3.5 py-2.5 text-sm text-[#141c17] focus:outline-none focus:ring-2 focus:ring-[#1d6f3d]/30 focus:border-[#1d6f3d] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f0a500] hover:bg-[#d99400] text-[#141c17] font-bold text-sm sm:text-[15px] py-3 px-6 rounded-full shadow-sm transition-all cursor-pointer"
                  >
                    {isHi ? 'अनुरोध भेजें' : 'Send request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;
