export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  pricePerDay?: number;
  image?: string;
}
