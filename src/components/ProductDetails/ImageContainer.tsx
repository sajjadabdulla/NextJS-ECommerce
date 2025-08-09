'use client';

import Image from "next/image";
import { useState } from "react";

interface ImageContainerProps {
  productDetails: {
    thumbnail: string;
    images: string[];
    title: string;
  };
}

export default function ImageContainer({ productDetails }: ImageContainerProps) {
  const { images, thumbnail, title } = productDetails;
  const [selectedImage, setSelectedImage] = useState<string>(thumbnail || images[0]);

  return (
    <div className="w-full md:w-[400px]">
      {/* Main Image */}
      <div className="relative w-full h-[400px] rounded overflow-hidden border border-gray-900 bg-gray-100">
        <Image
          src={selectedImage}
          alt={title}
          fill
          className="object-contain"
          priority
        />
         <div className="flex gap-3 mt-4 flex-wrap justify-center flex-col p-2">
          {images.map((img, index) => (
            <div
              key={`${title}-thumb-${index}`}
              onClick={() => setSelectedImage(img)}
              className={`relative w-16 h-16 border-2  bg-white cursor-pointer rounded-md transition duration-200 ${
                selectedImage === img ? "border-yellow-500" : "border-gray-600"
              }`}
            >
              <Image
                src={img}
                alt={`${title} ${index}`}
                fill
                className="object-cover rounded-md"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Thumbnails */}
       
      
    </div>
  );
}
