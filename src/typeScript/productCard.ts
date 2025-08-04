export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category?: string;
  discountPercentage: number;
  rating: number;
  description: string;
  prod? : Product;
  name?: string;
  stock: number;
  brand: string;
  images: string[];
  availabilityStatus: string;
  reviews: Review[];
  tags: string[];


}

export interface CartItem extends Product {
  quantity: number;

}

export interface Props {
  params: {
    productId: number;
    prod? : Product;
    productDetails:Product;
  };
}
export interface PrizeSectionProps {
  discountPercentage: number;
  price: number;
  mainText?: string;
  secText?: string;
}