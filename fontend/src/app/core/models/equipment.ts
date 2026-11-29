export interface Equipment {
  id: number;
  name: string;
  category: string;
  description: string;
  image?: string | null;
  price?: number;
  quantity: number;
  status: string;
}