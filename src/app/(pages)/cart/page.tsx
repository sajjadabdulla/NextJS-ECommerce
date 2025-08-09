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
    return (
      <div className="p-6 text-center  text-gray-600">Loading cart...</div>
    );
  }

  return (
    <div className="items-center p-4 sm:p-6  bg-gray-900 mx-auto  flex flex-col gap-5 ">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        Your Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-lg h-screen">
          Your cart is empty.{" "}
          <Link href="/" className="text-blue-500 underline">
            Start shopping!
          </Link>
        </p>
      ) : (
        <>
          <div className="flex container justify-center">
            <div className="space-y-4 sm:w-full  flex flex-col gap-2">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.name}`}
                  className="flex flex-col sm:flex-row gap-4 bg-gray-800 items-center  sm:items-center border p-4 rounded-md shadow-sm"
                >
                  <div className="w-35 sm:w-24 bg-gray-300 h-35 sm:h-24 relative flex-shrink-0 mx-auto sm:mx-0">
                    {item.thumbnail ? (
                      <Image
                        src={item.thumbnail}
                        alt={item.name || "product image"}
                        fill
                        className="object-fill rounded-md w-20 sm:w-20 md:w-64 lg:w-80 xl:w-96 h-auto"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 rounded-md flex items-center justify-center text-sm text-gray-500">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="mt-4 sm:mt-0 flex flex-col sm:ml-4 flex-1 text-center sm:text-left">
                    <Link
                      href={`/products/${item.id}`}
                      className="text-lg font-semibold  hover:underline"
                    >
                      <h3>{item.title}</h3>
                    </Link>
                    <p className="text-gray-200">${item.price?.toFixed(2)}</p>

                    <div className="flex justify-center gap-2 sm:justify-start items-center mt-2 space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={item.quantity <= 1}
                        className="px-2 py-1 border rounded bg-gray-700 disabled:opacity-50"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-2 py-1 bg-gray-700 border rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="mt-2 sm:mt-0 sm:ml-4 text-center sm:text-left">
                    <button
                      onClick={() => removeItemFromCart(item.id)}
                      className="text-red-500 hover:underline mt-2 block"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center border-t pt-4 space-y-4 sm:space-y-0">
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
