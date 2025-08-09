"use client";

import { useState, useEffect } from "react";
import React from "react";
import Image from "next/image";
import { CategoryCards } from "@/typeScript/categoryProducts";
import Link from "next/link";

export default function Part2() {
  const [products, setProducts] = useState<CategoryCards[]>([]);

  useEffect(() => {
    fetch("/api/HomeCategoryCards")
      .then((res) => res.json())
      .then((data: CategoryCards[]) => setProducts(data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <section className="text-gray-400  body-font overflow-x-hidden ">
      <div className="container px-5 py-5 mx-auto ">
        <div className="flex flex-col text-center w-full mb-20 items-center">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-white">
            🛍️ EC SHOPE – Everything You Need, All in One Place
          </h1>
          <p className="lg:w-2/3  leading-relaxed text-base ">
            From heirloom style to modern tech, EC SHOPE has it all. ✨ Fashion,
            gadgets, accessories, home essentials & more – curated for
            trendsetters and everyday champions. Shop smart. Shop stylish. Shop
            EC SHOPE.
          </p>
        </div>

        <div className="flex flex-wrap pt-5 -m-4">
          {products.map((prod) => (
            <div key={prod.id} className="lg:w-1/3 sm:w-1/2 p-4">
              <Link href={"/HomePage/" + prod.title}>
                <div className="relative w-full aspect-[4/3] cursor-pointer">
                  <Image
                    alt="gallery"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    src={prod.image}
                    width={800}
                    height={800}
                  />
                  <div className="px-8 py-10 relative z-10 w-full h-full border-4 border-gray-800 bg-gray-900 opacity-0 hover:opacity-90">
                    <h1 className="title-font text-lg font-medium text-white mb-3">
                      {prod.title}
                    </h1>
                    <p className="leading-relaxed">{prod.discription}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
