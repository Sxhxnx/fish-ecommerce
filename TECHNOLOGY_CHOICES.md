# Technology choices

Tide & Table is a MERN internship assessment. The required work is a responsive storefront and product CRUD backed by MongoDB.

## Tools used

| Tool | Use in this project |
| --- | --- |
| VS Code | Edit and inspect the source code. |
| Git and GitHub | Track changes and share the repository. |
| Node.js and npm | Run the apps and install packages. |
| React | Build the storefront and management interface with components and hooks. |
| Vite | Run the React development server and create the production build. |
| Plain CSS | Style responsive layouts and small interactions. |
| Express | Provide the five product REST endpoints. |
| MongoDB Community Server | Store products locally for the demo. |
| Mongoose | Define the Product model, validate fields and query MongoDB. |
| dotenv | Read the backend port and database URL from `server/.env`. |
| cors | Allow browser requests to the Express API. |
| concurrently | Start frontend and backend with one `npm run dev` command. |

The sample seafood images are stored in `client/public/images`. The optional seed script adds sample products only when the database is empty.

## Options left out

| Option | Reason |
| --- | --- |
| Next.js, PostgreSQL or another framework/database | The assessment specifies React, Express, Node.js and MongoDB. |
| MongoDB Atlas | A local MongoDB server was available for the one-day demo. Atlas can be configured later through `MONGODB_URI`. |
| Tailwind or a component library | Plain CSS covers the requested design without another dependency. |
| React Router | Two simple paths, `/` and `/manage`, are handled by the existing app without another package. |
| Sign-in, sign-up and admin login | The assessment evaluates the homepage, product CRUD and MERN integration within one working day. User accounts would add a separate data model, password handling and access control without helping demonstrate those required tasks. `/manage` is a demo page, not a protected admin area. |
| Report generation | The assessment asks to manage and display products, with no report format or reporting data specified. A report would add work outside the five required product endpoints, so the available time went to validating and demonstrating CRUD. |
| Checkout, payments and orders | The assessment asks for browsing and product CRUD. The requested cart is an in-memory interaction and does not place an order. |
| Public hosting | The assessment asks for source code and a working demonstration. The GitHub repository contains code and setup instructions, while the running demo uses local URLs. |

The [README](README.md) contains the exact setup and demonstration commands.
