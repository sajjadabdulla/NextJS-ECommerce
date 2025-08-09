"use client";
import React, { useState } from "react";
import { Product } from "@/typeScript/productCard";
import ProductCard from "./ProductCard";

export default function SearchBar({ prod }: { prod: Product[] }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = prod.filter((product: Product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-5 ">
      <div className="mb-6 flex justify-center px-5 ">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full text-white  md:w-1/2 p-2 border bg-gray-800 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"/>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="flex flex-wrap -m-4 justify-center">
          {filteredProducts.map((prod) => (
            <ProductCard key={prod.id} prod={prod} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-lg font-semibold h-screen flex justify-center">
          No products found for "{searchQuery}"
        </p>
      )}
    </div>
  );
}
