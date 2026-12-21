export type ProductCategory = "T-SHIRTS" | "HOODIES" | "OVERSIZED";
export type ProductType = "REGULAR_TSHIRT" | "OVERSIZED_TSHIRT" | "HOODIE";
export type ProductShade = "BLACK" | "WHITE" | "NAVY" | "RED" | "CHARCOAL" | "OTHER";
export type ProductStatus = "DRAFT" | "COMING_SOON" | "AVAILABLE" | "ARCHIVED";
export type ChapterStatus = "DRAFT" | "COMING_SOON" | "AVAILABLE" | "ARCHIVED";

export interface ProductVariant {
  sku: string;
  size: string;
  color: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  designCode?: string;
  chapterSlug?: string;
  chapterName?: string;
  category: ProductCategory;
  productType?: ProductType;
  shade: ProductShade;
  price: number;
  compareAtPrice: number | null;
  costPrice?: number | null; // Protected: stripped from public API responses
  meaning?: string;
  description: string;
  fabric: string;
  gsm?: string;
  gsmConfirmed?: boolean;
  fit?: string;
  careInstructions?: string[];
  includesStoryCard?: boolean;
  isLimitedEdition?: boolean;
  sku?: string;
  status?: ProductStatus;
  sizes: string[];
  colors: string[];
  variants?: ProductVariant[];
  frontImage: string;
  backImage: string;
  galleryImages?: string[];
  isNew: boolean;
  featured: boolean;
  stock: number;
  createdAt: string;
  updatedAt?: string;
}

export type PublicProduct = Omit<Product, "costPrice">;

export interface SubDesign {
  code: string;
  name: string;
  productType?: ProductType;
  status: ChapterStatus;
  productSlug?: string;
}

export interface ChapterColorSwatch {
  name: string;
  hex: string;
}

export interface Chapter {
  id: string;
  number: string; // "01" .. "07"
  order: number; // 1 .. 7
  slug: string;
  name: string;
  slogan: string;
  meaning: string;
  story: string;
  colorDirection: string;
  colorPalette: ChapterColorSwatch[];
  symbolKey:
    | "origin"
    | "vision"
    | "silent-ambition"
    | "struggle"
    | "rise"
    | "limitless"
    | "legacy";
  symbolConcept: string;
  coverImage?: string;
  releaseDate?: string | null;
  releaseLabel?: string;
  status: ChapterStatus;
  featured: boolean;
  subDesigns: SubDesign[];
  seoTitle?: string;
  seoDescription?: string;
  updatedAt?: string;
}

export type PaymentMethod = "BANK_TRANSFER" | "COD" | "ONLINE_GATEWAY";
export type PaymentStatus = "PENDING_VERIFICATION" | "VERIFIED" | "REJECTED" | "COD_PENDING" | "PAID";
export type OrderStatus =
  | "PENDING"
  | "PAYMENT_PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "PACKED"
  | "DISPATCHED"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "RETURNED";

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productSlug?: string;
  designCode?: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  idempotencyKey?: string;
  customerId?: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  district?: string;
  city: string;
  notes: string;
  subtotal: number;
  discountCode?: string;
  discountAmount?: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: PaymentMethod | string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  slipUrl: string;
  bankReference: string;
  courierName?: string;
  waybillNumber?: string;
  trackingLink?: string;
  adminNote: string;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface StoreSettings {
  id: string;
  // Announcement Bar
  announcementEnabled?: boolean;
  announcementText?: string;
  announcementLink?: string;
  // Hero Banner
  heroImage?: string;
  heroHeading?: string;
  heroSubheading?: string;
  // Bank Transfer & Payments
  bankTransferEnabled?: boolean;
  codEnabled?: boolean;
  onlineGatewayEnabled?: boolean;
  bankName: string;
  accountName: string;
  accountNumber: string;
  branchName: string;
  // Delivery
  shippingFee: number;
  freeShippingOver: number;
  deliveryEstimate?: string;
  // Contact & Socials
  whatsappNumber: string;
  contactEmail?: string;
  contactPhone?: string;
  studioLocation?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  // Legacy / Drop
  dropTitle: string;
  dropEndDate: string;
}

export interface DiscountCode {
  id: string;
  code: string;
  type: "PERCENTAGE" | "FIXED_LKR";
  value: number;
  minOrderAmount: number;
  maxUses: number | null;
  usedCount: number;
  active: boolean;
  expiresAt: string | null;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  chapterInterest?: string;
  consent: boolean;
  subscribedAt: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  caption: string;
  chapterSlug: string;
  imageUrl: string;
  featured: boolean;
  order: number;
  isPlaceholder?: boolean;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  district?: string;
  city?: string;
  address?: string;
  passwordHash: string;
  createdAt: string;
}

export type PublicCustomer = Omit<Customer, "passwordHash">;

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: "NEW" | "READ" | "RESOLVED";
  createdAt: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  designCode?: string;
  chapterName?: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  slug: string;
  name: string;
  designCode?: string;
  chapterName?: string;
  price: number;
  image: string;
}
