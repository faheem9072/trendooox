export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  power?: string;
  isTrending?: boolean;
  badgeText?: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice?: number;
  stock: number;
  isActive: boolean;
  images: string[];
  video?: string;
  videoPoster?: string;
  specifications: ProductSpecification[];
  highlights: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  mobileNumber: string;
  email: string;
  houseBuilding: string;
  streetLocality: string;
  city: string;
  state: string;
  pinCode: string;
}

export type PaymentMethod = 'razorpay' | 'upi' | 'cod' | 'whatsapp';
export type PaymentStatus = 'paid' | 'pending' | 'refunded';
export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
export type WarrantyStatus = 'none' | 'pending_payment' | 'active';

export interface WarrantyInfo {
  selected: boolean;
  fee: number;
  label: string;
  status: WarrantyStatus;
  activatedAt?: string;
  unboxingDate?: string;
  expiryDate?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: CustomerDetails;
  items: OrderItem[];
  subtotal: number;
  shippingCharge: number;
  codCharge?: number;
  warrantyCharge?: number;
  warranty?: WarrantyInfo;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
}

export interface CustomerInquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
  status: 'new' | 'replied' | 'resolved';
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  domainName: string;
  instagramHandle: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubtext: string;
  exclusiveTitle: string;
  exclusiveDescription: string;
  showcaseVideoUrl: string;
  showcaseVideoTitle: string;
  announcementText: string;
  showAnnouncement: boolean;
  callNumber: string;
  whatsappNumber: string;
  contactEmail: string;
  contactAddress: string;
  supportHours: string;
  deliveryCharge: number;
  codCharge: number;
  codEnabled: boolean;
  upiId: string;
  upiQrImage?: string;
  razorpayKeyId: string;
  razorpayPaymentLink: string;
  adminPasskey: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}
