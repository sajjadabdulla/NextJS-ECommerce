import React from "react";
import { productServices } from "@/app/services/productServices";
import Link from "next/link";
import { Product } from "@/typeScript/productCard";

type Props = {
  Category: string;
};

export default async function ScrolinCategoryPage({ Category }: Props) {
  const res = await productServices.getProductCategory(Category);
  const Cards = res?.products || [];

  return (
    <section className=" body-font">
      <div className="flex flex-col gap-10 container  mx-auto ">
        <div className="flex-col flex-wrap flex gap-2 sm:-m-4 -mx-4 -mb-10 -mt-4">
          {Cards.map((prod: Product) => (
            <Link key={prod.id} href={"/products/"+ prod.id}>
            <div  className="max-w-xs mx-auto bg-gray-300 rounded-lg shadow-md overflow-hidden mb-6">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 w-full">
                  <img
                    src={prod.thumbnail}
                    alt="..."
                    className="h-full w-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                  />
                </div>
                <div className="md:w-2/3 p-4">
                  <h5 className=" font-semibold text-black mb-2">{prod.title}</h5>
                  <p className="text-green-600">${prod.price}</p>
                 
                </div>
              </div>
            </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
