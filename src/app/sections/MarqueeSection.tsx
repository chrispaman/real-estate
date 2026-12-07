"use client";

import { Marquee, MarqueeItem } from "@/components/ui";
import { Home, MapPin, Sparkles, Shield, Key, Globe } from "lucide-react";

export function MarqueeSection() {
  const items = [
    { icon: <Home className="w-5 h-5" />, text: "Luxury Living" },
    { icon: <MapPin className="w-5 h-5" />, text: "Prime Locations" },
    { icon: <Sparkles className="w-5 h-5" />, text: "Modern Homes" },
    { icon: <Shield className="w-5 h-5" />, text: "Secure Investment" },
    { icon: <Key className="w-5 h-5" />, text: "Exclusive Access" },
    { icon: <Globe className="w-5 h-5" />, text: "Global Portfolio" },
  ];

  return (
    <section className="relative" aria-hidden="true">
      <div className="bg-brand-navy">
        <Marquee speed={40} direction="left" repeat={6}>
          {items.map((item, index) => (
            <MarqueeItem key={index} icon={item.icon}>
              {item.text}
            </MarqueeItem>
          ))}
        </Marquee>
      </div>
      {/* Reverse marquee for visual interest */}
      <div className="bg-brand-navy-light/50">
        <Marquee speed={50} direction="right" repeat={6}>
          {items.map((item, index) => (
            <MarqueeItem key={`rev-${index}`} icon={item.icon}>
              {item.text}
            </MarqueeItem>
          ))}
        </Marquee>
      </div>
    </section>
  );
}