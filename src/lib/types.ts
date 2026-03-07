export interface Review {
  id?: string;
  name: string;
  review: string;
  rating: number;
  insta?: string;
  movingFrom?: string;
  heardFrom?: string;
  verified: boolean;
  createdAt: number;
}
