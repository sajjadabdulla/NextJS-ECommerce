"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { CartItem, Product } from "@/typeScript/productCard";

type Props = {
  product: Product;
};

export default function AddToCartButton({ product}: Props) {
  const router = useRouter();

  const handleAddToCart = () => {
    const existingCart: CartItem[] = JSON.parse(
      localStorage.getItem("EC_cart") || "[]"
    );

    const itemInCart = existingCart.find((item) => item.id === product.id);

    let updatedCart: CartItem[];
    if (itemInCart) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...existingCart, { ...product, quantity: 1 } as CartItem];
    }

    localStorage.setItem("EC_cart", JSON.stringify(updatedCart));
    alert(`${product.title} added to cart!`);
    router.push("/cart");
  };

  return (
    <button
      className="inline-flex text-white bg-yellow-500 border-0 py-2 px-10 focus:outline-none hover:bg-indigo-600 rounded text-sm sm:text-lg md:text-sm lg:text-xl xl:text-xl"
      onClick={handleAddToCart}
    >
      Add to Cart
    </button>
  );
}
