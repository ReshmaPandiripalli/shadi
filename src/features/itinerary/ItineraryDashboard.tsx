"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { 
  MapPin, 
  Clock, 
  Shirt, 
  PhoneCall, 
  Car, 
  Hotel, 
  ShieldAlert 
} from "lucide-react";
import { Button } from "@/components/ui/Button";

// 1. Strict Data Models for the Itinerary
interface EventDetail {
  id: string;
  time: string;
  title: string;
  description: string;
  location: string;
  dressCode: string;
  dressColor: string;
}

interface DaySchedule {
  day: string;
  date: string;
  events: EventDetail[];
}

// 2. High-quality Dummy Data (Using Vizianagaram from our earlier setup)
const ITINERARY_DATA: DaySchedule[] = [
  {
    day: "Day 1",
    date: "Dec 05, 2026",
    events: [
      {
        id: "e1",
        time: "10:00 AM",
        title: "Haldi Ceremony",
        description: "A playful, intimate morning ritual where turmeric paste is applied to the couple. Expect to get a little messy!",
        location: "Family Courtyard, Vizianagaram",
        dressCode: "Comfortable Kurta or breezy dress. Clothes might get stained.",
        dressColor: "Yellows, Whites, Light pastels",
      },
      {
        id: "e2",
        time: "07:00 PM",
        title: "Sangeet Night",
        description: "An evening of high-energy dancing, performances by the family, and a lavish dinner.",
        location: "Grand Palace Banquets",
        dressCode: "Glamorous traditional wear. Lehengas, Anarkalis, or sharp Kurta Pajamas.",
        dressColor: "Vibrant Jewel Tones (Emerald, Ruby, Sapphire)",
      }
    ]
  },
  {
    day: "Day 2",
    date: "Dec 06, 2026",
    events: [
      {
        id: "e3",
        time: "08:30 AM",
        title: "The Muhurtham (Main Wedding)",
        description: "The sacred traditional Telugu ceremony. It involves beautiful rituals, chanting, and a traditional vegetarian feast (Sadhya) served on banana leaves.",
        location: "Sri Venkateswara Temple Grounds",
        dressCode: "Modest traditional attire. Shoulders and knees must be covered.",
        dressColor: "Traditional Silks (Kanjeevaram), Marigolds, Greens",
      }
    ]
  }
];

// 3. Explicitly typed Framer Motion variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function ItineraryDashboard() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
      
      {/* LEFT COLUMN: The Timeline */}
      <div className="lg:col-span-8 space-y-10">
        
        {/* Header */}
        <div className="border-b border-indigo/10 pb-6">
          <h1 className="text-4xl font-serif font-bold text-indigo-dark tracking-tight mb-2">
            Your Wedding Itinerary
          </h1>
          <p className="text-lg text-indigo/70 font-medium">
            Ananya & Siddharth's Telugu Muhurtham • Vizianagaram, AP
          </p>
        </div>

        {/* Animated Timeline List */}
        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          animate="show" 
          className="space-y-12"
        >
          {ITINERARY_DATA.map((daySchedule) => (
            <div key={daySchedule.day} className="relative">
              
              <div className="mb-6">
                <h3 className="text-2xl font-serif font-bold text-indigo-dark inline-block bg-ivory pr-4 relative z-10">
                  {daySchedule.day} <span className="text-indigo/40 text-lg font-sans font-normal ml-2">{daySchedule.date}</span>
                </h3>
              </div>

              <div className="space-y-8 pl-4 sm:pl-8 border-l-2 border-indigo/10 relative">
                {daySchedule.events.map((event) => (
                  <motion.div key={event.id} variants={itemVariants} className="relative">
                    {/* Timeline Node */}
                    <span className="absolute -left-[21px] sm:-left-[37px] top-1 w-4 h-4 rounded-full border-4 border-ivory bg-marigold shadow-sm" />
                    
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo/5 hover:border-indigo/10 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                        <h4 className="text-xl font-serif font-bold text-indigo-dark">{event.title}</h4>
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo/5 rounded-full text-sm font-bold text-indigo-light w-fit">
                          <Clock size={14} />
                          {event.time}
                        </div>
                      </div>
                      
                      <p className="text-indigo/70 text-sm leading-relaxed mb-6">
                        {event.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-ivory p-4 rounded-xl">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-bold text-indigo-dark mb-1">
                            <MapPin size={16} className="text-marigold" /> Location
                          </div>
                          <p className="text-indigo/80 pl-6">{event.location}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-bold text-indigo-dark mb-1">
                            <Shirt size={16} className="text-marigold" /> Attire & Vibe
                          </div>
                          <p className="text-indigo/80 pl-6">{event.dressCode}</p>
                          <p className="text-xs text-indigo/50 pl-6 italic">Colors: {event.dressColor}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* RIGHT COLUMN: Concierge Sidebar */}
      <div className="lg:col-span-4">
        <div className="sticky top-32 space-y-6">
          
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-serif font-bold text-xl text-indigo-dark mb-6">Local Concierge</h3>
            
            <div className="space-y-6">
              {/* Hotel Block */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo/5 flex items-center justify-center shrink-0">
                  <Hotel size={18} className="text-indigo-light" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-indigo-dark">Your Verified Stay</h4>
                  <p className="text-xs text-indigo/60 mt-0.5">The Gateway Hotel, Vizianagaram</p>
                  <p className="text-xs text-indigo/60">Check-in: Dec 04, 2:00 PM</p>
                </div>
              </div>

              {/* Transport Block */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo/5 flex items-center justify-center shrink-0">
                  <Car size={18} className="text-indigo-light" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-indigo-dark">Dedicated Transport</h4>
                  <p className="text-xs text-indigo/60 mt-0.5">Driver: Ramesh Kumar</p>
                  <p className="text-xs text-indigo/60">Toyota Innova (AP 39 XX 1234)</p>
                  <button className="text-xs font-bold text-marigold mt-1 hover:underline flex items-center gap-1">
                    <PhoneCall size={10} /> Contact Driver
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Safety/SOS Block */}
          <div className="bg-mehendi/10 border border-mehendi/20 p-6 rounded-2xl flex items-start gap-4">
            <ShieldAlert className="text-mehendi shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-mehendi-dark mb-1">24/7 Safety Support</h4>
              <p className="text-xs text-mehendi-dark/80 leading-relaxed mb-3">
                If you feel uncomfortable or need urgent translation assistance, our platform support team is on standby.
              </p>
              <Button size="sm" className="bg-mehendi hover:bg-mehendi-light text-xs h-8">
                Request Assistance
              </Button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}