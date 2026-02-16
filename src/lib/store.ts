// Simple store for cart management without external dependencies

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Espresso",
    price: 450,
    description: "Rich and bold espresso blend from finest Arabica beans",
    image: "/n1.jpeg",
    category: "Espresso",
    rating: 4.9
  },
  {
    id: 2,
    name: "Caramel Macchiato",
    price: 550,
    description: "Sweet caramel with velvety steamed milk and espresso",
    image: "/n2.jpeg",
    category: "Specialty",
    rating: 4.8
  },
  {
    id: 3,
    name: "Iced Mocha Frappe",
    price: 600,
    description: "Chilled coffee blended with chocolate and cream",
    image: "/n3.jpeg",
    category: "Cold Drinks",
    rating: 4.7
  },
  {
    id: 4,
    name: "Classic Cappuccino",
    price: 400,
    description: "Perfect balance of espresso, steamed milk and foam",
    image: "/n4.jpeg",
    category: "Classic",
    rating: 4.9
  },
  {
    id: 5,
    name: "Hazelnut Latte",
    price: 500,
    description: "Smooth latte with aromatic hazelnut essence",
    image: "/n5.jpeg",
    category: "Flavored",
    rating: 4.6
  },
  {
    id: 6,
    name: "Turkish Coffee",
    price: 350,
    description: "Traditional strong coffee with authentic preparation",
    image: "/n6.jpeg",
    category: "Traditional",
    rating: 4.8
  },
  {
    id: 7,
    name: "Affogato Deluxe",
    price: 650,
    description: "Hot espresso poured over premium vanilla gelato",
    image: "/n1.jpeg",
    category: "Dessert",
    rating: 4.9
  },
  {
    id: 8,
    name: "Matcha Coffee Fusion",
    price: 580,
    description: "Unique blend of matcha green tea and cold brew",
    image: "/n2.jpeg",
    category: "Specialty",
    rating: 4.5
  }
];

export const ownerInfo = {
  name: "Hafiz Syed Sajid Hussain",
  phone: "0308 4591993",
  email: "sajidsyedhafizsajidsyed@gmail.com",
  address: "Village Adlana, Teh Bhawana, Dist Chiniot",
  shopName: "Hafiz Sajid Syed Coffee Hub"
};

// Cart state management
let cart: CartItem[] = [];
const listeners: Set<() => void> = new Set();

export function getCart(): CartItem[] {
  return [...cart];
}

export function addToCart(product: Product): void {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  notifyListeners();
}

export function removeFromCart(productId: number): void {
  cart = cart.filter(item => item.id !== productId);
  notifyListeners();
}

export function updateQuantity(productId: number, quantity: number): void {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      notifyListeners();
    }
  }
}

export function getCartTotal(): number {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartCount(): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function clearCart(): void {
  cart = [];
  notifyListeners();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyListeners(): void {
  listeners.forEach(listener => listener());
}