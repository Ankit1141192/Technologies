import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';

const Terms = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  const sections = [
    {
      title: isHi ? '1. पारदर्शी किराया और बुकिंग' : '1. Transparent Pricing & Booking',
      body: isHi
        ? 'बुकिंग से पहले ही प्रति किमी, प्रति पैकेट या विज़िट शुल्क स्पष्ट रूप से दिखाया जाता है। किसी भी अतिरिक्त शुल्क की पहले से पुष्टि की जाती है।'
        : 'Per-km, per-packet, and visit rates are displayed clearly before confirmation. For custom quotes marked "Depends", the final fare is confirmed with you prior to dispatch.',
    },
    {
      title: isHi ? '2. सत्यापित साथी और सुरक्षा' : '2. Verified Partners & Safety',
      body: isHi
        ? 'हमारे नेटवर्क से जुड़ने वाले सभी चालकों और कारीगरों की पहचान पत्र और स्थानीय संदर्भ जाँच की जाती है।'
        : 'Every driver and local professional in our network undergoes government ID verification and local village reference checks before accepting bookings.',
    },
    {
      title: isHi ? '3. गोपनीयता और डेटा सुरक्षा' : '3. Privacy & Data Protection',
      body: isHi
        ? 'आपका मोबाइल नंबर, गाँव और बुकिंग विवरण केवल आपकी सेवा पूरी करने और सहायता टीम से संपर्क के लिए उपयोग किया जाता है।'
        : 'Your mobile number, village address, and trip details are used strictly to fulfill your booking and provide 24×7 customer support. We never sell your personal data.',
    },
    {
      title: isHi ? '4. सहायता और रद्दीकरण' : '4. Support & Cancellation',
      body: isHi
        ? 'किसी भी समय सहायता या बुकिंग बदलने के लिए 1800-200-4567 पर कॉल करें या हमारे सहायता केंद्र पर जाएं।'
        : 'You can modify or cancel a booking request before vehicle dispatch by calling 1800-200-4567 or reaching out through our Help Center.',
    },
  ];

  return (
    <div className="bg-[#f2f5ee] min-h-[calc(100vh-5rem)] pb-20">
      <div className="bg-white border-b border-[#e3e8dc]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#58635c] mb-4"
          >
            <Link to="/" className="hover:text-[#0f3321] font-medium">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9aa59d]" />
            <span className="font-bold text-[#141c17]">
              {isHi ? 'नियम और गोपनीयता' : 'Terms & Privacy'}
            </span>
          </nav>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1d6f3d] bg-[#d3ecdc] px-3 py-1 rounded-full mb-3">
            <ShieldCheck className="w-4 h-4" />
            {isHi ? 'विश्वास और पारदर्शिता' : 'Trust & Transparency'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141c17]">
            {isHi ? 'नियम और गोपनीयता नीति' : 'Terms of Service & Privacy Policy'}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 mt-10 space-y-5">
        {sections.map((s) => (
          <div
            key={s.title}
            className="bg-white rounded-2xl border border-[#dce3d5] p-6 sm:p-7 shadow-sm"
          >
            <h2 className="font-display text-xl font-extrabold text-[#141c17]">
              {s.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4a554f] leading-relaxed">
              {s.body}
            </p>
          </div>
        ))}
        <div className="pt-4">
          <Link
            to="/support"
            className="inline-flex items-center gap-2 bg-[#0f3321] hover:bg-[#174a30] text-white font-bold text-sm px-6 py-3 rounded-full"
          >
            {isHi ? 'सहायता केंद्र पर जाएं' : 'Go to Help Center'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Terms;
