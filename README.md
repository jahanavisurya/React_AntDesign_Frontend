# Assignment 2 - Ant Design React App

This is a sample React app built for Assignment 2 (intermediate).  
It uses **Ant Design** for UI components and **Fake Store API** as the data source.

## Features
- Responsive grid of product cards (Ant Design `Card`, `Row`, `Col`)
- Search bar, reload button, add product modal (local only)
- Modal for product details
- Uses axios to fetch data from `https://fakestoreapi.com/products`

## How to run
1. Extract the zip.
2. In project folder run:
```bash
npm install
npm start
```
3. App opens at `http://localhost:3000` in Chrome.

If you have a different API, change the URL in `src/App.js` (function `fetchProducts`).

## Notes
- "Add product" updates local state only (no backend save). Replace with API calls if you have a writable backend.
- Match UI to demo and improve styling as you like.
