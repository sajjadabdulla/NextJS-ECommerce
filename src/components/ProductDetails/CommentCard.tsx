import RatingStars from "./RatingStarsProps";

interface CommentCardProps {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

const CommentCard = ({
  rating,
  comment,
  date,
  reviewerName,
  reviewerEmail,
}: CommentCardProps) => {
  return (
    <div className="w-full flex-1 p-4 rounded-2xl shadow-md border border-[var(--border)] bg-[var(--card-background)]">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-[var(--foreground)]">{reviewerName}</h3>
        <span className="text-sm text-gray-500">{date}</span>
      </div>

      {/* Email */}
      <p className="text-sm text-gray-500 mb-2">{reviewerEmail}</p>

      {/* Rating */}
      <div className="product-rating text-sm flex mb-2">
        <RatingStars className="inline-flex gap-1" rating={Math.round(rating)} />
        <span className="tracking-wider pl-3 text-[var(--foreground-muted)]">
          ({rating} rating)
        </span>
      </div>

      {/* Comment */}
      <p className="text-[var(--foreground)] text-base italic">{comment}</p>
    </div>
  );
};

export default CommentCard;
