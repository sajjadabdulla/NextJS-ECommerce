import { Star } from "lucide-react";
import React from "react";

interface RatingStarsProps extends React.HTMLAttributes<HTMLSpanElement> {
  rating: number;
}

const RatingStars = ({ rating, className, ...props }: RatingStarsProps) => {
  const roundedRating = Math.round(rating);
  const totalStars = 5;

  const filledStars = Array.from({ length: roundedRating }, (_, i) => (
    <Star key={`filled-${i}`} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
  ));

  const emptyStars = Array.from({ length: totalStars - roundedRating }, (_, i) => (
    <Star key={`empty-${i}`} className="w-4 h-4 text-gray-600" />
  ));

  return (
    <span className={className} {...props}>
      {filledStars}
      {emptyStars}
    </span>
  );
};

export default RatingStars;
