import React from "react";

export default function AboutPage() {
  return (
    <div className=" bg-gray-900 flex justify-center py-6 ">
      <div className="  container flex flex-col justify-center mx-auto px-4 gap-4">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-400 ">
          About EC SHope
        </h1>

        <p className="text-lg text-gray-200 mb-6 text-center">
          Your one-stop destination for everything you love — from fashion to
          electronics.
        </p>

        <div className="space-y-6 text-gray-100  text-center">
          <p>
            At <strong>EC SHope</strong>, we believe shopping should be fast,
            fun, and reliable. That's why we’ve created a platform where
            customers can discover a wide range of products from trusted brands
            — all in one place.
          </p>

          <p>
            Whether you're looking for the latest fashion trends, tech gadgets,
            home essentials, or everyday accessories, EC SHope offers curated
            collections to meet every need and lifestyle.
          </p>

          <p>We pride ourselves on providing:</p>
          
          <div className=" flex justify-center py-5">
            <ul className="list-disc list-inside mt-2  text-start ">
            <li>🚚 Fast & Free Shipping</li>
            <li>💳 Secure Payments</li>
            <li>⭐ Quality Products</li>
            <li>📞 24/7 Customer Support</li>
          </ul>
          </div>

          <p>
            EC SHope is more than just an e-commerce store — it's a growing
            community of smart shoppers who value convenience, quality, and
            savings. We continuously work to improve your shopping experience
            with new features, better deals, and a seamless interface.
          </p>

          <p>
            <strong>Thank you</strong> for being a part of the EC SHope family.
            We're excited to serve you!
          </p>
        </div>
      </div>
    </div>
  );
}
