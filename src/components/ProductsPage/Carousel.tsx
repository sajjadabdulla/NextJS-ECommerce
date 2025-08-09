"use client";

import { useEffect, useState } from "react";


const title = [
  {  caption: "Welcome to EC SHope - Unbeatable Offers!" },
  {  caption: "All Categories at One Place - EC SHope" },
  {  caption: "Fashion, Electronics & More - Only at EC SHope" },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % title.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full  mx-auto overflow-hidden shadow-lg relative h-40">
      {title.map((title, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          
          <div className="absolute inset-0  bg-opacity-30 flex items-center justify-center pl-4">
            <h2 className="text-white text-3xl font-bold shadow-lg text-center">
              {title.caption}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
}
