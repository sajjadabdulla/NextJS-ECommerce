"use client";
import { useRouter } from "next/navigation";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="inline-flex text-white bg-blue-500 border-0 py-2 px-10 focus:outline-none hover:bg-indigo-600 rounded text-sm sm:text-lg md:text-sm lg:text-xl xl:text-xl"
    >
      Go Back
    </button>
  );
}
