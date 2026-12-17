export type ProductCategory = "T-SHIRTS" | "HOODIES" | "OVERSIZED";
export type ProductShade = "BLACK" | "WHITE" | "NAVY";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shade: ProductShade;
  price: number;
  compareAtPrice: number | null;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
  frontImage: string;
  backImage: string;
  isNew: boolean;
  featured: boolean;
  stock: number;
  createdAt: string;
}

export type PaymentStatus = "PENDING_VERIFICATION" | "VERIFIED" | "REJECTED";
export type OrderStatus =
  | "PAYMENT_PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  notes: string;
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  slipUrl: string;
  bankReference: string;
  adminNote: string;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface StoreSettings {
  id: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  branchName: string;
  whatsappNumber: string;
  shippingFee: number;
  freeShippingOver: number;
  dropTitle: string;
  dropEndDate: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}
