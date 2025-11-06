import { type Product, type CartItem, type InsertCartItem, type UpdateCartItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  
  getCart(): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(item: UpdateCartItem): Promise<CartItem | undefined>;
  removeFromCart(productId: string): Promise<boolean>;
  clearCart(): Promise<void>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cart: Map<string, CartItem>;

  constructor() {
    this.products = new Map();
    this.cart = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const products: Product[] = [
      { id: '1', name: 'Premium Wireless Headphones', price: '149.99' },
      { id: '2', name: 'Smart Watch Pro', price: '299.99' },
      { id: '3', name: 'Laptop Stand Aluminum', price: '49.99' },
      { id: '4', name: 'USB-C Hub 7-in-1', price: '79.99' },
      { id: '5', name: 'Mechanical Keyboard RGB', price: '129.99' },
      { id: '6', name: 'Wireless Mouse Ergonomic', price: '59.99' },
      { id: '7', name: 'Webcam 4K HD', price: '89.99' },
      { id: '8', name: 'Portable SSD 1TB', price: '119.99' },
    ];

    products.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getCart(): Promise<CartItem[]> {
    return Array.from(this.cart.values());
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    const existingItem = Array.from(this.cart.values()).find(
      item => item.productId === insertItem.productId
    );

    if (existingItem) {
      existingItem.qty += insertItem.qty;
      this.cart.set(existingItem.id, existingItem);
      return existingItem;
    }

    const id = randomUUID();
    const cartItem: CartItem = {
      id,
      productId: insertItem.productId,
      qty: insertItem.qty,
    };
    this.cart.set(id, cartItem);
    return cartItem;
  }

  async updateCartItem(updateItem: UpdateCartItem): Promise<CartItem | undefined> {
    const cartItem = Array.from(this.cart.values()).find(
      item => item.productId === updateItem.productId
    );

    if (!cartItem) {
      return undefined;
    }

    cartItem.qty = updateItem.qty;
    this.cart.set(cartItem.id, cartItem);
    return cartItem;
  }

  async removeFromCart(productId: string): Promise<boolean> {
    const cartItem = Array.from(this.cart.values()).find(
      item => item.productId === productId
    );

    if (!cartItem) {
      return false;
    }

    return this.cart.delete(cartItem.id);
  }

  async clearCart(): Promise<void> {
    this.cart.clear();
  }
}

export const storage = new MemStorage();
