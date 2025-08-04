import { calculatePercentage } from "./CalculatePercentage";
import { PrizeSectionProps } from "@/typeScript/productCard";


const PrizeSection = ({
  price,
  discountPercentage,
  mainText = "text-3xl",
  secText = "text-lg",
}: PrizeSectionProps) => {
  const priceInRupees = Math.round(price * 80);
  const discountValue = calculatePercentage(priceInRupees, discountPercentage);
  const originalPrice = priceInRupees + discountValue;

  return (
    <div className="my-2 flex items-center gap-4">
      <span className={`${mainText} font-semibold text-white`}>
        ₹{priceInRupees}
      </span>
      <span
        className={`${secText} line-through text-[var(--foreground-muted)]`}
      >
        ₹{originalPrice.toFixed(2)}
      </span>
      <span className={`${secText} text-emerald-500`}>
        ({discountPercentage}% OFF)
      </span>
    </div>
  );
};

export default PrizeSection;
