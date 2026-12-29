import { Truck, Wrench, User } from 'lucide-react';

const SERVICE_CARDS = [
  {
    id: 'goods',
    bookingValue: 'goods',
    href: '#booking-bar',
    hindiLabel: 'माल',
    title: 'Goods and farm transport',
    titleHi: 'माल और कृषि परिवहन',
    description:
      'Move grain, harvest and seeds from field to mandi with no hidden charges.',
    descriptionHi:
      'अनाज, फसल और बीज खेत से मंडी तक बिना किसी छिपे शुल्क के पहुंचाएं।',
    cta: 'Book transport',
    ctaHi: 'परिवहन बुक करें',
    icon: Truck,
    waveBg: '#fdebc1',
    hindiColor: '#8a5a00',
    iconBg: 'bg-[#f0a500] text-[#141c17]',
    ctaStyle: 'bg-[#f0a500] hover:bg-[#d99400] text-[#141c17]',
  },
  {
    id: 'professional',
    bookingValue: 'professional',
    href: '#booking-bar',
    hindiLabel: 'काम',
    title: 'Local professionals',
    titleHi: 'स्थानीय कारीगर सेवाएं',
    description:
      'Verified electricians, plumbers, painters and mechanics, same day.',
    descriptionHi:
      'सत्यापित इलेक्ट्रीशियन, प्लंबर, पेंटर और मैकेनिक, उसी दिन घर पर।',
    cta: 'Hire now',
    ctaHi: 'अभी बुलाएं',
    icon: Wrench,
    waveBg: '#d3ecdc',
    hindiColor: '#175c32',
    iconBg: 'bg-[#1d6f3d] text-white',
    ctaStyle: 'bg-[#1d6f3d] hover:bg-[#165930] text-white',
  },
  {
    id: 'passenger',
    bookingValue: 'passenger',
    href: '#booking-bar',
    hindiLabel: 'सफ़र',
    title: 'Passenger rides',
    titleHi: 'यात्री सवारी बुकिंग',
    description:
      'Trusted village drivers and fixed fares for families and workers.',
    descriptionHi:
      'परिवारों और कामगारों के लिए भरोसेमंद ग्रामीण चालक और तय किराया।',
    cta: 'Book ride',
    ctaHi: 'सवारी बुक करें',
    icon: User,
    waveBg: '#dbe5f7',
    hindiColor: '#1d3c6b',
    iconBg: 'bg-[#132a46] text-white',
    ctaStyle: 'bg-[#132a46] hover:bg-[#0e2036] text-white',
  },
];

const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Choose service',
    titleHi: 'सेवा चुनें',
    desc: 'Goods, a local worker or a ride.',
    descHi: 'माल वाहन, स्थानीय कारीगर या सवारी चुनें।',
  },
  {
    step: '2',
    title: 'Book by app or call',
    titleHi: 'ऐप या कॉल से बुक करें',
    desc: 'Set your village and confirm the price.',
    descHi: 'अपना गाँव बताएं और तय किराया पक्का करें।',
  },
  {
    step: '3',
    title: 'Track your pickup',
    titleHi: 'पिकअप ट्रैक करें',
    desc: 'A nearby partner arrives with live updates.',
    descHi: 'नज़दीकी साथी लाइव अपडेट के साथ पहुँचता है।',
  },
  {
    step: '4',
    title: 'Complete and pay',
    titleHi: 'काम पूरा और भुगतान',
    desc: 'Pay by cash or UPI when the job is done.',
    descHi: 'काम पूरा होने पर नकद या UPI से भुगतान करें।',
  },
];

const IMPACT_STATS = [
  { value: '50,000+', label: 'Farmers served', labelHi: 'किसानों की सेवा' },
  { value: '12,000+', label: 'Verified drivers', labelHi: 'सत्यापित चालक' },
  { value: '800+', label: 'Villages connected', labelHi: 'जुड़े हुए गाँव' },
  { value: '2.5M+', label: 'Tons delivered', labelHi: 'टन माल पहुँचाया' },
];

const SMART_FEATURES = [
  {
    title: 'Book by phone',
    titleHi: 'फ़ोन से बुकिंग',
    description: 'No smartphone needed. Call in Hindi or English.',
    descriptionHi: 'स्मार्टफ़ोन ज़रूरी नहीं। हिंदी या अंग्रेज़ी में कॉल करें।',
  },
  {
    title: 'Live tracking',
    titleHi: 'लाइव ट्रैकिंग',
    description: 'Follow your vehicle and cargo on every trip.',
    descriptionHi: 'हर यात्रा में अपने वाहन और माल की स्थिति देखें।',
  },
  {
    title: 'Fair pricing',
    titleHi: 'सही और तय किराया',
    description: 'Upfront fares, even in harvest season.',
    descriptionHi: 'फ़सल के मौसम में भी पहले से तय किराया।',
  },
  {
    title: 'Verified drivers',
    titleHi: 'सत्यापित चालक',
    description: 'ID and village reference checks.',
    descriptionHi: 'पहचान पत्र और गाँव के संदर्भ की जाँच।',
  },
];

const TESTIMONIALS = [
  {
    name: 'Ram Singh',
    role: 'Farmer, Punjab',
    roleHi: 'किसान, पंजाब',
    quote:
      'My grain sacks reached the mandi right on time before auction closed.',
    quoteHi:
      'नीलामी बंद होने से पहले ही मेरे अनाज की बोरियाँ समय पर मंडी पहुँच गईं।',
  },
  {
    name: 'Sunil Kumar',
    role: 'Transporter, UP',
    roleHi: 'ट्रांसपोर्टर, उत्तर प्रदेश',
    quote:
      'Fair pricing and regular daily trips between nearby villages.',
    quoteHi:
      'आस-पास के गाँवों के बीच सही किराया और रोज़ाना नियमित फेरे मिलते हैं।',
  },
  {
    name: 'Savita Devi',
    role: 'Passenger, MP',
    roleHi: 'यात्री, मध्य प्रदेश',
    quote:
      'Safe rides for our family to the hospital and railway station.',
    quoteHi:
      'अस्पताल और रेलवे स्टेशन के लिए हमारे परिवार को सुरक्षित सवारी मिलती है।',
  },
];

const REGIONS = [
  { state: 'Punjab', stateHi: 'पंजाब', villages: '210+ villages', villagesHi: '210+ गाँव' },
  { state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', villages: '260+ villages', villagesHi: '260+ गाँव' },
  { state: 'Madhya Pradesh', stateHi: 'मध्य प्रदेश', villages: '180+ villages', villagesHi: '180+ गाँव' },
  { state: 'Haryana & Rajasthan', stateHi: 'हरियाणा व राजस्थान', villages: '150+ villages', villagesHi: '150+ गाँव' },
];

const FAQS = [
  {
    q: 'Can I book without a smartphone?',
    qHi: 'क्या मैं बिना स्मार्टफ़ोन के बुकिंग कर सकता हूँ?',
    a: 'Yes. Call 1800-200-4567 with your village, load and destination mandi.',
    aHi: 'हाँ। अपने गाँव, माल और मंडी की जानकारी के साथ 1800-200-4567 पर कॉल करें।',
  },
  {
    q: 'Are there extra charges in harvest season?',
    qHi: 'क्या फ़सल के मौसम में कोई अतिरिक्त शुल्क लगता है?',
    a: 'No. The fare is confirmed before you book.',
    aHi: 'नहीं। बुकिंग से पहले ही पूरा किराया तय कर दिया जाता है।',
  },
  {
    q: 'How are drivers verified?',
    qHi: 'चालकों का सत्यापन कैसे किया जाता है?',
    a: 'Each one completes ID and village reference checks.',
    aHi: 'हर चालक की सरकारी पहचान और स्थानीय गाँव संदर्भ जाँच होती है।',
  },
];

export { SERVICE_CARDS, HOW_IT_WORKS, IMPACT_STATS, SMART_FEATURES, TESTIMONIALS, REGIONS, FAQS };
