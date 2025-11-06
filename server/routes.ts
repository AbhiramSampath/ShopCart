import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema, updateCartItemSchema, checkoutSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/products - Returns all products
  app.get("/api/products", async (_req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // POST /api/cart - Add product to cart (incremental)
  app.post("/api/cart", async (req, res) => {
    try {
      const parsed = insertCartItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request body", details: parsed.error });
      }

      const product = await storage.getProduct(parsed.data.productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const cartItem = await storage.addToCart(parsed.data);
      res.json(cartItem);
    } catch (error) {
      res.status(500).json({ error: "Failed to add item to cart" });
    }
  });

  // PATCH /api/cart - Update cart item quantity (set exact quantity)
  app.patch("/api/cart", async (req, res) => {
    try {
      const parsed = updateCartItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request body", details: parsed.error });
      }

      const product = await storage.getProduct(parsed.data.productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const cartItem = await storage.updateCartItem(parsed.data);
      if (!cartItem) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      res.json(cartItem);
    } catch (error) {
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  // DELETE /api/cart/:id - Remove item from cart (id is productId)
  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const productId = req.params.id;
      const removed = await storage.removeFromCart(productId);
      
      if (!removed) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to remove item from cart" });
    }
  });

  // GET /api/cart - Get cart with total
  app.get("/api/cart", async (_req, res) => {
    try {
      const cartItems = await storage.getCart();
      const products = await storage.getProducts();
      
      const itemsWithProducts = await Promise.all(
        cartItems.map(async (item) => {
          const product = products.find(p => p.id === item.productId);
          return {
            ...item,
            product: product!
          };
        })
      );

      const total = itemsWithProducts.reduce((sum, item) => {
        return sum + parseFloat(item.product.price) * item.qty;
      }, 0);

      res.json({
        items: itemsWithProducts,
        total
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  // POST /api/checkout - Process checkout
  app.post("/api/checkout", async (req, res) => {
    try {
      const parsed = checkoutSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid checkout data", details: parsed.error });
      }

      const cartItems = await storage.getCart();
      const products = await storage.getProducts();

      const itemsWithProducts = cartItems.map((item) => {
        const product = products.find(p => p.id === item.productId);
        return {
          name: product!.name,
          qty: item.qty,
          price: parseFloat(product!.price)
        };
      });

      const total = itemsWithProducts.reduce((sum, item) => {
        return sum + item.price * item.qty;
      }, 0);

      const receipt = {
        total,
        timestamp: new Date().toISOString(),
        items: itemsWithProducts
      };

      // Clear cart after successful checkout
      await storage.clearCart();

      res.json(receipt);
    } catch (error) {
      res.status(500).json({ error: "Failed to process checkout" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
