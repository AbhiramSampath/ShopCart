# ShopCart - E-Commerce Shopping Cart Application

## Overview
A full-stack mock e-commerce shopping cart built with React, Express, and TypeScript. Features a clean, modern UI with complete cart management, checkout flow, and receipt confirmation.

## Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side navigation
- **Data Fetching**: TanStack Query v5 for server state management
- **UI Components**: Shadcn UI with Tailwind CSS
- **Forms**: React Hook Form with Zod validation

### Backend
- **Server**: Express.js with TypeScript
- **Storage**: In-memory storage (MemStorage class)
- **Validation**: Zod schemas for request/response validation
- **API**: RESTful endpoints with proper error handling

## Features

### Product Management
- Display 8 mock products in responsive grid (1-4 columns)
- Product cards with name, price, and Add to Cart button
- Real-time inventory from backend API

### Shopping Cart
- Add products to cart with quantity tracking
- Increase/decrease quantities with +/- buttons
- Remove items individually
- Automatic total calculation
- Cart badge showing item count in header
- Empty state with "Browse Products" CTA

### Checkout Process
- Order review with itemized list
- Contact form with name and email validation
- Checkout submission clears cart
- Receipt modal with order confirmation
- Timestamp for order tracking

### UI/UX
- Responsive design (mobile, tablet, desktop)
- Toast notifications for user actions
- Loading states for async operations
- Smooth transitions and interactions
- Professional, modern design aesthetic

## API Endpoints

### Products
- `GET /api/products` - Returns array of all products

### Cart Management
- `GET /api/cart` - Returns cart items with total
- `POST /api/cart` - Add item to cart (incremental)
  - Body: `{ productId: string, qty: number }`
- `PATCH /api/cart` - Update item quantity (set exact)
  - Body: `{ productId: string, qty: number }`
- `DELETE /api/cart/:id` - Remove item (id = productId)

### Checkout
- `POST /api/checkout` - Process checkout, clear cart
  - Body: `{ name: string, email: string }`
  - Returns: Receipt with items, total, timestamp

## Data Models

### Product
```typescript
{
  id: string;
  name: string;
  price: string; // decimal as string
}
```

### Cart Item
```typescript
{
  id: string;
  productId: string;
  qty: number;
}
```

### Cart Response
```typescript
{
  items: Array<CartItem & { product: Product }>;
  total: number;
}
```

### Receipt
```typescript
{
  total: number;
  timestamp: string;
  items: Array<{
    name: string;
    qty: number;
    price: number;
  }>;
}
```

## Project Structure

```
├── client/
│   └── src/
│       ├── components/       # React components
│       │   ├── Header.tsx
│       │   ├── ProductCard.tsx
│       │   ├── ProductGrid.tsx
│       │   ├── CartItemRow.tsx
│       │   ├── CartView.tsx
│       │   ├── OrderSummary.tsx
│       │   ├── CheckoutForm.tsx
│       │   └── ReceiptModal.tsx
│       ├── App.tsx           # Main application
│       └── index.css         # Global styles
├── server/
│   ├── routes.ts             # API endpoints
│   ├── storage.ts            # In-memory data store
│   └── index.ts              # Server entry point
└── shared/
    └── schema.ts             # Shared TypeScript types and Zod schemas
```

## Key Implementation Details

### Quantity Management
The app uses a smart approach to quantity updates:
- Increments use `POST /api/cart` with positive qty
- Exact quantity sets use `PATCH /api/cart`
- When qty reaches 0, frontend calls `DELETE` to remove item
- Prevents negative quantities through validation

### State Management
- TanStack Query manages all server state
- Cache invalidation on mutations ensures UI stays fresh
- Query keys structured for hierarchical invalidation
- No client-side state duplication

### Validation
- Zod schemas shared between frontend and backend
- Request validation at API layer
- Form validation with react-hook-form
- Type-safe throughout the stack

## Development

### Running the Application
```bash
npm run dev
```

Server runs on port 5000, serving both API and frontend.

### Environment
- Node.js 20
- TypeScript 5
- Vite dev server with HMR
- Express backend with tsx for TS execution

## Testing
Comprehensive end-to-end tests verify:
- Product browsing and display
- Cart operations (add, update, remove)
- Quantity management edge cases
- Checkout flow and validation
- Receipt display and cart clearing
- Responsive design across viewports

## Recent Changes (2025-01-06)
- Fixed quantity management bug with PATCH endpoint
- Added proper handling for qty decrease to 0
- Improved type safety in mutations
- Enhanced error handling in API routes
- Removed unused refetchCart reference

## Future Enhancements
- Product search and filtering
- Category navigation
- Product images from external API
- Persistent storage with PostgreSQL
- User authentication
- Order history
- Payment integration
