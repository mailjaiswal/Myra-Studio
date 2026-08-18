export interface Product {
  id: string;
  name: string;
  slug: string;
  collection: 'lighting' | 'ceramics' | 'furniture' | 'textiles' | 'objects' | 'seasonal' | 'new' | 'gifts';
  price: number;
  description: string;
  longDescription: string;
  materials: string;
  dimensions: string;
  images: string[];
  featured?: boolean;
  new?: boolean;
  inStock?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  heroImage: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    apartment?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  shippingMethod: string;
  createdAt: string;
}
