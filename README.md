# Food Delivery App

A mobile-first food ordering and delivery tracking UI built with React. Browse restaurants, search menus, manage a cart, place orders, and follow live delivery status — all inside a polished phone-frame layout.

## Features

- **Explore** — Browse restaurants by category with filters for rating, delivery fee, and prep time
- **Search** — Find restaurants and dishes by name, tags, or menu items
- **Cart & checkout** — Add items, apply promo codes, and complete mock checkout
- **Order tracking** — Follow order status from placed to delivered with driver chat
- **Profile** — View and edit user details

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Motion (animations)
- Lucide React (icons)

## Getting Started

**Prerequisites:** Node.js 18+

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`  | Run TypeScript checks    |

## Project Structure

```
src/
├── components/     # UI components (cart, orders, restaurant views)
├── data/           # Mock restaurant and menu data
├── App.tsx         # Main app shell and navigation
└── types.ts        # Shared TypeScript types
```
