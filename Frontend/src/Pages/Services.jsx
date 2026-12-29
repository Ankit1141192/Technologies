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
  PhoneCall,
} from 'lucide-react';

const SERVICE_SECTIONS = [
  {
    id: 'goods',
    hindi: 'माल',
    title: 'Goods and farm transport',
    subtitle:
      'Move wheat, paddy, vegetables, fertilizers, seeds and bulk village goods reliably from field to mandi.',
    waveBg: '#fdebc1',
    hindiColor: '#8a5a00',
    iconBg: 'bg-[#f0a500] text-[#141c17]',
    button: 'bg-[#f0a500] hover:bg-[#d99400] text-[#141c17]',
    items: [
      { name: 'Pickup & Mini Trucks', price: 'From ₹18 / km', desc: 'Ideal for 1–2 ton harvest loads, dairy crates & shop stock.', icon: Truck },
      { name: 'Tractor & Trolley', price: 'From ₹450 / trip', desc: 'Built for muddy farm tracks and heavy bulk grain transport.', icon: Tractor },
      { name: 'Farm-to-Mandi Direct', price: 'Fixed Mandi Rates', desc: 'Doorstep loading with live route tracking to mandi.', icon: Wheat },
      { name: 'Local Goods Shifting', price: 'From ₹300 / trip', desc: 'Safe delivery of seeds, cement, hardware & household goods.', icon: Package },
    ],
  },
  {
    id: 'professional',
    hindi: 'काम',
    title: 'Local professionals',
    subtitle:
      'Hire verified skilled workers from your own block for home repairs and farm equipment maintenance.',
    waveBg: '#d3ecdc',
    hindiColor: '#175c32',
    iconBg: 'bg-[#1d6f3d] text-white',
    button: 'bg-[#1d6f3d] hover:bg-[#165930] text-white',
    items: [
      { name: 'Electricians', price: 'Visit ₹149', desc: 'Home wiring, motor starters, inverter setup & voltage fixes.', icon: Zap },
      { name: 'Plumbers', price: 'Visit ₹149', desc: 'Pipe leakage, overhead tanks, borewell lines & bathroom fittings.', icon: Droplets },
      { name: 'Painters & Masons', price: 'Free Estimate', desc: 'Interior/exterior wall painting, plaster & waterproof coating.', icon: Paintbrush },
      { name: 'Agri Mechanics', price: 'Visit ₹199', desc: 'On-spot repair for tractors, water pumps, threshers & sprayers.', icon: Settings },
    ],
  },
  {
    id: 'passenger',
    hindi: 'सफ़र',
    title: 'Passenger rides',
    subtitle:
      'Safe, punctual and verified rides connecting villages to towns, hospitals, schools and railway stations.',
    waveBg: '#dbe5f7',
    hindiColor: '#1d3c6b',
    iconBg: 'bg-[#132a46] text-white',
    button: 'bg-[#132a46] hover:bg-[#0e2036] text-white',
    items: [
      { name: 'Auto-Rickshaws', price: 'From ₹12 / km', desc: 'Quick everyday rides to nearby markets, banks, and schools.', icon: Navigation },
      { name: 'E-Rickshaws', price: 'From ₹10 / km', desc: 'Quiet, eco-friendly and budget-friendly short village travel.', icon: Bus },
      { name: 'Cars & Cabs', price: 'From ₹14 / km', desc: 'AC sedans & hatchbacks for hospital visits or station drops.', icon: Car },
      { name: 'Family Vans (7+ Seater)', price: 'From ₹18 / km', desc: 'Spacious group travel for weddings, festivals, and family trips.', icon: Users },
    ],
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services-catalog" className="bg-[#f2f5ee] py-16 lg:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#141c17] tracking-tight">
            All services
          </h1>
          <p className="mt-3 text-[#4a554f] text-base sm:text-lg">
            Upfront pricing, verified local partners, and easy phone or online booking.
          </p>
        </div>

        {selectedService && (
          <div className="mb-10 bg-white border border-[#cfe0d3] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm animate-fadeIn">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#1d6f3d] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-extrabold text-[#0f3321]">
                  Booking started for {selectedService}
                </h4>
                <p className="text-sm text-[#4a554f]">
                  Call our 24×7 toll-free desk to confirm pickup time instantly.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="tel:18002004567"
                className="inline-flex items-center gap-1.5 bg-[#1d6f3d] hover:bg-[#165930] text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
              >
                <PhoneCall className="w-4 h-4" /> 1800-200-4567
              </a>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="text-xs font-semibold text-[#58635c] hover:text-[#141c17] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        <div className="space-y-16">
          {SERVICE_SECTIONS.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="font-display text-sm font-extrabold px-3.5 py-1 rounded-full"
                  style={{ backgroundColor: section.waveBg, color: section.hindiColor }}
                >
                  {section.hindi}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141c17]">
                {section.title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#4a554f] max-w-2xl mb-7">
                {section.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="bg-white rounded-tl-md rounded-tr-[28px] rounded-br-md rounded-bl-[28px] border border-[#e6ebe0] p-6 flex flex-col shadow-[0_8px_24px_-14px_rgba(15,46,31,0.1)] hover:-translate-y-0.5 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className={`w-11 h-11 rounded-full ${section.iconBg} flex items-center justify-center shrink-0`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-[#141c17] bg-[#f2f5ee] border border-[#e2e7dc] px-2.5 py-1 rounded-full">
                          {item.price}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#141c17]">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#4a554f] leading-relaxed flex-1">
                        {item.desc}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedService(item.name)}
                        className={`mt-5 w-full py-2.5 px-4 rounded-full text-sm font-bold transition-colors cursor-pointer ${section.button}`}
                      >
                        Book now
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
