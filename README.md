# Shopify Product Stats — Standalone React Frontend

This is a standalone React application that interfaces directly with the Laravel Backend API (`shopify-product-stats-backend`).

It demonstrates how the API endpoints for tracking product views and purchases function, without requiring a full Shopify Partner developer account and development store to test.

## Features

- **Storefront**: Displays 3 seeded products fetched from the Laravel API
- **Product Detail**: Shows the product image, price, description, and the **live stats widget** (just like the Shopify extension)
- **Event Tracking**:
  - Automatically sends a `POST /api/product/view` event on page visit.
  - Sends a `POST /api/product/purchase` event when clicking "Add to Cart".

## Setup Instructions

### 1. Requirements
Ensure the **Laravel backend API** from the `shopify-product-stats-backend` repo is running on `http://localhost:8000`.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Visit the Application
Open your browser to `http://localhost:5173` (or the URL shown in your terminal).

## Testing the Flow
1. Start the Laravel backend on `localhost:8000`
2. Run this React app
3. Click on a product to view its details (you'll see the "view" count increment)
4. Click "Add to Cart" to see the "purchase" count increment natively

## Tech Stack
- **React 18**
- **Vite**
- **React Router v6**
- **Axios** (for API requests)
- **Custom CSS** (styled to mimic Shopify Polaris guidelines)
