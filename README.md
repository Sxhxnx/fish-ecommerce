# Tide & Table

A fish and seafood catalogue built for a MERN stack technical assessment. The customer homepage reads products from a MongoDB-backed Express API. The separate `/manage` page supports product management. Both pages use the same product collection. The assessment does not require authentication, so anyone with the management URL can access it.

## Features

- Responsive homepage with navigation, banner, categories, product cards and footer
- MongoDB product management with create, read, update and delete actions
- Required-field and value validation in the form and API
- Loading, empty, success and error states, image fallback and delete confirmation
- A simple in-memory cart with an add confirmation and item count. It resets when the page reloads and does not place orders or process payments.

## Technology

React, Vite, Node.js, Express, MongoDB and Mongoose. Styling uses plain CSS.

## Folder structure

```text
client/src/components/   Homepage and product management components
client/src/services/     Product API calls
client/src/App.jsx       Shared product state
client/src/styles.css    Responsive styles
server/config/           MongoDB connection
server/models/           Product schema
server/controllers/      CRUD handlers
server/routes/           API routes
server/middleware/       Error responses
server/seed.js           Optional sample products
```

## Prerequisites

Install Node.js with npm and either MongoDB Community Server or a MongoDB Atlas database. Git is needed to work with the repository.

## Installation

From the project root, run:

```powershell
npm install
npm run install:all
Copy-Item server/.env.example server/.env
```

The example `server/.env` uses local MongoDB:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/fish_store
```

Start MongoDB Community Server before starting the app. For Atlas, replace `MONGODB_URI` in `server/.env` with your Atlas connection string, for example `mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/fish_store`. Keep the real `.env` private. If your password contains special URL characters, URL-encode it.

Run both apps from the project root:

```powershell
npm run dev
```

Open `http://localhost:5173` for the storefront. Open `http://localhost:5173/manage` for product management. Vite forwards `/api` requests to the Express server on port 5000.

## Optional sample products

If the database is empty, add eight sample products with:

```powershell
npm run seed --prefix server
```

The seed command leaves an existing product collection unchanged. Sample products use the project-owned seafood images in `client/public/images`. The default image base is `http://localhost:5173`. If you host the frontend elsewhere, set `IMAGE_BASE_URL` to its public origin before seeding an empty database. Products always come from MongoDB, including seeded products.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/products` | Create a product |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Get a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

The required fields are `name`, `description`, `category`, `price`, `imageUrl` and `stock`. Category must be Fresh Fish, Shellfish, Prawns or Crab. Price must be greater than zero. Stock must be a non-negative whole number. Image URL must use HTTP or HTTPS. Invalid input returns 400, missing products return 404, and unexpected database errors return 500.

## Demonstration

1. Start MongoDB and run `npm run dev`.
2. Open `http://localhost:5173` and inspect the responsive homepage.
3. Open `http://localhost:5173/manage` and add a product. Confirm it appears in the product list, then reload the storefront to see it there.
4. Select Edit, change the price or stock, and save. Confirm both sections update.
5. Select Delete, confirm in the dialog, and confirm the product disappears from both sections.
6. Try a missing field, zero price and negative stock to see validation feedback.
7. On the storefront, add an in-stock product to the cart and check the success message and cart count. Open Cart to review or remove it.

## Troubleshooting

- If products do not load, confirm MongoDB is running and `MONGODB_URI` in `server/.env` points to it.
- If the frontend cannot call the API, confirm the backend is running on port 5000 and the Vite development server is running.
- If port 5000 is occupied, stop the other process using it or change `PORT` and the target in `client/vite.config.js` together.
- If an Atlas connection fails, check the connection string, Atlas database user and network access settings.
