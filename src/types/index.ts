// Core types for the application

export interface Labour {
  id: string;
  full_name: string;
  image: File | string | null;
  profession: string;
  skills: { skill: string }[];
  bio: string;
  phone_number: string;
}

export interface StockItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  description: string;
  supplierName?: string;
  category: string;
  status: "in-stock" | "low-stock" | "out-of-stock";
}

export interface DashboardStats {
  totalLabours: number;
  totalItems: number;
  lowStockCount: number;
  totalRevenue: number;
}
