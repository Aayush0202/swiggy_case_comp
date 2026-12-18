# Swiggy — Food, Instamart & Student Meals Prototype

A mobile-first Indian food delivery prototype built for a product pitch, featuring **Student Meals ("Missed a Meal?")** as the hero vertical alongside Food Delivery, Swiggy Instamart (10-minute groceries), Swiggy Dineout reservations, Swiggy Pay (mock/fake payment gateway), Live Order Tracking, and persisted cart/user state.

## Tech Stack
- **Vite + React 18 + TypeScript**
- **Tailwind CSS + Radix UI primitives + Lucide Icons**
- **React Router v6**
- **Zustand** (with `persist` middleware → `localStorage`)
- **Framer Motion** for page, modal, and stepper transitions
- **100% Mock Data, Fake Payments & Simulated API** (`src/lib/api.ts` with 320–700ms delays for realistic skeletons; zero external payment APIs)

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). On desktop screens, Swiggy renders centered inside a 390px mobile phone frame.

To verify production compilation:

```bash
npm run build
```

## 2-Minute Pitch Demo Walkthrough

1. **Onboarding & Student Verification (`/`)**
   - Watch the Swiggy splash screen and swipe through the 3 intro slides.
   - Enter any mobile number and any 4-digit OTP (default `1234`), confirm the Hostel address on the map preview, and tap **Verify & Unlock Student Badge** (or skip and verify later).
2. **Time-Aware Home (`/home`)**
   - Notice the time-aware **Missed a Meal?** banner (adapts automatically to breakfast, lunch, or dinner hours), service tiles, offers carousel, cuisine circles, and 22 filterable restaurants.
3. **Hero Feature — Student Meals (`/student-meals`)**
   - Adjust the **₹50–₹250 Budget Slider** and toggle **Veg only / High protein / Fastest delivery / Lowest price**.
   - **Instant Hot Meals**: 10 ready-to-eat DesiBowl & QuickThali packs ready in 3 mins, with the optional **Hot water + bowl + spoon (+₹10)** add-on.
   - **Smart Saver Combos**: 8 discounted boxes (30–60% off) with dynamically computed `Best before: <Month Year>` dates and the **"Quality checked • Safe to eat"** info tooltip.
   - **Budget Kitchens**: Campus kitchens with a dedicated **Student Menu** showing Student Price vs Regular Price.
4. **Cart, Coupons & Swiggy Pay Demo Checkout (`/cart`)**
   - Open the floating **View Cart** bar, apply `STUDENT50` (or `FIRSTBITE` / `SAVE20`), add a rider tip, inspect the dynamically computed GST & student discounts, and tap **Proceed to Pay**.
   - In **Swiggy Pay • Demo Checkout**, pay via fake **UPI** (GPay/PhonePe/Paytm/BHIM), test **Card**, **Swiggy Money** wallet (with `+ Add ₹500` mock top-up), or **COD**, or test the optional **"Simulate payment failure"** toggle.
5. **Live Order Tracking & Rating (`/tracking/:orderId`)**
   - Watch the animated rider progress through `Placed → Preparing → Out for delivery → Delivered` (advances every ~8s, or tap `Skip step →` during the pitch), plus your fake `TXN_SWG_...` receipt ID.
   - Submit a 5-star rating after delivery and view your updated **Meals rescued**, **Money saved**, **Swiggy Money** balance, and **Reorder** button in **Profile (`/profile`)**.
6. **Complete Ecosystem**
   - Explore **Swiggy Instamart (`/instamart`)** (42 items with 10-min delivery), **Swiggy Dineout (`/dineout`)** (table slot reservation), and **Search (`/search`)** (live split results for Restaurants & Dishes).
