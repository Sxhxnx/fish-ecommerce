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

## Choices for this assessment

The one-working-day brief evaluates a responsive homepage, product CRUD and MERN integration. I focused the submission on those requirements. The items below are approaches I considered or ideas for later development.

| Alternative approach | Reason for the current choice |
| --- | --- |
| Next.js, PostgreSQL or another framework/database | The assessment specifies React, Express, Node.js and MongoDB. |
| MongoDB Atlas | A local MongoDB server was available for the one-day demo. Atlas can be configured later through `MONGODB_URI`. |
| Tailwind or a component library | Plain CSS covers the requested design without another dependency. |
| React Router | Two simple paths, `/` and `/manage`, are handled by the existing app without another package. |

## Ideas for later development

| Idea | Why it is planned for later |
| --- | --- |
| Sign-in, sign-up and admin login | I would add these for a real store with staff access. They require a user model, secure password handling and protected API routes. The assessment asks for a product management demo within one working day, so I completed and tested that flow first. `/manage` is currently a demo page, not a protected admin area. |
| Report generation | I could add stock or sales reports when reporting requirements are defined. This assessment provides product data but no orders, sales data or report format, so a useful report was outside its requested scope. |
| Checkout, payments and orders | These would follow a persistent cart and order workflow. The assessment asks for browsing and product CRUD. The current cart is an in-memory interaction and does not place an order. |
| Public hosting | A hosted demo would need a hosted database and deployment configuration. The current submission provides source code, setup instructions and a working local demo. |

The [README](README.md) contains the exact setup and demonstration commands.
