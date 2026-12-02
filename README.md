# Fast React Pizza

A single-page pizza ordering app built with React, TypeScript, Redux Toolkit, and React Router. Browse the menu, manage a cart, place an order, and look up an order by its ID.

## Features

- Browse pizzas and their ingredients, prices, and availability.
- Add pizzas to the cart, change quantities, and remove items.
- Submit an order with customer, phone, and address details.
- Mark an order as priority; priority adds 20% of the pizza total.
- Use browser geolocation to suggest an address during checkout.
- Look up an existing order and view its status and estimated delivery.

## Tech stack

- React 19 and TypeScript
- Vite
- React Router for routing, loaders, and actions
- Redux Toolkit and React Redux for cart and user state
- Tailwind CSS 4

The app uses the [Fast React Pizza API](https://react-fast-pizza-api.jonas.io/api) for menu and order data. Address lookup uses the [BigDataCloud reverse geocoding API](https://www.bigdatacloud.com/).

## Getting started

### Requirements

- Node.js and npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

### Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## App routes

| Route | Purpose |
| --- | --- |
| `/` | Home page |
| `/menu` | Pizza menu |
| `/cart` | Current cart |
| `/order/new` | Checkout and order submission |
| `/order/:orderId` | Order status and details |

## Project structure

```text
src/
├── features/
│   ├── cart/       # Cart components, Redux state, and types
│   ├── menu/       # Menu components, data loader, and types
│   ├── order/      # Checkout, order details, API actions, and types
│   └── user/       # User components and Redux state
├── services/       # Pizza API and reverse geocoding requests
├── ui/             # Shared layout and UI components
├── App.tsx         # Route configuration
├── main.tsx        # React and Redux application entry point
└── store.ts        # Redux store and inferred state/dispatch types
```

## Notes

- Address suggestions use the browser's Geolocation API. The browser may ask for location permission; you can also enter or edit the address manually.
- Menu and order actions require access to the external pizza API.
- The project is a frontend application and does not include its own backend or database.