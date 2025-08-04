
import { calculatePercentage } from "./CalculatePercentage";
import { PrizeSectionProps } from "@/typeScript/productCard";


const PrizeSection = ({ discountPercentage, price, mainText = "", secText = "" }: PrizeSectionProps) => {
  const priceRupees = Math.round(price * 80); // Assuming price is in USD → INR
  const originalPrice = (
    priceRupees +
    calculatePercentage(priceRupees, Math.round(discountPercentage))
  ).toFixed(2);

  return (
    <div className="my-1 flex gap-3 items-center">
      <span className={mainText}>₹{priceRupees}</span>
      <span className={`${secText} line-through text-[var(--foreground-muted)]`}>
        ₹{originalPrice}
      </span>
      <span className={`${secText} text-emerald-500`}>
        ({discountPercentage}% off)
      </span>
    </div>
  );
};

export default PrizeSection;
