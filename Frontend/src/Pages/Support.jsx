import { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MessageCircle,
  MapPin,
  Search,
  ChevronDown,
  ShieldAlert,
  CheckCircle2,
  Send,
  Clock,
} from 'lucide-react';

const FAQS = [
  {
    category: 'Booking',
    q: 'How can I book a pickup truck or tractor if I do not have a smartphone?',
    a: 'Simply dial our 24×7 toll-free helpline 1800-200-4567. Tell our support executive your village name, crop load, and destination mandi — we will confirm the vehicle and share the driver’s phone number by SMS.',
  },
  {
    category: 'Pricing',
    q: 'Are there any hidden charges or extra fees during harvest season?',
    a: 'No. You see the fixed, upfront fare before confirming any trip. Only mutually agreed loading/unloading help or extended waiting hours are billed transparently.',
  },
  {
    category: 'Safety',
    q: 'How are drivers and local service professionals verified?',
    a: 'Every partner submits government ID, vehicle registration, driving license (for transport), and passes a local block/village reference check before receiving bookings.',
  },
  {
    category: 'Payments',
    q: 'What payment methods are accepted?',
    a: 'You can pay safely in cash directly after delivery or work completion, or use UPI (PhonePe, Google Pay, Paytm). Digital receipts are available on request.',
  },
  {
    category: 'Cancellations',
    q: 'Can I reschedule or cancel a booking?',
    a: 'Yes, free cancellation or rescheduling is available up to 30 minutes before pickup. For urgent weather or harvest changes, call our helpline and we will adjust the slot right away.',
  },
];

const CONTACT_CHANNELS = [
  {
    title: '24×7 Toll-Free Call',
    value: '1800-200-4567',
    note: 'Book or get help in Hindi & English',
    href: 'tel:18002004567',
    icon: PhoneCall,
    color: 'bg-emerald-600 text-white',
  },
  {
    title: 'WhatsApp / SMS Desk',
    value: '+91 98765 43210',
    note: 'Send village pin & booking request',
    href: 'tel:+919876543210',
    icon: MessageCircle,
    color: 'bg-amber-500 text-slate-950',
  },
  {
    title: 'Email Support',
    value: 'support@hargaonharsafar.com',
    note: 'Replies within 2 business hours',
    href: 'mailto:support@hargaonharsafar.com',
    icon: Mail,
    color: 'bg-slate-900 text-amber-400',
  },
  {
    title: 'Mandi Help Desks',
    value: '129+ Regional Desks',
    note: 'Open Mon–Sat, 6:00 AM – 8:00 PM',
    href: '#about',
    icon: MapPin,
    color: 'bg-teal-600 text-white',
  },
];

const Support = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [ticket, setTicket] = useState({
    name: '',
    phone: '',
    village: '',
    category: 'Goods & Mandi Transport',
    message: '',
  });
  const [submittedRef, setSubmittedRef] = useState(null);

  const filteredFaqs = FAQS.filter(
    (item) =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const refId = `HGHS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef({ id: refId, name: ticket.name, category: ticket.category });
    setTicket({
      name: '',
      phone: '',
      village: '',
      category: 'Goods & Mandi Transport',
      message: '',
    });
  };

  return (
    <section
      id="support"
      className="bg-white border-t border-slate-200/80 py-16 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Help &amp; Support Center
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            We’re Here to Help, Day &amp; Night
          </h2>
          <p className="mt-2.5 text-slate-600 text-base">
            Quick answers, toll-free call booking assistance, and direct resolution for every trip.
          </p>
        </div>

        {/* Contact Channel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {CONTACT_CHANNELS.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.title}
                href={ch.href}
                className="group bg-[#f8f7f4] hover:bg-white rounded-2xl border border-slate-200/80 hover:border-amber-400 p-5 transition-all hover:shadow-md flex flex-col"
              >
                <div className={`w-11 h-11 rounded-xl ${ch.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-slate-500">{ch.title}</h3>
                <p className="mt-1 text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors break-all">
                  {ch.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{ch.note}</p>
              </a>
            );
          })}
        </div>

        {/* FAQ + Contact Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h3 className="text-2xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h3>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search help topics..."
                  className="w-full bg-[#f8f7f4] border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="bg-[#f8f7f4] rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-600">
                  No matching questions found. Call{' '}
                  <a href="tel:18002004567" className="font-bold text-amber-600 underline">
                    1800-200-4567
                  </a>{' '}
                  or send us a message using the form.
                </div>
              ) : (
                filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl border transition-colors ${
                        isOpen ? 'bg-amber-50/40 border-amber-300' : 'bg-[#f8f7f4] border-slate-200/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 cursor-pointer"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                            {faq.category}
                          </span>
                          <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                            {faq.q}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-amber-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed animate-fadeIn">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Safety & Emergency Box */}
            <div className="mt-6 bg-rose-50 border border-rose-200 rounded-2xl p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-rose-950 text-sm sm:text-base">
                  Urgent Ride Safety or Cargo Emergency?
                </h4>
                <p className="text-xs sm:text-sm text-rose-800 mt-1 leading-relaxed">
                  Our emergency safety response team monitors active trips 24×7. Call{' '}
                  <a href="tel:18002004567" className="font-bold underline">
                    1800-200-4567 (Press 9)
                  </a>{' '}
                  for immediate escalation.
                </p>
              </div>
            </div>
          </div>

          {/* Support Ticket / Contact Form */}
          <div id="contact-form" className="lg:col-span-5 scroll-mt-24">
            <div className="bg-[#f8f7f4] rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-2xl font-extrabold text-slate-900">Contact Us</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" /> Fast Reply
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                Raise a support request, feedback, or partner registration query.
              </p>

              {submittedRef ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-emerald-950">
                    Thank you, {submittedRef.name}!
                  </h4>
                  <p className="text-sm text-emerald-800 mt-1">
                    Your request for <span className="font-semibold">{submittedRef.category}</span> has
                    been logged.
                  </p>
                  <div className="mt-4 inline-block bg-white border border-emerald-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-800">
                    Ticket ID: {submittedRef.id}
                  </div>
                  <p className="mt-3 text-xs text-emerald-700">
                    Our rural support team will call you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="support-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                      Full Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={ticket.name}
                      onChange={(e) => setTicket((p) => ({ ...p, name: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="support-phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                        Mobile Number
                      </label>
                      <input
                        id="support-phone"
                        type="tel"
                        required
                        pattern="[0-9+\-\s]{10,15}"
                        placeholder="10-digit number"
                        value={ticket.phone}
                        onChange={(e) => setTicket((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="support-village" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                        Village / Town
                      </label>
                      <input
                        id="support-village"
                        type="text"
                        required
                        placeholder="Your village name"
                        value={ticket.village}
                        onChange={(e) => setTicket((p) => ({ ...p, village: e.target.value }))}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="support-category" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                      Help Category
                    </label>
                    <select
                      id="support-category"
                      value={ticket.category}
                      onChange={(e) => setTicket((p) => ({ ...p, category: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                    >
                      <option>Goods &amp; Mandi Transport</option>
                      <option>Local Professional Services</option>
                      <option>Passenger Ride Booking</option>
                      <option>Payment / Refund Issue</option>
                      <option>Driver / Partner Registration</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="support-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                      Message / Issue Details
                    </label>
                    <textarea
                      id="support-message"
                      rows={4}
                      required
                      placeholder="Describe how we can help you..."
                      value={ticket.message}
                      onChange={(e) => setTicket((p) => ({ ...p, message: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-5 rounded-xl shadow-md shadow-amber-500/20 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Support Request</span>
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
