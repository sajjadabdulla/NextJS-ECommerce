"use client";

import { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { CartItem } from "@/typeScript/productCard";
import Link from "next/link";

export default function CartIconWithCount() {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    const getCartCount =() => {
      const parsed= JSON.parse(localStorage.getItem("EC_cart") || "[]");
      const totalQty = parsed.reduce((sum:number, item:any) => sum + item.quantity, 0);
      setCount(totalQty);
    };
     getCartCount()

   const interval = setInterval(getCartCount, 500); // check every 500ms

  return () => clearInterval(interval);
  }, []);

  return (
    <Link href="/cart" className="relative inline-block">
      <FaShoppingCart size={18} className="text-yellow-500" />
      {count > 0 && (
        <span className="absolute -top-3 -right-3 bg-red-500  text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
          {count}
        </span>
      )}
    </Link>
  );
}
