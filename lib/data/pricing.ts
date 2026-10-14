export interface PricingItem {
  service: string;
  price: number;
  unit?: string;
}

export interface PricingCategory {
  id: string;
  title: string;
  description: string;
  vehicle?: string;
  capacity?: string;
  items: PricingItem[];
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "hiace-umrah-package",
    title: "Toyota Hiace Umrah Package",
    description: "Five-trip package for an 11-seat Toyota Hiace.",
    vehicle: "Toyota Hiace (2023 model)",
    capacity: "11 passengers · 15–18 pieces of luggage",
    items: [
      {
        service:
          "Madinah Airport → Madinah Hotel + Madinah Ziyarat + Madinah Hotel → Makkah Hotel + Makkah Ziyarat + Makkah Hotel → Jeddah Airport",
        price: 2000,
        unit: "package total",
      },
    ],
  },
  {
    id: "camry-from-jeddah",
    title: "Toyota Camry — From Jeddah",
    description: "Private Toyota Camry services departing from Jeddah.",
    vehicle: "Toyota Camry",
    capacity: "4 passengers · 3 pieces of luggage",
    items: [
      { service: "Jeddah Airport → Jeddah Hotel", price: 150 },
      { service: "Jeddah Airport → Makkah Hotel", price: 250 },
      { service: "Jeddah Airport → Madinah Hotel", price: 500 },
      { service: "Jeddah Airport → Madinah Airport", price: 500 },
      { service: "Jeddah Airport → Taif City or Hotel", price: 500 },
      { service: "Jeddah Airport → another Jeddah Airport terminal", price: 150 },
      { service: "Jeddah Airport → Jeddah Al Sulaymaniyah Station", price: 150 },
      { service: "Jeddah Airport → Al Juhfah Miqat → Makkah Hotel", price: 550 },
      { service: "Jeddah Airport → Sail Al Kabeer Miqat → Makkah Hotel", price: 550 },
      { service: "Jeddah Airport → Masjid Ayesha Miqat → Makkah Hotel", price: 300 },
      {
        service: "Jeddah Airport → Jeddah Hotel check-in (30 minutes) → Makkah Hotel",
        price: 350,
      },
      { service: "Jeddah city tour and shopping", price: 100, unit: "per hour" },
    ],
  },
  {
    id: "madinah-ziyarat",
    title: "Madinah Ziyarat",
    description:
      "Two-hour trip including Masjid Quba, Mount Uhud, Seven Mosques, Ghars Well, Jumu'ah Mosque, and Masjid Qiblatain.",
    items: [
      { service: "Hyundai Staria (7 seats, 10 luggage)", price: 250 },
      { service: "Toyota Camry (4 seats, 3 luggage)", price: 200 },
      { service: "GMC Yukon XL (7 seats, 8 luggage)", price: 350 },
      { service: "Toyota Hiace (11 seats, 15 luggage)", price: 350 },
      { service: "Toyota Coaster (17 seats, 25 luggage)", price: 550 },
      { service: "Bus (42 seats, 30 luggage)", price: 700 },
    ],
  },
  {
    id: "camry-from-madinah",
    title: "Toyota Camry — From Madinah",
    description: "Private Toyota Camry services departing from Madinah.",
    vehicle: "Toyota Camry",
    capacity: "4 passengers · 3 pieces of luggage",
    items: [
      { service: "Madinah Hotel → Madinah Airport", price: 100 },
      { service: "Madinah Hotel → Makkah Hotel", price: 450 },
      { service: "Madinah Hotel → Jeddah Hotel", price: 450 },
      { service: "Madinah Hotel → Jeddah Airport", price: 450 },
      { service: "Madinah city tour (Ziyarat places, 2 hours)", price: 200 },
      { service: "Madinah Hotel → Madinah Train Station", price: 100 },
      { service: "Madinah Train Station → Madinah Hotel", price: 100 },
      { service: "Madinah Hotel → Badr Ziyarat → Makkah", price: 600 },
      { service: "Madinah Ziyarat → Makkah Hotel", price: 600 },
      { service: "Madinah Hotel → Badr Ziyarat → Madinah Hotel", price: 450 },
      { service: "Madinah Ziyarat and Wadi-e-Jinn (3.5 hours)", price: 350 },
      { service: "Madinah tour and shopping", price: 100, unit: "per hour" },
    ],
  },
];

export const pricingNote =
  "All prices are in SAR (Saudi Riyal) and are charged per vehicle unless a package total or hourly rate is shown.";
