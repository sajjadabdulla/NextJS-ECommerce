import React from "react";
import { Link, Star } from "lucide-react";
import { productServices } from "@/app/services/productServices";
import { Props, Product } from "@/typeScript/productCard";
import AddToCartButton from "@/components/HandleCart/cart";
import CommentCard from "@/components/ProductDetails/CommentCard";
import PrizeSection from "@/components/ProductDetails/PrizeSection";
import ImageContainer from "@/components/ProductDetails/ImageContainer";
import ScrolinCategoryPage from "@/components/ProductDetails/SceolingPart";
import GoBackButton from "@/components/ProductDetails/GoBackButton";

export default async function Detailspage(props: Props) {
  const params = await props.params;
  const id: number = params.productId;

  const prod: Product = await productServices.getProductId(id);

  const discountPercentage = Math.round(prod.discountPercentage);

  return (
    <section className="flex bg-gray-800 flex-col gap-10 w-full p-5 px-10">
      <div className="flex flex-col gap-4 md:flex-row w-full">
        <ImageContainer productDetails={prod} />
        <div className="flex-1 mt-2 flex flex-col gap-2">
          <h2 className="font-bold text-2xl">{prod.title}</h2>
          <p className="mt-1 text-xl text-gray-300">{prod.description}</p>

          <div className="rating flex gap-3 my-3">
            <span className="flex bg-emerald-500 pl-1 py-0.5 rounded-xs text-sm items-center gap-1 w-[50px]">
              {prod.rating}
              <Star className="size-3 fill-white" />
            </span>
            <span className="text-gray-400 font-semibold">
              {prod.reviews.length} reviews.
            </span>
          </div>

          <PrizeSection
            discountPercentage={discountPercentage}
            price={prod.price}
            mainText="text-lg"
            secText="text-lg"
          />

          <div className="mt-3">
            <span className="  border-gray-700">
              
              <span className="text-gray-400"> #{prod.tags.join(" #")}</span>
            </span>
          </div>

          <div className="mt-4">
            <span>
              Status:{" "}
              <span
                className={`${
                  prod.availabilityStatus.includes("Low")
                    ? "bg-red-800"
                    : "bg-green-700"
                } rounded-sm p-1 text-white border border-gray-700`}
              >
                {prod.availabilityStatus}
              </span>
            </span>
          </div>

          <div className="pt-6 flex justify-evenly gap-5">
            <AddToCartButton key={prod.id} product={prod} />
            <GoBackButton />
          </div>
        </div>

        <div className="h-100 rounded-xl overflow-y-scroll bg-gray-600 s p-4">
          <h1 className="text-2xl font-bold mb-4">Similar Products</h1>
          <div className="space-y-4 ">
            <ScrolinCategoryPage key={prod.id} Category={prod.category || ""} />
          </div>
        </div>
      </div>

      <div>
        <h1 className="font-semibold text-2xl mb-3 ml-1">
          Comments from the buyers:
        </h1>
        <div className="flex md:flex-row flex-col gap-5 flex-wrap">
          {prod.reviews.map((review, index) => (
            <CommentCard key={index} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
