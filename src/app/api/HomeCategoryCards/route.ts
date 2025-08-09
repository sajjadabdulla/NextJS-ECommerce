import { NextResponse } from "next/server";

export const GET = async () => {
  const cards = [
    {
      id: "1",
      title: "fragrances",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-1.jpeg",
    },
    {
      id: "2",
      title: "Womens-Bags",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-2.jpg",
    },
    {
      id: "3",
      title: "Motorcycle",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-3.png",
    },
    {
      id: "4",
      title: "Tops",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-4.webp",
    },
    {
      id: "5",
      title: "Kitchen-Accessories",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-5.jpeg",
    },
    {
      id: "6",
      title: "womens-shoes",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-6.jpg",
    },
    {
      id: "7",
      title: "Vehicle",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-7.jpg",
    },
    {
      id: "8",
      title: "Mens-Shirts",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-8.jpg",
    },
    {
      id: "9",
      title: "Womens-Watches",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-9.jpg",
    },
    {
      id: "10",
      title: "Womens-Dresses",
      discription: "uy6Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.rert",
      image: "/HomeCategoryImg-10.webp",
    },
    {
      id: "11",
      title: "Mens-Watches",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-11.jpg",
    },
    {
      id: "12",
      title: "mobile-accessories",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-12.jpeg",
    },
    {
      id: "13",
      title: "Beauty",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-13.jpg",
    },
    {
      id: "14",
      title: "Home-Decoration",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-14.webp",
    },
    {
      id: "15",
      title: "Furniture",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-15.jpg",
    },
    {
      id: "16",
      title: "Laptops",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-16.webp",
    },
    {
      id: "17",
      title: "Groceries",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-17.jpg",
    },
    {
      id: "18",
      title: "Skin-Care",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-18.webp",
    },
    {
      id: "19",
      title: "Mens-Shoes",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-19.jpg",
    },
    {
      id: "20",
      title: "Smartphones",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-20.webp",
    },
    {
      id: "21",
      title: "Sports-Accessories",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-21.jpg",
    },
    {
      id: "22",
      title: "Sunglasses",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-22.jpg",
    },
    {
      id: "23",
      title: "Tablets",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-23.jpg",
    },
    {
      id: "24",
      title: "Womens-Jewellery",
      discription: "Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better.",
      image: "/HomeCategoryImg-24.jpg",
    },
  ];
  return NextResponse.json(cards)
};
