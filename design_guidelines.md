# Design Guidelines: Mock E-Commerce Shopping Cart

## Design Approach
**Reference-Based E-Commerce Design** drawing inspiration from modern minimalist shopping experiences like Shopify, Apple Store, and contemporary DTC brands. The design prioritizes clean product presentation, effortless cart management, and streamlined checkout.

## Core Design Principles
1. **Product-First**: Let product images and information shine without visual clutter
2. **Clarity Over Decoration**: Clean interfaces that guide users through browse → cart → checkout
3. **Trust & Simplicity**: Professional, polished aesthetic that builds purchase confidence

---

## Typography System

**Font Families:**
- Primary: Inter (headings, UI elements)
- Secondary: System UI fallback for body text

**Hierarchy:**
- Product Names: text-lg font-semibold
- Prices: text-xl font-bold
- Section Headers: text-2xl md:text-3xl font-bold
- Body/Descriptions: text-sm md:text-base
- Cart Totals: text-2xl font-bold
- Form Labels: text-sm font-medium
- Buttons: text-sm md:text-base font-semibold

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6
- Section spacing: py-8, py-12, py-16
- Grid gaps: gap-4, gap-6, gap-8

**Container Strategy:**
- Main container: max-w-7xl mx-auto px-4 md:px-8
- Product grid: max-w-6xl
- Cart/Checkout: max-w-4xl

---

## Component Library

### Navigation Header
- Sticky top navigation with logo left, cart icon/count right
- Height: h-16 md:h-20
- Cart badge with item count overlay on cart icon
- Minimal design with border-bottom separator

### Product Grid
- Responsive grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Gap: gap-6 md:gap-8
- Product Cards:
  - Image container: aspect-square with object-cover
  - Rounded corners: rounded-lg
  - Border treatment: border with subtle shadow on hover
  - Padding: p-4
  - Layout: Image top, name, price, "Add to Cart" button stack vertically
  - Button: Full-width at card bottom

### Cart View
- Two-column layout on desktop: Cart items (2/3 width) + Order summary sidebar (1/3 width)
- Single column on mobile
- Cart Item Cards:
  - Horizontal layout: Small product image left (w-20 h-20 md:w-24 md:h-24)
  - Product details middle (name, price)
  - Quantity controls + remove button right
  - Quantity: Number input with +/- buttons or stepper
  - Border-bottom separator between items

### Order Summary
- Sticky sidebar on desktop
- Rounded container with border
- Padding: p-6
- Contents: Subtotal, potential shipping placeholder, Total (bold, larger text)
- "Proceed to Checkout" button at bottom

### Checkout Form
- Single column layout, max-w-2xl centered
- Form fields stack vertically with gap-4
- Input styling: border rounded-lg px-4 py-3
- Two-column for name fields on desktop (grid-cols-2)
- Section headers for "Contact Information" and "Order Review"
- Mini cart summary above form
- Submit button: Full-width, prominent

### Receipt Modal
- Centered overlay with backdrop blur/darken
- Modal: max-w-md, rounded-xl, shadow-2xl
- Padding: p-8
- Success icon at top (checkmark circle)
- Order details: Order number, timestamp, total
- Itemized list of purchased products
- "Continue Shopping" button at bottom

### Buttons
- Primary (Add to Cart, Checkout): Solid fill, rounded-lg, px-6 py-3
- Secondary (Remove, Cancel): Outline or ghost style
- Icon buttons (Cart, Remove): p-2 rounded-full for circular hit area
- All buttons: Built-in hover/active states (no custom states needed)

### Empty States
- Cart empty state: Centered icon + message + "Browse Products" button
- Generous vertical padding (py-16)

---

## Images

**Product Images:**
- Use square aspect ratio (1:1) product photos
- Neutral or white backgrounds preferred
- Consistent image treatment across all products
- Examples: Tech gadgets, fashion items, home goods with clean, professional photography
- Placement: Top of each product card filling aspect-square container

**No Hero Image:** This is a utility app focused on shopping functionality, not a marketing landing page. Skip hero sections entirely.

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Base (< 640px) - Single column everything
- Tablet: md (768px) - 2-column product grid, horizontal cart items
- Desktop: lg (1024px+) - 3-4 column grid, sidebar cart summary

**Mobile Optimizations:**
- Larger touch targets (min-h-12 for buttons)
- Simplified cart layout (vertical stack)
- Full-width checkout form
- Bottom-sheet style for quick add confirmations

---

## Key Interactions

- Add to Cart: Brief success feedback (toast notification or checkmark animation)
- Quantity Changes: Immediate update with smooth transition
- Remove Items: Confirm via simple animation, update total
- Modal: Click outside or X button to close
- Form Validation: Inline error messages below fields

---

## Professional Polish

- Consistent rounded corners (rounded-lg for cards, rounded-full for icon buttons)
- Subtle shadows for elevation (shadow-sm on cards, shadow-xl on modal)
- Smooth transitions for hover states (transition-colors)
- Loading states for async operations (spinning indicator)
- Price formatting: Display with currency symbol, 2 decimal places