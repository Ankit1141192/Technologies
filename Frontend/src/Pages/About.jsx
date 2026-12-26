import {
  ShieldCheck,
  HeartHandshake,
  IndianRupee,
  Languages,
  MapPin,
  Target,
  Eye,
  ArrowRight,
  Users,
} from 'lucide-react';

const VALUES = [
  {
    title: 'Trust & Verification',
    desc: 'Every driver, loader, and local technician completes ID and village reference checks.',
    icon: ShieldCheck,
  },
  {
    title: 'Fair & Upfront Pricing',
    desc: 'No surge exploitation during harvest season. Farmers and riders see honest rates upfront.',
    icon: IndianRupee,
  },
  {
    title: 'Rural Empowerment',
    desc: 'We create steady local income for tractor owners, auto drivers, and skilled village youth.',
    icon: HeartHandshake,
  },
  {
    title: 'Local Language First',
    desc: 'Simple Hindi and English experience built for effortless booking by app or phone call.',
    icon: Languages,
  },
];

const REGIONS = [
  { state: 'Punjab', villages: '210+ Villages', mandis: '32 Mandi Hubs' },
  { state: 'Uttar Pradesh', villages: '260+ Villages', mandis: '45 Mandi Hubs' },
  { state: 'Madhya Pradesh', villages: '180+ Villages', mandis: '28 Mandi Hubs' },
  { state: 'Haryana & Rajasthan', villages: '150+ Villages', mandis: '24 Mandi Hubs' },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#f8f7f4] border-t border-slate-200/80 py-16 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              About Har Gaon, Har Safar
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Bridging Every Village with Reliable Transport &amp; Local Skills
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              Founded with one simple belief — distance should never hold back a farmer’s harvest, a
              family’s urgent trip, or a village craftsman’s livelihood. Har Gaon, Har Safar connects
              rural India’s everyday needs with dependable local vehicles and verified professionals.
            </p>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Whether it is hauling wheat sacks to the mandi at dawn, calling an electrician before
              evening, or arranging a safe family auto to the railway station, our platform puts the
              entire village network one call or tap away.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm px-5 py-2.5 rounded-xl shadow-sm transition-colors"
              >
                Explore Services <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact-form"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                Partner With Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Our Mission</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Make farm transport, skilled home repairs, and safe passenger travel accessible and
                affordable across every gram panchayat in India.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center mb-4">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Our Vision</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Build India’s most trusted rural mobility ecosystem — empowering 10,000+ villages and
                creating dignified local employment.
              </p>
            </div>

            <div className="sm:col-span-2 bg-gradient-to-br from-[#0b1726] to-[#123325] text-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
                <MapPin className="w-4 h-4" /> Active Rural Network
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {REGIONS.map((region) => (
                  <div key={region.state} className="bg-white/10 rounded-xl p-3 border border-white/10">
                    <div className="font-bold text-sm text-white">{region.state}</div>
                    <div className="text-xs text-emerald-300 mt-1">{region.villages}</div>
                    <div className="text-[11px] text-slate-300">{region.mandis}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{val.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Join as Partner Banner */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-400 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg shadow-amber-500/20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-900/80 mb-2">
              <Users className="w-4 h-4" /> Drive or Work With Us
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Own a Pickup, Tractor, Auto, or Local Trade Skill?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-900/85">
              Join 12,000+ verified rural partners earning steady daily bookings directly from nearby villages.
            </p>
          </div>
          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors shrink-0"
          >
            Register as Partner <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
