export const INITIAL_PRICES = {
  standard: {
    name: "Standard",
    price: 25000,
    period: "month",
    color: "#1A6FA8",
    emoji: "🎾",
    tagline: "Perfect for casual players",
    features: [
      "Court access 3× per week",
      "Locker room access",
      "Member newsletter",
      "Guest pass (1 per month)",
    ],
  },
  premium: {
    name: "Premium",
    price: 45000,
    period: "month",
    color: "#2D7A3A",
    emoji: "⭐",
    tagline: "Our most popular plan",
    features: [
      "Unlimited court access",
      "Priority booking",
      "1 coaching session per month",
      "Guest passes (4 per month)",
      "Equipment storage",
      "Racket stringing discount",
    ],
  },
  family: {
    name: "Family",
    price: 65000,
    period: "month",
    color: "#7B3FA0",
    emoji: "👨‍👩‍👧",
    tagline: "For the whole family",
    features: [
      "Up to 4 family members",
      "Unlimited court access",
      "Priority booking",
      "2 coaching sessions per month",
      "Kids coaching included",
      "6 guest passes per month",
      "Free equipment hire",
    ],
  },
};

export const INITIAL_MERCH = [
  { id: 1, name: "SwiftSwing Classic Tee", price: 4500, image: "👕", category: "Apparel", description: "Premium cotton tee with SwiftSwing embroidered logo", stock: 50 },
  { id: 2, name: "Pro Training Cap", price: 3200, image: "🧢", category: "Apparel", description: "UV-protected cap with adjustable strap, one size fits all", stock: 30 },
  { id: 3, name: "Club Water Bottle", price: 2800, image: "🍶", category: "Accessories", description: "750ml insulated stainless steel, keeps cold 24h", stock: 40 },
  { id: 4, name: "SwiftSwing Hoodie", price: 9500, image: "🧥", category: "Apparel", description: "Lightweight training hoodie, unisex sizing", stock: 20 },
  { id: 5, name: "Tennis Wristband Set", price: 1500, image: "🎽", category: "Accessories", description: "Set of 2 premium cotton wristbands", stock: 60 },
  { id: 6, name: "Pro Racket Bag", price: 15000, image: "🎒", category: "Equipment", description: "6-racket capacity with thermal protection + shoulder strap", stock: 15 },
  { id: 7, name: "Grip Tape Roll", price: 800, image: "🏓", category: "Equipment", description: "High-tack overgrip tape, 3m roll, multiple colours", stock: 80 },
  { id: 8, name: "Club Polo Shirt", price: 6500, image: "👔", category: "Apparel", description: "Moisture-wicking polo with SwiftSwing crest badge", stock: 35 },
];

export const INITIAL_MEMBERS = [
  { id: 1, name: "Amina Usman", email: "amina@example.com", phone: "08012345678", plan: "premium", joinDate: "2024-01-10", status: "active", notes: "Advanced player, prefers morning slots" },
  { id: 2, name: "Chukwuemeka Obi", email: "emeka@example.com", phone: "08087654321", plan: "standard", joinDate: "2024-03-15", status: "active", notes: "Beginner, enrolled in coaching" },
  { id: 3, name: "Fatima Al-Hassan", email: "fatima@example.com", phone: "07011223344", plan: "family", joinDate: "2023-11-01", status: "active", notes: "Family of 4, weekend preference" },
  { id: 4, name: "David Nwachukwu", email: "david@example.com", phone: "09055667788", plan: "standard", joinDate: "2024-06-01", status: "inactive", notes: "On leave until September" },
  { id: 5, name: "Zainab Mohammed", email: "zainab@example.com", phone: "08133445566", plan: "premium", joinDate: "2025-01-20", status: "active", notes: "Competitive player, tournament entries" },
];
