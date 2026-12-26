import { useState } from 'react';
import {
  Truck,
  Tractor,
  Package,
  Wheat,
  Zap,
  Droplets,
  Paintbrush,
  Settings,
  Car,
  Users,
  Bus,
  Navigation,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

const SERVICE_SECTIONS = [
  {
    id: 'goods',
    badge: 'Service 01',
    title: 'Goods, Agriculture & Local Transportation',
    subtitle:
      'Move wheat, paddy, vegetables, fertilizers, seeds, and bulk village goods reliably from farm gate to mandi.',
    accent: 'emerald',
    items: [
      { name: 'Pickup & Mini Trucks', price: 'From ₹18 / km', desc: 'Ideal for 1–2 ton harvest loads, dairy crates & shop stock.', icon: Truck },
      { name: 'Tractor & Trolley', price: 'From ₹450 / trip', desc: 'Built for muddy farm tracks and heavy bulk grain transport.', icon: Tractor },
      { name: 'Farm-to-Mandi Direct', price: 'Fixed Mandi Rates', desc: 'Doorstep loading with live GPS route tracking to mandi.', icon: Wheat },
      { name: 'Local Goods Shifting', price: 'From ₹300 / trip', desc: 'Safe delivery of seeds, cement, hardware & household goods.', icon: Package },
    ],
  },
  {
    id: 'professional',
    badge: 'Service 02',
    title: 'Local Professional Services',
    subtitle:
      'Hire background-verified skilled workers from your own block for home repairs and farm equipment maintenance.',
    accent: 'amber',
    items: [
      { name: 'Electricians', price: 'Visit ₹149', desc: 'Home wiring, motor starters, inverter setup & voltage fixes.', icon: Zap },
      { name: 'Plumbers', price: 'Visit ₹149', desc: 'Pipe leakage, overhead tanks, borewell lines & bathroom fittings.', icon: Droplets },
      { name: 'Painters & Masons', price: 'Free Estimate', desc: 'Interior/exterior wall painting, plaster & waterproof coating.', icon: Paintbrush },
      { name: 'Agri Mechanics', price: 'Visit ₹199', desc: 'On-spot repair for tractors, water pumps, threshers & sprayers.', icon: Settings },
    ],
  },
  {
    id: 'passenger',
    badge: 'Service 03',
    title: 'Passenger Ride Booking',
    subtitle:
      'Comfortable, punctual, and verified rides connecting villages to towns, hospitals, schools, and railway stations.',
    accent: 'slate',
    items: [
      { name: 'Auto-Rickshaws', price: 'From ₹12 / km', desc: 'Quick everyday rides to nearby markets, banks, and schools.', icon: Navigation },
      { name: 'E-Rickshaws', price: 'From ₹10 / km', desc: 'Eco-friendly, quiet, and budget-friendly short village travel.', icon: Bus },
      { name: 'Cars & Cabs', price: 'From ₹14 / km', desc: 'AC sedans & hatchbacks for hospital visits or station drops.', icon: Car },
      { name: 'Family Vans (7+ Seater)', price: 'From ₹18 / km', desc: 'Spacious group travel for weddings, festivals, and family trips.', icon: Users },
    ],
  },
];

const accentClasses = {
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: 'bg-emerald-600 text-white',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    border: 'hover:border-emerald-400',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    icon: 'bg-amber-500 text-slate-950',
    button: 'bg-amber-500 hover:bg-amber-600 text-slate-950',
    border: 'hover:border-amber-400',
  },
  slate: {
    badge: 'bg-slate-200 text-slate-800 border-slate-300',
    icon: 'bg-slate-900 text-amber-400',
    button: 'bg-slate-900 hover:bg-slate-800 text-white',
    border: 'hover:border-slate-500',
  },
};

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="bg-white border-t border-slate-200/80 py-16 lg:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Complete Rural Platform
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Explore All Services
          </h2>
          <p className="mt-2.5 text-slate-600 text-base">
            Transparent pricing, verified local partners, and instant phone or web booking.
          </p>
        </div>

        {/* Inline confirmation toast when user clicks a service booking button */}
        {selectedService && (
          <div className="mb-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeIn">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-emerald-950">
                  Booking initiated for {selectedService}
                </h4>
                <p className="text-sm text-emerald-800">
                  Use the booking form at the top or call our 24×7 toll-free desk to confirm pickup time instantly.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="tel:18002004567"
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
              >
                <PhoneCall className="w-4 h-4" /> 1800-200-4567
              </a>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        <div className="space-y-16">
          {SERVICE_SECTIONS.map((section) => {
            const style = accentClasses[section.accent];
            return (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                  <div className="max-w-2xl">
                    <span
                      className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${style.badge}`}
                    >
                      {section.badge}
                    </span>
                    <h3 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {section.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                      {section.subtitle}
                    </p>
                  </div>
                  <a
                    href="#home"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700 shrink-0"
                  >
                    Quick booking bar <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className={`bg-[#f8f7f4] rounded-2xl border border-slate-200/80 ${style.border} p-5 flex flex-col transition-all duration-200 hover:bg-white hover:shadow-lg`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className={`w-11 h-11 rounded-xl ${style.icon} flex items-center justify-center`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                            {item.price}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900">{item.name}</h4>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                          {item.desc}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedService(item.name)}
                          className={`mt-5 w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${style.button}`}
                        >
                          Book {item.name.split(' ')[0]}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
