// Dummy data for the UI. Replace with DB queries once listings exist.

export type PropertyArt = "flat" | "house" | "plot";

export type Listing = {
  id: number;
  tag: "For sale" | "For rent";
  verified: boolean;
  price: string;
  per: string;
  title: string;
  location: string;
  specs: [string, string, string];
  bg: string; // Tailwind bg class for the illustration tile
  ink: string; // Tailwind text class for the illustration stroke
  art: PropertyArt;
};

export const listings: Listing[] = [
  { id: 1, tag: "For sale", verified: true, price: "₹ 85 L", per: "₹ 8,095 / sqft", title: "2 BHK Flat, Skyline Residency", location: "Baner, Pune", specs: ["2 Beds", "2 Baths", "1,050 sqft"], bg: "bg-amber", ink: "text-forest", art: "flat" },
  { id: 2, tag: "For rent", verified: true, price: "₹ 28,000", per: "per month", title: "3 BHK Flat, Green Meadows", location: "Kharadi, Pune", specs: ["3 Beds", "3 Baths", "1,420 sqft"], bg: "bg-sage", ink: "text-forest", art: "flat" },
  { id: 3, tag: "For sale", verified: false, price: "₹ 1.6 Cr", per: "₹ 6,150 / sqft", title: "4 BHK Independent House", location: "Aundh, Pune", specs: ["4 Beds", "4 Baths", "2,600 sqft"], bg: "bg-clay", ink: "text-[#3a1a0e]", art: "house" },
  { id: 4, tag: "For sale", verified: true, price: "₹ 42 L", per: "₹ 2,333 / sqft", title: "Residential Plot, Gated Layout", location: "Wagholi, Pune", specs: ["Corner plot", "East facing", "1,800 sqft"], bg: "bg-lilac", ink: "text-[#2a1f4d]", art: "plot" },
  { id: 5, tag: "For rent", verified: false, price: "₹ 15,000", per: "per month", title: "1 BHK Flat, Near IT Park", location: "Hinjewadi, Pune", specs: ["1 Bed", "1 Bath", "620 sqft"], bg: "bg-mist", ink: "text-[#0d2a45]", art: "flat" },
  { id: 6, tag: "For sale", verified: true, price: "₹ 72 L", per: "₹ 7,347 / sqft", title: "2 BHK Flat, Palm Grove", location: "Wakad, Pune", specs: ["2 Beds", "2 Baths", "980 sqft"], bg: "bg-peach", ink: "text-[#4a1f0d]", art: "house" },
];

export const categories = [
  { id: "flat", label: "Flats", icon: "M4 21V4h10v17M14 9h6v12M7 8h4M7 12h4M7 16h4" },
  { id: "house", label: "Houses", icon: "M3 11 12 4l9 7M5 10v11h14V10M10 21v-6h4v6" },
  { id: "villa", label: "Villas", icon: "M2 21h20M4 21V11l5-4 5 4v10M14 21V8l4-3 4 3v13" },
  { id: "plot", label: "Plots", icon: "M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3zM9 4v13M15 7v13" },
  { id: "office", label: "Commercial", icon: "M3 21h18M5 21V7l7-4 7 4v14M9 10h2M13 10h2M9 14h2M13 14h2" },
  { id: "pg", label: "PG / Co-living", icon: "M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M3 21v-3M21 21v-3M7 9V6h10v3" },
];

export const cities = [
  { name: "Pune", state: "MAHARASHTRA", tile: "bg-forest text-white", label: "text-amber" },
  { name: "Mumbai", state: "MAHARASHTRA", tile: "bg-amber text-ink", label: "text-[#5a3e05]" },
  { name: "Bengaluru", state: "KARNATAKA", tile: "bg-clay text-ink", label: "text-[#4a1f0d]" },
  { name: "Hyderabad", state: "TELANGANA", tile: "bg-sage text-ink", label: "text-forest" },
];

export const popularLocalities = ["Baner", "Kharadi", "Wakad", "Hinjewadi"];

// Detail-page extras. Same for every listing until the properties table exists.
export const propertyDetail = {
  breadcrumbArea: "Baner",
  badge: "Ready to move",
  address: "Baner Road, Baner, Pune 411045",
  description:
    "Bright, east-facing 2 BHK on the 7th floor with a wide balcony overlooking the hills. Modular kitchen, wardrobes in both bedrooms and one covered parking. Walking distance from Baner Road shops, schools and the metro line.",
  facts: [
    { label: "Bedrooms", value: "2" },
    { label: "Bathrooms", value: "2" },
    { label: "Carpet area", value: "1,050 sqft" },
    { label: "Floor", value: "7 of 14" },
    { label: "Facing", value: "East" },
    { label: "Furnishing", value: "Semi-furnished" },
  ],
  amenities: [
    { label: "Covered parking", icon: "M5 17h14M6 17l1.5-5h9L18 17M7 20v-3M17 20v-3M8 14h.01M16 14h.01" },
    { label: "Lift", icon: "M5 3h14v18H5zM9 8l3-3 3 3M9 16l3 3 3-3" },
    { label: "Power backup", icon: "M13 2 4 14h7l-1 8 9-12h-7z" },
    { label: "Gym", icon: "M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12" },
    { label: "Swimming pool", icon: "M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 15V5a2 2 0 0 1 4 0M16 15V5" },
    { label: "24×7 security", icon: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" },
    { label: "Kids play area", icon: "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v6M8 21l4-8 4 8M7 10h10" },
    { label: "Garden", icon: "M12 21v-8M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 13c4 0 6-3 6-7-4 0-6 3-6 7z" },
  ],
  owner: { initials: "RS", name: "Rahul Sharma", note: "Owner · Replies within a day" },
  emi: { amount: "₹ 58,900", terms: "80% loan · 8.5% interest · 20 years" },
  morePhotos: 8,
};

// Owner dashboard + enquiries (UI only until the enquiries table exists).
export type ListingStatus = "Active" | "Rented" | "Sold" | "Draft";

export const ownerListings: { listingId: number; status: ListingStatus; views: number; enquiries: number; postedOn: string }[] = [
  { listingId: 1, status: "Active", views: 1240, enquiries: 18, postedOn: "12 Sep 2026" },
  { listingId: 2, status: "Rented", views: 860, enquiries: 9, postedOn: "28 Aug 2026" },
  { listingId: 6, status: "Draft", views: 0, enquiries: 0, postedOn: "—" },
];

export const enquiries = [
  { id: 1, listingId: 1, name: "Ananya Kulkarni", phone: "98220 14567", message: "Hi, I’m interested in this flat. Is it still available? Can I visit this Saturday?", time: "2 hours ago", isNew: true },
  { id: 2, listingId: 1, name: "Vikram Joshi", phone: "99701 33210", message: "Is the price negotiable? Looking to buy within a month.", time: "Yesterday", isNew: true },
  { id: 3, listingId: 2, name: "Sneha Patil", phone: "90110 87654", message: "Is the society pet-friendly? We have a small dog.", time: "3 days ago", isNew: false },
  { id: 4, listingId: 1, name: "Rohan Deshmukh", phone: "97654 22109", message: "Does the flat come with a covered parking spot?", time: "1 week ago", isNew: false },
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

// Admin panel (UI only).
export const adminUsers = [
  { id: "u1", name: "Rahul Sharma", email: "rahul@example.com", role: "owner", verified: true, joined: "02 Aug 2026", listings: 3 },
  { id: "u2", name: "Priya Nair", email: "priya@example.com", role: "owner", verified: false, joined: "10 Oct 2026", listings: 1 },
  { id: "u3", name: "Ananya Kulkarni", email: "ananya@example.com", role: "user", verified: false, joined: "11 Oct 2026", listings: 0 },
  { id: "u4", name: "Amit Verma", email: "amit@example.com", role: "owner", verified: false, joined: "13 Oct 2026", listings: 2 },
  { id: "u5", name: "Sneha Patil", email: "sneha@example.com", role: "user", verified: false, joined: "14 Oct 2026", listings: 0 },
];

export const adminReports = [
  { id: 1, listingId: 5, reason: "Price looks fake", reportedBy: "Vikram Joshi", time: "3 hours ago" },
  { id: 2, listingId: 3, reason: "Photos don’t match the property", reportedBy: "Sneha Patil", time: "Yesterday" },
];

// Notifications (UI only).
export type NotificationKind = "enquiry" | "price" | "verified" | "saved" | "system";

export const notifications: { id: number; kind: NotificationKind; title: string; body: string; time: string; unread: boolean; href: string }[] = [
  { id: 1, kind: "enquiry", title: "New enquiry from Ananya Kulkarni", body: "“Is it still available? Can I visit this Saturday?” — 2 BHK Flat, Skyline Residency", time: "2 hours ago", unread: true, href: "/owner/enquiries" },
  { id: 2, kind: "price", title: "Price dropped on a saved home", body: "4 BHK Independent House is now ₹ 1.6 Cr (was ₹ 1.7 Cr).", time: "Yesterday", unread: true, href: "/properties/3" },
  { id: 3, kind: "verified", title: "You’re a verified owner now", body: "Your listings will show the “Owner verified” badge.", time: "2 days ago", unread: false, href: "/owner" },
  { id: 4, kind: "saved", title: "3 new homes match your search", body: "2 BHK flats in Baner under ₹ 90 L.", time: "4 days ago", unread: false, href: "/properties?q=Baner" },
  { id: 5, kind: "system", title: "Welcome to Homigo", body: "Save homes, contact owners directly and list your property free.", time: "1 week ago", unread: false, href: "/" },
];

// City landing pages (UI only).
export const cityDetails: Record<string, { name: string; state: string; blurb: string; localities: { name: string; avgPrice: string; listings: number }[] }> = {
  pune: {
    name: "Pune", state: "Maharashtra",
    blurb: "IT parks, green hills and some of India’s best colleges — with homes for every budget.",
    localities: [
      { name: "Baner", avgPrice: "₹ 9,200 / sqft", listings: 128 },
      { name: "Kharadi", avgPrice: "₹ 8,400 / sqft", listings: 96 },
      { name: "Wakad", avgPrice: "₹ 7,300 / sqft", listings: 142 },
      { name: "Hinjewadi", avgPrice: "₹ 6,800 / sqft", listings: 171 },
      { name: "Aundh", avgPrice: "₹ 10,500 / sqft", listings: 64 },
      { name: "Wagholi", avgPrice: "₹ 5,200 / sqft", listings: 88 },
    ],
  },
  mumbai: {
    name: "Mumbai", state: "Maharashtra",
    blurb: "The city that never sleeps — from sea-facing towers to quiet suburbs.",
    localities: [
      { name: "Andheri", avgPrice: "₹ 24,000 / sqft", listings: 210 },
      { name: "Powai", avgPrice: "₹ 22,500 / sqft", listings: 118 },
      { name: "Thane", avgPrice: "₹ 13,800 / sqft", listings: 240 },
      { name: "Navi Mumbai", avgPrice: "₹ 11,200 / sqft", listings: 195 },
    ],
  },
  bengaluru: {
    name: "Bengaluru", state: "Karnataka",
    blurb: "India’s tech capital, with pleasant weather all year round.",
    localities: [
      { name: "Whitefield", avgPrice: "₹ 8,900 / sqft", listings: 230 },
      { name: "HSR Layout", avgPrice: "₹ 11,400 / sqft", listings: 96 },
      { name: "Electronic City", avgPrice: "₹ 6,200 / sqft", listings: 180 },
      { name: "Hebbal", avgPrice: "₹ 9,800 / sqft", listings: 74 },
    ],
  },
  hyderabad: {
    name: "Hyderabad", state: "Telangana",
    blurb: "Biryani, history and a booming HITEC City — great value for money.",
    localities: [
      { name: "Gachibowli", avgPrice: "₹ 8,600 / sqft", listings: 162 },
      { name: "Kondapur", avgPrice: "₹ 7,900 / sqft", listings: 120 },
      { name: "Kukatpally", avgPrice: "₹ 6,500 / sqft", listings: 145 },
      { name: "Banjara Hills", avgPrice: "₹ 14,200 / sqft", listings: 48 },
    ],
  },
};


export const amenityIcons: Record<string, string> = {
  "Covered parking": "M5 17h14M6 17l1.5-5h9L18 17M7 20v-3M17 20v-3M8 14h.01M16 14h.01",
  "Lift": "M5 3h14v18H5zM9 8l3-3 3 3M9 16l3 3 3-3",
  "Power backup": "M13 2 4 14h7l-1 8 9-12h-7z",
  "Gym": "M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12",
  "Swimming pool": "M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 15V5a2 2 0 0 1 4 0M16 15V5",
  "24×7 security": "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z",
  "Kids play area": "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v6M8 21l4-8 4 8M7 10h10",
  "Garden": "M12 21v-8M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 13c4 0 6-3 6-7-4 0-6 3-6 7z"
}