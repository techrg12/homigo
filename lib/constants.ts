export const EMI_DEFAULTS = {
  loanPercent: 80,
  interestRate: 8.5,
  years: 20,
};

export const categories = [
  { id: "flat", label: "Flats", icon: "M4 21V4h10v17M14 9h6v12M7 8h4M7 12h4M7 16h4" },
  { id: "house", label: "Houses", icon: "M3 11 12 4l9 7M5 10v11h14V10M10 21v-6h4v6" },
  { id: "villa", label: "Villas", icon: "M2 21h20M4 21V11l5-4 5 4v10M14 21V8l4-3 4 3v13" },
  { id: "plot", label: "Plots", icon: "M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3zM9 4v13M15 7v13" },
  { id: "office", label: "Commercial", icon: "M3 21h18M5 21V7l7-4 7 4v14M9 10h2M13 10h2M9 14h2M13 14h2" },
  { id: "pg", label: "PG / Co-living", icon: "M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M3 21v-3M21 21v-3M7 9V6h10v3" },
];

export const amenityOptions = [
  "Covered parking", "Lift", "Power backup", "Gym", "Swimming pool", "24×7 security", "Kids play area", "Garden",
];

// Country dial codes for phone inputs.
export const countryCodes = [
  { code: "+91", country: "IN", label: "India" },
  { code: "+971", country: "AE", label: "UAE" },
  { code: "+1", country: "US", label: "United States" },
  { code: "+44", country: "GB", label: "United Kingdom" },
  { code: "+61", country: "AU", label: "Australia" },
  { code: "+65", country: "SG", label: "Singapore" },
  { code: "+966", country: "SA", label: "Saudi Arabia" },
  { code: "+974", country: "QA", label: "Qatar" },
  { code: "+977", country: "NP", label: "Nepal" },
  { code: "+880", country: "BD", label: "Bangladesh" },
];

export const amenityIcons: Record<string, string> = {
  "Covered parking": "M5 17h14M6 17l1.5-5h9L18 17M7 20v-3M17 20v-3M8 14h.01M16 14h.01",
  "Lift": "M5 3h14v18H5zM9 8l3-3 3 3M9 16l3 3 3-3",
  "Power backup": "M13 2 4 14h7l-1 8 9-12h-7z",
  "Gym": "M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12",
  "Swimming pool": "M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 15V5a2 2 0 0 1 4 0M16 15V5",
  "24×7 security": "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z",
  "Kids play area": "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v6M8 21l4-8 4 8M7 10h10",
  "Garden": "M12 21v-8M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 13c4 0 6-3 6-7-4 0-6 3-6 7z",
};

export const budgetOptions = [
  { value: "u50l", label: "Under ₹50 L", type: "sale", min: 0, max: 5000000 },
  { value: "50l-1cr", label: "₹50 L – ₹1 Cr", type: "sale", min: 5000000, max: 10000000 },
  { value: "o1cr", label: "Above ₹1 Cr", type: "sale", min: 10000000, max: 0 },
  { value: "r30k", label: "Rent under ₹30k", type: "rent", min: 0, max: 30000 },
  { value: "r60k", label: "Rent ₹30k – ₹60k", type: "rent", min: 30000, max: 60000 },
  { value: "ro60k", label: "Rent above ₹60k", type: "rent", min: 60000, max: 0 },
] as const;
