export type CategorySlug =
  | "burgers"
  | "pizza"
  | "pasta"
  | "indian"
  | "chinese"
  | "asian"
  | "desserts"
  | "beverages"
  | "healthy-food";

export type DietType = "veg" | "non-veg";

export interface SizeOption {
  id: string;
  label: string;
  serving: string;
  priceDelta: number;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
  category?: "addon" | "topping";
}

export interface FoodItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  prepTime: string;
  servingSize: string;
  calories: number;
  diet: DietType;
  isSignature?: boolean;
  isChefRecommended?: boolean;
  isTrending?: boolean;
  popularity: number;
  image: string;
  gallery: string[];
  ingredients: string[];
  allergens: string[];
  sizes: SizeOption[];
  addons: AddonOption[];
  toppings: AddonOption[];
  tags: string[];
}

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  editorialTag: string;
  description: string;
  image: string;
  featuredOnHome: boolean;
  itemCount: number;
}

export interface CartCustomization {
  size?: SizeOption;
  addons: AddonOption[];
  toppings: AddonOption[];
  instructions?: string;
}

export interface CartItem {
  cartItemId: string;
  foodId: string;
  slug: string;
  name: string;
  image: string;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  diet: DietType;
  customization: CartCustomization;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  minOrder: number;
  maxDiscount?: number;
  expiresAt: string;
  active: boolean;
  usageCount: number;
}

export interface Address {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export type OrderStatus =
  | "Order Placed"
  | "Confirmed"
  | "Preparing"
  | "Ready for Pickup"
  | "Out for Delivery"
  | "Delivered";

export interface OrderTimelineStep {
  status: OrderStatus;
  timestamp: string;
  note: string;
  completed: boolean;
}

export interface OrderItem {
  foodId: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  customizationSummary?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: "COD" | "UPI" | "Card" | "NetBanking";
  paymentStatus: "Paid" | "Pending";
  status: OrderStatus;
  address: Address;
  deliveryInstructions?: string;
  estimatedDelivery: string;
  createdAt: string;
  timeline: OrderTimelineStep[];
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatar?: string;
  role: "customer" | "admin";
  joinedAt: string;
  ordersCount: number;
  totalSpent: number;
  status: "Active" | "VIP" | "Suspended";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  dishOrdered: string;
  avatarInitials: string;
}

export interface ReviewItem {
  id: string;
  foodId: string;
  foodName: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: "Published" | "Flagged" | "Hidden";
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "info";
}
