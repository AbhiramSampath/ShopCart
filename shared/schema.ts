import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
});

export const cartItems = pgTable("cart_items", {
  id: varchar("id").primaryKey(),
  productId: varchar("product_id").notNull(),
  qty: integer("qty").notNull(),
});

export const insertCartItemSchema = createInsertSchema(cartItems).pick({
  productId: true,
  qty: true,
}).extend({
  qty: z.number().int().positive("Quantity must be positive"),
});

export const updateCartItemSchema = z.object({
  productId: z.string(),
  qty: z.number().int().positive("Quantity must be positive"),
});

export const checkoutSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
});

export type Product = typeof products.$inferSelect;
export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type UpdateCartItem = z.infer<typeof updateCartItemSchema>;
export type CheckoutData = z.infer<typeof checkoutSchema>;

export interface CartWithTotal {
  items: Array<CartItem & { product: Product }>;
  total: number;
}

export interface Receipt {
  total: number;
  timestamp: string;
  items: Array<{ name: string; qty: number; price: number }>;
}
