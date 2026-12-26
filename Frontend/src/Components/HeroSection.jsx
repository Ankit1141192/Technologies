import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  ArrowRight, 
  User, 
  CalendarCheck, 
  Truck, 
  MapPin, 
  Hammer, 
  CheckCircle, 
  Car, 
  ShieldCheck, 
  Clock, 
  Star 
} from 'lucide-react';

// Import assets as requested
import photo1 from '../assets/Photo5.png';
import photo2 from "../assets/Photo6.png";
import photo3 from "../assets/Photo4.png";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [formData, setFormData] = useState({
    serviceType: '',
    pickup: '',
    destination: '',
    issueType: '',
  });

  const slides = [
    {
      id: 0,
      image: photo1,
      title: "Har Gaon, Har Safar.",
      subtitle: "Transport Ab Aasaan.",
      description: "Book vehicles for goods, agriculture and passenger transportation in your area.",
      badge: "Goods & Agriculture Transport",
      steps: [
        { label: "User", icon: <User className="w-4 h-4" /> },
        { label: "Book", icon: <CalendarCheck className="w-4 h-4" /> },
        { label: "Vehicle Full", icon: <Truck className="w-4 h-4" /> },
        { label: "Transport with Location", icon: <MapPin className="w-4 h-4" /> }
      ],
      ctaText: "Search Vehicles",
      tags: ["Pickup & Mini Trucks", "Tractors & Trolleys", "Agricultural Harvest", "Bulk Goods"],
      inputs: [
        { id: "serviceType", label: "Select Service", type: "select", options: ["Goods & Agri Transport", "Bulk Harvest Moving", "Local Farm Delivery"] },
        { id: "pickup", label: "Pickup Location", type: "text", placeholder: "Enter village / pickup point" },
        { id: "destination", label: "Destination Mandi", type: "text", placeholder: "Enter mandi / destination" }
      ]
    },
    {
      id: 1,
      image: photo2,
      title: "Har Gaon, Har Ghar.",
      subtitle: "Professional Services Ab Aasaan.",
      description: "Book trusted local electricians, plumbers, painters, and skilled workers in your area instantly.",
      badge: "Local Professional Services",
      steps: [
        { label: "User", icon: <User className="w-4 h-4" /> },
        { label: "Book", icon: <CalendarCheck className="w-4 h-4" /> },
        { label: "Local Professional", icon: <Hammer className="w-4 h-4" /> },
        { label: "Problem Solved", icon: <CheckCircle className="w-4 h-4" /> }
      ],
      ctaText: "Find Professional",
      tags: ["Electricians", "Plumbers", "Painters", "Farm Machinery Mechanics"],
      inputs: [
        { id: "serviceType", label: "Select Service", type: "select", options: ["Electrician", "Plumber", "Painter", "Tractor & Pump Mechanic"] },
        { id: "pickup", label: "Your Village/Area", type: "text", placeholder: "Enter your village or town" },
        { id: "issueType", label: "Issue / Work Needed", type: "text", placeholder: "E.g., Wiring, Leakage, Wall Painting" }
      ]
    },
    {
      id: 2,
      image: photo3,
      title: "Har Gaon, Har Safar.",
      subtitle: "Ride Booking Ab Aasaan.",
      description: "Book safe, affordable auto-rickshaws, cars, and local passenger rides in your area.",
      badge: "Passenger Ride Booking",
      steps: [
        { label: "User", icon: <User className="w-4 h-4" /> },
        { label: "Book", icon: <CalendarCheck className="w-4 h-4" /> },
        { label: "Ride Arrives", icon: <Car className="w-4 h-4" /> },
        { label: "Safe Journey", icon: <CheckCircle className="w-4 h-4" /> }
      ],
      ctaText: "Book Your Ride",
      tags: ["Auto-Rickshaws", "Cars & Cabs", "E-Rickshaws", "Family Vans / Shuttles"],
      inputs: [
        { id: "serviceType", label: "Select Ride", type: "select", options: ["Auto-Rickshaw", "Car / Cab", "E-Rickshaw", "Family Van (7+ Seater)"] },
        { id: "pickup", label: "Pickup Location", type: "text", placeholder: "Enter your village / home" },
        { id: "destination", label: "Destination", type: "text", placeholder: "Enter town, station or hospital" }
      ]
    }
  ];

  // Auto-advance carousel every 6 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleInputChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Request Submitted:\nSlide: ${slides[currentSlide].badge}\nData: ${JSON.stringify(formData, null, 2)}`);
  };

  return (
    <section 
      className="relative w-full min-h-[640px] md:min-h-[720px] lg:h-[820px] overflow-hidden bg-[#0a1118]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Images with Crossfade */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 z-0'
          }`}
        >
          {/* Main Photo Image */}
          <img
            src={slide.image}
            alt={slide.badge}
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-[6000ms] ease-out"
          />
          {/* Cinematic Dark Gradient Overlay for optimal text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20 md:from-black/80 md:via-black/45 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
        </div>
      ))}

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center py-16 md:py-20 lg:py-24 text-white">
        
        {/* Top Feature Progress Ribbon */}
        <div className="mb-6 inline-flex flex-wrap items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-2 rounded-xl max-w-max text-xs sm:text-sm text-neutral-200">
          {slides[currentSlide].steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-2 font-medium">
                <span className="p-1 rounded bg-amber-500/20 text-amber-400">
                  {step.icon}
                </span>
                <span>{step.label}</span>
              </div>
              {idx < slides[currentSlide].steps.length - 1 && (
                <span className="text-amber-500/60 font-bold mx-1">➔</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Carousel Badges / Service Type */}
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-lg shadow-amber-500/20">
            {slides[currentSlide].badge}
          </span>
          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" /> Gaon Gaon Tak Trust
          </span>
        </div>

        {/* Main Headings */}
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            <span className="text-amber-400 block mb-1 drop-shadow-md">
              {slides[currentSlide].title}
            </span>
            <span className="text-white block drop-shadow-md">
              {slides[currentSlide].subtitle}
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg md:text-xl text-neutral-200 max-w-xl font-normal leading-relaxed drop-shadow">
            {slides[currentSlide].description}
          </p>
        </div>

        {/* Quick Tags */}
        <div className="flex flex-wrap gap-2 mt-4 max-w-xl">
          {slides[currentSlide].tags.map((tag, i) => (
            <span key={i} className="text-xs bg-white/10 hover:bg-white/15 border border-white/10 rounded-lg px-2.5 py-1 text-neutral-300">
              ✓ {tag}
            </span>
          ))}
        </div>

        {/* Booking & Search Widget */}
        <div className="mt-8 max-w-4xl bg-black/50 backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl">
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
            {slides[currentSlide].inputs.map((input) => (
              <div key={input.id} className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-semibold text-neutral-300 tracking-wide uppercase">
                  {input.label}
                </label>
                {input.type === "select" ? (
                  <select
                    className="w-full bg-neutral-900/80 border border-white/10 rounded-xl px-3.5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                    value={formData[input.id] || ''}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    required
                  >
                    <option value="" disabled>Choose option...</option>
                    {input.options.map((opt, i) => (
                      <option key={i} value={opt} className="bg-slate-900 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    placeholder={input.placeholder}
                    className="w-full bg-neutral-900/80 border border-white/10 rounded-xl px-3.5 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    value={formData[input.id] || ''}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    required
                  />
                )}
              </div>
            ))}

            {/* CTA Submit Button */}
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-amber-500/20 hover:scale-[1.01]"
            >
              <span>{slides[currentSlide].ctaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>

        {/* Carousel Navigation Controls */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-4xl">
          {/* Navigation Arrows & Dot Indicators */}
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 border border-white/10 flex items-center justify-center text-white transition-all duration-200"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 border border-white/10 flex items-center justify-center text-white transition-all duration-200"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Slide Indicator Dots */}
            <div className="flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'w-8 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
              <span className="text-xs text-neutral-400 ml-2">
                {currentSlide + 1} / {slides.length}
              </span>
            </div>
          </div>

          {/* Quick Preview Tabs */}
          <div className="hidden md:flex items-center gap-2.5 text-xs">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className={`px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                  idx === currentSlide
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-semibold'
                    : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {idx + 1}. {slide.badge.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;