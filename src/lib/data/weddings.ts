// 1. Strict interface for our Wedding Listings
export interface WeddingListing {
    id: string;
    hostNames: string;
    title: string;
    region: string;
    dates: string;
    imageUrl: string; // In production, this would be an array of verified images
    aiMatchScore: number; // Percentage out of 100
    priceStartsAt: number; // In USD for foreign guests
    tags: string[];
    vibe: "Traditional" | "Modern Hybrid" | "Royal Destination";
    isVerified: boolean;
  }
  
  // 2. High-quality dummy data reflecting diverse Indian wedding styles
  export const dummyWeddings: WeddingListing[] = [
    {
      id: "w-001",
      hostNames: "Priya & Rahul",
      title: "Big Fat Punjabi Sangeet & Wedding",
      region: "Chandigarh, Punjab",
      dates: "Nov 12 - Nov 14, 2026",
      imageUrl: "gradient-punjabi", // We will use CSS gradients as placeholders to avoid Next.js image config errors
      aiMatchScore: 94,
      priceStartsAt: 450,
      tags: ["High Energy", "Dancing", "Late Night"],
      vibe: "Traditional",
      isVerified: true,
    },
    {
      id: "w-002",
      hostNames: "Ananya & Siddharth",
      title: "Intimate Telugu Muhurtham",
      region: "Vizianagaram, Andhra Pradesh",
      dates: "Dec 05 - Dec 06, 2026",
      imageUrl: "gradient-telugu",
      aiMatchScore: 88,
      priceStartsAt: 300,
      tags: ["Deeply Spiritual", "Morning Rituals", "Vegetarian"],
      vibe: "Traditional",
      isVerified: true,
    },
    {
      id: "w-003",
      hostNames: "Zara & Kabir",
      title: "Royal Palace Nikah",
      region: "Jaipur, Rajasthan",
      dates: "Jan 20 - Jan 22, 2027",
      imageUrl: "gradient-royal",
      aiMatchScore: 76,
      priceStartsAt: 850,
      tags: ["Luxury", "Palace Venue", "Gourmet"],
      vibe: "Royal Destination",
      isVerified: true,
    }
  ];