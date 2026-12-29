// 1. Goods & Agriculture Driver Character
export const AgriDriverIcon = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Soft Backdrop */}
    <circle cx="48" cy="48" r="44" fill="#FEF3C7" />
    <circle cx="48" cy="48" r="36" fill="#FDE68A" fillOpacity="0.55" />

    {/* Wheat / Agri Accent */}
    <path d="M22 56C22 46 27 40 27 40C27 40 31 46 28 56" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="24" cy="46" r="2" fill="#10B981" />
    <circle cx="29" cy="49" r="2" fill="#10B981" />

    {/* Shoulders / Vest */}
    <path d="M24 80C24 65 34 58 48 58C62 58 72 65 72 80" fill="#0F172A" />
    <path d="M35 59L48 70L61 59" fill="#F59E0B" />
    <rect x="44" y="64" width="8" height="16" rx="2" fill="#FBBF24" />

    {/* Neck & Head */}
    <rect x="43" y="48" width="10" height="11" rx="4" fill="#D99B66" />
    <circle cx="48" cy="39" r="13" fill="#E8B07E" />

    {/* Friendly Eyes & Smile */}
    <circle cx="43.5" cy="39" r="1.7" fill="#1E293B" />
    <circle cx="52.5" cy="39" r="1.7" fill="#1E293B" />
    <path d="M44 44.5C46 46.5 50 46.5 52 44.5" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

    {/* Logistics Cap */}
    <path d="M34 34C34 26 40 21 48 21C56 21 62 26 62 34H34Z" fill="#059669" />
    <path d="M33 34H66C67 34 67 37 64 37H34C32 37 32 34 33 34Z" fill="#047857" />
    <circle cx="48" cy="28" r="2.5" fill="#FBBF24" />

    {/* Delivery Crate Held in Front */}
    <rect x="52" y="62" width="24" height="18" rx="3" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M52 69H76" stroke="#FEF3C7" strokeWidth="2" />
    <rect x="61" y="66" width="6" height="6" rx="1" fill="#FEF3C7" />
  </svg>
);

// 2. Local Professional Technician Character
export const TechnicianIcon = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Soft Backdrop */}
    <circle cx="48" cy="48" r="44" fill="#D1FAE5" />
    <circle cx="48" cy="48" r="36" fill="#A7F3D0" fillOpacity="0.55" />

    {/* Shoulders / Work Overalls */}
    <path d="M24 80C24 65 34 58 48 58C62 58 72 65 72 80" fill="#059669" />
    <path d="M36 59V80M60 59V80" stroke="#064E3B" strokeWidth="4" />
    <rect x="36" y="68" width="24" height="12" fill="#047857" />
    <circle cx="38" cy="69" r="1.8" fill="#FBBF24" />
    <circle cx="58" cy="69" r="1.8" fill="#FBBF24" />

    {/* Neck & Head */}
    <rect x="43" y="48" width="10" height="11" rx="4" fill="#D99B66" />
    <circle cx="48" cy="39" r="13" fill="#E8B07E" />

    {/* Eyes & Confident Smile */}
    <circle cx="43.5" cy="39" r="1.7" fill="#1E293B" />
    <circle cx="52.5" cy="39" r="1.7" fill="#1E293B" />
    <path d="M44 44.5C46 46.5 50 46.5 52 44.5" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

    {/* Safety Hard Hat */}
    <path d="M33 34C33 25 39.5 19 48 19C56.5 19 63 25 63 34H33Z" fill="#F59E0B" />
    <rect x="45" y="19" width="6" height="14" rx="2" fill="#FBBF24" />
    <rect x="30" y="32" width="36" height="4" rx="2" fill="#D97706" />

    {/* Wrench Badge */}
    <circle cx="69" cy="67" r="12" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
    <path
      d="M73 63L65 71M71.5 61.5C72.8 61.5 74 62.7 74 64C74 65.3 72.8 66.5 71.5 66.5L67.5 70.5C67 71 66 71 65.5 70.5C65 70 65 69 65.5 68.5L69.5 64.5C69.5 63.2 70.2 61.5 71.5 61.5Z"
      stroke="#FBBF24"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 3. Passenger Ride Driver Character
export const PassengerDriverIcon = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Soft Backdrop */}
    <circle cx="48" cy="48" r="44" fill="#FFEDD5" />
    <circle cx="48" cy="48" r="36" fill="#FED7AA" fillOpacity="0.6" />

    {/* Shoulders / Uniform Shirt */}
    <path d="M24 80C24 65 34 58 48 58C62 58 72 65 72 80" fill="#1E293B" />
    <path d="M40 58L48 68L56 58" fill="#FFFFFF" />
    <path d="M46 66L48 76L50 66" fill="#F59E0B" />

    {/* Neck & Head */}
    <rect x="43" y="48" width="10" height="11" rx="4" fill="#D99B66" />
    <circle cx="48" cy="39" r="13" fill="#E8B07E" />

    {/* Neat Hair */}
    <path d="M35 35C35 26 41 22 48 22C55 22 61 26 61 35C58 31 54 29 48 29C42 29 38 31 35 35Z" fill="#0F172A" />

    {/* Eyes & Warm Smile */}
    <circle cx="43.5" cy="39.5" r="1.7" fill="#1E293B" />
    <circle cx="52.5" cy="39.5" r="1.7" fill="#1E293B" />
    <path d="M44 44.5C46 46.5 50 46.5 52 44.5" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

    {/* Location Pin & Wheel Badge */}
    <circle cx="69" cy="67" r="12" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
    <path
      d="M69 60C66.2 60 64 62.2 64 65C64 68.5 69 73 69 73C69 73 74 68.5 74 65C74 62.2 71.8 60 69 60Z"
      fill="#0F172A"
    />
    <circle cx="69" cy="65" r="2" fill="#FEF3C7" />
  </svg>
);