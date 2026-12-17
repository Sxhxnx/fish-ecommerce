# Tide & Table — Fish E-Commerce Assessment

MERN assessment with a responsive homepage and product CRUD.

## Requirements

Node.js, npm, Git, and a MongoDB database (Atlas or local).

## Setup

1. Run `npm install` at the project root.
2. Run `npm run install:all`.
3. Copy `server/.env.example` to `server/.env` and replace `MONGODB_URI` with your database connection string. Set `PORT` if needed.
4. Run `npm run dev`.
5. Open the Vite URL printed in the terminal, usually `http://localhost:5173`.

The homepage and management view both read products from MongoDB through the Express API. Add a product in the management section to populate the homepage.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/products` | Add product |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Retrieve product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

Product fields are `name`, `description`, `category`, `price`, `imageUrl`, and `stock`. All are required. Price and stock cannot be negative. Stock must be a whole number.

## Demonstration

Start the app, add a product, confirm it appears in the list and homepage, edit it, then delete it after the confirmation prompt.
