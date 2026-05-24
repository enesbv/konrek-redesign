"use client";

import { useEffect, useState } from "react";

export default function ScaleWrapper({ children }: { children: React.ReactNode }) {
  const [scale, setScale] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      const scaleX = windowWidth / 1920;
      const scaleY = windowHeight / 1080;
      
      // İçerik için her zaman ekrana tam sığacak orantılı küçültme (aspect ratio korunur)
      setScale(Math.min(scaleX, scaleY));
    };

    handleResize(); // Initial call
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div 
      className="flex items-center justify-center w-screen h-screen overflow-hidden bg-slate-950 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero_background.jpg')" }}
    >
      <div 
        className={`relative bg-transparent flex-shrink-0 origin-center transition-opacity duration-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{
          width: "1920px",
          height: "1080px",
          transform: `scale(${scale})`,
          overflow: 'hidden'
        }}
      >
        {children}
      </div>
    </div>
  );
}
