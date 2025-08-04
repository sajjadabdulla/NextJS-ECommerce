"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { CartItem } from "@/typeScript/productCard";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedCart = localStorage.getItem("EC_cart");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart) as CartItem[]);
    }
    setLoading(false);
  }, []);

  const updateQuantity = (productId: number, delta: number) => {
    const updatedCart = cartItems.map((item) =>
      item.id === Number(productId)
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("EC_cart", JSON.stringify(updatedCart));
  };

  const removeItemFromCart = (productId: number) => {
    const updatedCart = cartItems.filter(
      (item) => item.id !== Number(productId)
    );
    setCartItems(updatedCart);
    localStorage.setItem("EC_cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading cart...</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-lg">
          Your cart is empty.{" "}
          <Link href="/" className="text-blue-500 underline">
            Start shopping!
          </Link>
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={`${item.id}-${item.name}`}
                className="flex items-center border p-4 rounded-md shadow-sm"
              >
                <div className="flex-shrink-0 w-24 h-24 relative">
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.name || "product image"}
                      fill
                      className="object-cover rounded-md"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 rounded-md flex items-center justify-center text-sm text-gray-500">
                      No Image
                    </div>
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <Link
                    href={`/products/${item.id}`}
                    className="text-lg font-semibold text-blue-600 hover:underline"
                  >
                    <h3>{item.name}</h3>
                  </Link>
                  <p className="text-gray-700">${item.price?.toFixed(2)}</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      disabled={item.quantity <= 1}
                      className="px-2 py-1 border rounded disabled:opacity-50"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-2 py-1 border rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div>
                  {item.title}
                </div>
                <button
                  onClick={() => removeItemFromCart(item.id)}
                  className="ml-4 text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-between items-center border-t pt-4">
            <h2 className="text-xl font-semibold">
              Total: ${totalPrice.toFixed(2)}
            </h2>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
