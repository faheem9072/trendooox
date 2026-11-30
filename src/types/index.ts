export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: 'fan' | 'spotlight';
  name: string;
  tagline: string;
  power?: string;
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

export type PaymentMethod = 'upi' | 'gateway' | 'cod' | 'whatsapp';
export type PaymentStatus = 'paid' | 'pending' | 'refunded';
export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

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
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
}

export interface SiteSettings {
  brandName: string;
  parentBrand: string;
  tagline: string;
  heroHeadline: string;
  heroSubtext: string;
  announcementText: string;
  showAnnouncement: boolean;
  whatsappNumber: string;
  contactEmail: string;
  contactAddress: string;
  deliveryCharge: number;
  codEnabled: boolean;
  upiId: string;
  adminPasskey: string;
  supabaseUrl?: string;
  supabaseKey?: string;
}
