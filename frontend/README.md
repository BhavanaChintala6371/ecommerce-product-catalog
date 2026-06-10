# Frontend - React E-Store

Modern React frontend for E-Store e-commerce platform.

## Features

- Product browsing with search & filters
- User authentication
- Shopping cart management
- Checkout & order placement
- Order history tracking
- Responsive design
- Real-time updates

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS
- Axios
- React Icons
- Context API

## Setup

```bash
cd frontend
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:8080/api" > .env

npm start
```

App opens at http://localhost:3000

## Project Structure

```
src/
├── components/    # Reusable components
├── pages/        # Page components
├── context/      # State management
├── config/       # API configuration
├── styles/       # Global styles
├── App.js
└── index.js
```

## Components

- **Navbar** - Navigation & user menu
- **Footer** - Footer section
- **ProductCard** - Product display
- **AuthModal** - Login/Register
- **LoadingSpinner** - Loading indicator

## Pages

- **HomePage** - Featured products
- **ProductsPage** - Product listing with filters
- **CartPage** - Shopping cart
- **CheckoutPage** - Order checkout
- **OrdersPage** - Order history

## Build

```bash
npm run build
```

Built files in `build/` directory.

## Deploy to Vercel

1. Push code to GitHub
2. Connect repo to Vercel
3. Set env: `REACT_APP_API_URL=your-backend-url`
4. Deploy!
