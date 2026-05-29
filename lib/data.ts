import {
  BadgeCheck,
  Brush,
  CalendarHeart,
  Clock,
  Gem,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  Scissors,
  Sparkles,
  Star,
  WandSparkles
} from "lucide-react";

export const business = {
  name: "Sun Rise by Abeeha's Beauty Salon",
  shortName: "Sun Rise",
  rating: "4.6",
  reviews: "31+",
  phone: "+92 305 6745624",
  whatsapp: "923056745624",
  address: "20 First Street, near Zahid Center & TMA Office, G Block Vehari, 61100, Pakistan",
  heroImage:
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1600&q=85",
  mapQuery: "20 First Street near Zahid Center TMA Office G Block Vehari 61100 Pakistan"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export const serviceCategories = [
  {
    id: "makeup",
    title: "Makeup Services",
    icon: Brush,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=82",
    services: ["Bridal Makeup", "Engagement Makeup", "Walima Makeup", "Party Makeup", "Airbrush Makeup", "Soft Glam Makeup", "Red Carpet Makeup"]
  },
  {
    id: "hair",
    title: "Hair Services",
    icon: Scissors,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=82",
    services: ["Hair Cutting", "Hair Coloring", "Balayage", "Keratin Treatment", "Hair Rebonding", "Hair Styling", "Hair Extensions"]
  },
  {
    id: "skin",
    title: "Facial & Skin",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=82",
    services: ["Hydra Facial", "Gold Facial", "Whitening Facial", "Microneedling", "Acne Treatment", "Skin Analysis", "Oxygeno Facial"]
  },
  {
    id: "nails",
    title: "Nails",
    icon: Gem,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=82",
    services: ["Nail Art", "Gel Nails", "Nail Extensions", "Manicure", "Pedicure"]
  },
  {
    id: "spa",
    title: "Spa & Massage",
    icon: Leaf,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=82",
    services: ["Swedish Massage", "Thai Massage", "Hot Stone Massage", "Aromatherapy Massage"]
  },
  {
    id: "waxing",
    title: "Waxing & Threading",
    icon: WandSparkles,
    image: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=900&q=82",
    services: ["Full Body Wax", "Face Wax", "Eyebrow Threading", "Bikini Wax"]
  }
];

export const featuredServices = [
  { title: "Bridal Makeup", text: "Camera-ready nikkah, mehndi, engagement and walima looks with refined skin work.", icon: CalendarHeart },
  { title: "Hair Transformations", text: "Color, balayage, styling, keratin and rebonding with a glossy salon finish.", icon: Scissors },
  { title: "Skin Clinic Facials", text: "Hydra, oxygeno, gold and corrective facials tailored after skin analysis.", icon: Sparkles },
  { title: "Nail Studio", text: "Gel nails, extensions, nail art, manicure and pedicure for polished hands.", icon: Gem }
];

export const gallery = [
  ["Bridal", "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=82"],
  ["Makeup", "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=82"],
  ["Hair", "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=82"],
  ["Nails", "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=82"],
  ["Facial", "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=82"],
  ["Bridal", "https://images.unsplash.com/photo-1610173827043-62c4f7e34909?auto=format&fit=crop&w=900&q=82"],
  ["Hair", "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=82"],
  ["Makeup", "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=82"],
  ["Nails", "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=82"],
  ["Facial", "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=82"]
] as const;

export const testimonials = [
  {
    name: "Ayesha R.",
    quote: "Absolutely amazing bridal makeup experience. The staff was professional and the results were stunning."
  },
  {
    name: "Maham K.",
    quote: "Best salon experience in Vehari. Highly recommended for hair and skin treatments."
  },
  {
    name: "Hira S.",
    quote: "My bridal makeup looked flawless the entire event. Truly talented artists."
  }
];

export const stats = [
  { value: "31+", label: "Happy Clients" },
  { value: "4.6", label: "Google Rating" },
  { value: "100+", label: "Salon Services" }
];

export const reasons = [
  { title: "Bridal Focus", icon: BadgeCheck, text: "Looks designed for Pakistani wedding lighting, photography and long event hours." },
  { title: "Warm Consultation", icon: HeartHandshake, text: "Every booking begins with skin tone, outfit and event mood matching." },
  { title: "Premium Products", icon: Sparkles, text: "Soft glam, luminous skin and long-wear finish using quality salon products." },
  { title: "Easy Booking", icon: MessageCircle, text: "Quick WhatsApp confirmation, clear timings and customer-first service." }
];

export const packages = [
  { name: "Nikkah Glow", price: "Starting from PKR 18,000", points: ["Soft bridal glam", "Dupatta setting", "Lashes", "Skin prep"], highlight: false },
  { name: "Signature Bridal", price: "Starting from PKR 35,000", points: ["Full bridal makeup", "Hair styling", "Jewelry setting", "Touch-up kit"], highlight: true },
  { name: "Royal Walima", price: "Starting from PKR 28,000", points: ["Radiant camera finish", "Elegant hair", "Premium lashes", "Draping support"], highlight: false }
];

export const faqs = [
  ["How early should I book bridal makeup?", "For peak wedding dates, booking 3 to 6 weeks ahead is recommended so your slot, consultation and trial options are secure."],
  ["Do you offer party makeup and engagement looks?", "Yes. The studio offers party, engagement, nikkah, mehndi, walima, soft glam and airbrush-inspired looks."],
  ["Can I book through WhatsApp?", "Yes. Tap any Book Appointment button to open WhatsApp with your booking request pre-filled."],
  ["Do you provide hair and skin services too?", "Yes. Hair coloring, keratin, rebonding, facials, nails, waxing, threading and spa services are available."]
];

export const hours = [
  ["Monday - Thursday", "11:00 AM - 9:00 PM"],
  ["Friday", "2:00 PM - 9:00 PM"],
  ["Saturday - Sunday", "10:00 AM - 10:00 PM"]
];

export const iconMap = { MapPin, Clock, Star };
