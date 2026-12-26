import {
  Truck,
  Wrench,
  Car,
  Smartphone,
  MapPin,
  Tag,
  ShieldCheck,
  Star,
  ArrowRight,
  UserCheck,
  CalendarCheck,
  Navigation,
  CheckCircle2,
} from 'lucide-react';
import HeroSection from '../Components/HeroSection';

const SERVICE_CARDS = [
  {
    id: 'goods',
    href: '#goods',
    title: 'Goods, Agriculture & Local Transportation',
    description:
      'Bulk transport of grain, harvest, seeds, and farm produce directly from fields to mandis.',
    cta: 'Book Transport',
    icon: Truck,
    accent: 'from-amber-50 to-emerald-50 border-amber-200/70',
    iconBg: 'bg-amber-500 text-slate-950',
  },
  {
    id: 'professional',
    href: '#professional',
    title: 'Local Professional Services',
    description:
      'Book skilled local electricians, plumbers, painters, tractor operators, and agri-mechanics.',
    cta: 'Hire Now',
    icon: Wrench,
    accent: 'from-emerald-50 to-teal-50 border-emerald-200/70',
    iconBg: 'bg-emerald-600 text-white',
  },
  {
    id: 'passenger',
    href: '#passenger',
    title: 'Passenger Ride Booking',
    description:
      'Safe, affordable travel for families, workers, and village group trips anytime you need.',
    cta: 'Book Ride',
    icon: Car,
    accent: 'from-amber-50 to-orange-50 border-orange-200/70',
    iconBg: 'bg-slate-900 text-amber-400',
  },
];

const SMART_FEATURES = [
  {
    title: 'Easy Mobile & Call Booking',
    description: 'Book via app or a single toll-free phone call in Hindi or English.',
    icon: Smartphone,
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    title: 'Live Location Tracking',
    description: 'Track your vehicle, driver, and farm cargo in real time on every trip.',
    icon: MapPin,
    color: 'text-amber-600 bg-amber-50',
  },
  {
    title: 'Fixed & Fair Pricing',
    description: 'Direct upfront fares with zero hidden charges or mandi surprises.',
    icon: Tag,
    color: 'text-orange-600 bg-orange-50',
  },
  {
    title: 'Verified Local Drivers',
    description: 'Trusted, ID-verified drivers and workers from your own area.',
    icon: ShieldCheck,
    color: 'text-teal-600 bg-teal-50',
  },
];

const IMPACT_STATS = [
  { value: '50,000+', label: 'Farmers Served' },
  { value: '12,000+', label: 'Verified Drivers' },
  { value: '800+', label: 'Villages Connected' },
  { value: '2.5M+ Tons', label: 'Harvest Delivered Safely' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Service',
    desc: 'Select goods transport, a skilled local worker, or a passenger ride.',
    icon: UserCheck,
  },
  {
    step: '02',
    title: 'Book via App or Call',
    desc: 'Pick your village location and confirm an upfront fixed price.',
    icon: CalendarCheck,
  },
  {
    step: '03',
    title: 'Live Pickup & Tracking',
    desc: 'A verified nearby partner arrives on time with live route updates.',
    icon: Navigation,
  },
  {
    step: '04',
    title: 'Safe Delivery & Pay',
    desc: 'Pay easily with cash or UPI once your delivery or work is complete.',
    icon: CheckCircle2,
  },
];

const TESTIMONIALS = [
  {
    name: 'Ram Singh',
    role: 'Farmer, Punjab',
    initials: 'RS',
    avatarBg: 'bg-emerald-600',
    quote:
      'My grain sacks reached the mandi right on time before auction closed. Very easy to book by phone!',
  },
  {
    name: 'Sunil Kumar',
    role: 'Transporter, UP',
    initials: 'SK',
    avatarBg: 'bg-amber-500 text-slate-950',
    quote:
      'Fair pricing and regular daily trips between nearby villages. Best platform for rural drivers.',
  },
  {
    name: 'Savita Devi',
    role: 'Passenger, MP',
    initials: 'SD',
    avatarBg: 'bg-slate-800',
    quote:
      'Safe and convenient passenger rides for our village family trips to the hospital and railway station.',
  },
];

const HomePage = () => {
  return (
    <div className="bg-[#f8f7f4]">
      {/* Dedicated Carousel Hero Component */}
      <HeroSection />

      {/* Our Services Overview (Matching Reference Image) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Services
          </h2>
          <p className="mt-2.5 text-slate-600 text-base sm:text-lg">
            Reliable transport for goods, farm produce, local professionals, and people across every village.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div
                  className={`h-40 bg-gradient-to-br ${card.accent} border-b flex items-center justify-center relative`}
                >
                  <div
                    className={`w-20 h-20 rounded-2xl ${card.iconBg} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-10 h-10" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 text-center">
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">{card.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {card.description}
                  </p>
                  <div className="mt-6">
                    <a
                      href={card.href}
                      className="inline-flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm px-6 py-2.5 rounded-xl shadow-sm transition-all"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white border-y border-slate-200/70 py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Simple 4-Step Process
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative bg-[#f8f7f4] rounded-2xl p-6 border border-slate-200/80 hover:border-amber-400 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-300">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Features for Rural India */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Smart Features for Rural India
          </h2>
          <p className="mt-2.5 text-slate-600">
            Designed to work smoothly even on simple phones and low-network village roads.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SMART_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center ${feature.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Growth & Impact Gradient Banner (Matching Reference Image) */}
      <section
        id="growth"
        className="bg-gradient-to-r from-[#1e7a3c] via-[#5c862c] to-[#b5871e] text-white py-14 sm:py-16 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Our Growth &amp; Impact
          </h2>
          <p className="mt-2 text-white/85 text-sm sm:text-base font-medium">
            Connecting Rural Bharat Every Single Day
          </p>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl py-6 px-4"
              >
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-amber-100 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Our Customers Say (Testimonials) */}
      <section
        id="testimonials"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 scroll-mt-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our Customers Say
          </h2>
          <div className="mt-3 inline-flex items-center gap-2 bg-white border border-amber-200 px-4 py-1.5 rounded-full shadow-sm">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-800">
              4.8 Rating from 50,000+ Users
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div
                  className={`w-12 h-12 rounded-full ${item.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0`}
                >
                  {item.initials}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{item.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">{item.role}</p>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed flex-1">“{item.quote}”</p>
              <div className="mt-4 flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
