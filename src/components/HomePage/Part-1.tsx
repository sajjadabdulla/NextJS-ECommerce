"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function Part(){
  const [showTitle, setShowTitle] = useState(false);
  
    useEffect(() => {
      const timer = setTimeout(() => {
        setShowTitle(true);
      }, 100);
  
      return () => clearTimeout(timer);
    }, []);
  return (
    <section className="text-gray-400 body-font">
      <div className="container px-5 py-10 mx-auto flex flex-wrap">
       <div className="flex w-full mb-20 flex-wrap">
        <h1
          className={`sm:text-3xl text-2xl font-medium title-font text-white lg:w-1/3 lg:mb-0 mb-4 transition-all duration-1000 ease-out
       ${
         showTitle ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
       }`}
        >
          Shop Smarter with EC SHOP Supermarket
        </h1>
        <p
          className={`lg:pl-6 lg:w-2/3 mx-auto leading-relaxed  text-base transition-all duration-1000 ease-out
      ${showTitle ? "translate-y-0 opacity-100" : "translate-x-20 opacity-0"}`}
        >
          We’ve got everything you need — from farm-fresh veggies to pantry
          staples and home essentials. Fast delivery, easy returns, and great
          deals every day. Your trusted neighborhood supermarket, now online.
        </p>
      </div>
      <div className={`flex flex-wrap md:-m-2 -m-1 py-5 transition-all duration-1000 ease-out 
      ${showTitle ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}>
        <div className="flex flex-wrap w-1/2">
          <div className="md:p-2 p-1 w-1/2">
            <Image
              alt="gallery"
              className="w-full object-cover h-full object-center block"
              width={800}
              height={800}
              src="/HomeOfferImg-1.jpg"
            />
          </div>
          <div className="md:p-2 p-1 w-1/2">
            <Image
              alt="gallery"
              className="w-full object-cover h-full object-center block"
              width={800}
              height={800}
              src="/HomeOfferImg-2.jpg"
            />
          </div>
          <div className="md:p-2 p-1 w-full">
            <Image
              alt="gallery"
              className="w-full h-full object-cover object-center block"
              width={800}
              height={800}
              src="/HomeOfferImg-3.jpg"
            />
          </div>
        </div>
        <div className="flex flex-wrap w-1/2">
          <div className="md:p-2 p-1 w-full">
            <Image
              alt="gallery"
              className="w-full h-full object-cover object-center block"
              width={800}
              height={800}
              src="/HomeOfferImg-4.jpg"
            />
          </div>
          <div className="md:p-2 p-1 w-1/2">
            <img
              alt="gallery"
              className="w-full object-cover h-full object-center block"
              width={800}
              height={800}
              src="/HomeOfferImg-5.jpg"
            />
          </div>
          <div className="md:p-2 p-1 w-1/2">
            <img
              alt="gallery"
              className="w-full object-cover h-full object-center block"
              width={800}
              height={800}
              src="/HomeOfferImg-6.jpg"
            />
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
