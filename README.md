# ShopSphere – Full-Stack E-Commerce Learning Project

A beginner-friendly project for learning how a React frontend communicates with a Node.js/Express backend and how the backend stores and reads product data from MongoDB.

> **Current starter status:** the React UI and Express API are included. The API currently reads sample products from an in-memory JavaScript array. MongoDB is **not connected yet**. Follow the MongoDB phase below when you are ready to replace the temporary data source.

## 1. Technology stack

| Technology | What it does in this project |
|---|---|
| React 18 + Create React App | Builds the user interface. This project uses React Scripts, **not Vite**. |
| Tailwind CSS 3 | Styles the pages with utility classes. |
| React Router | Switches between the product page (`/`) and cart page (`/cart`). |
| Axios | Sends HTTP requests from React to the backend. |
| TanStack Query v5 | Fetches, caches and manages API/server data such as products. |
| Zustand | Stores client-side cart state. |
| Node.js | Runs JavaScript outside the browser. |
| Express | Creates backend HTTP routes and handles requests/responses. |
| MongoDB | Stores product documents persistently (added in the MongoDB phase). |
| Mongoose | Defines MongoDB schemas/models and queries the database (added in the MongoDB phase). |

## 2. Prerequisites

Install:
- Node.js 18 or newer (npm is included with Node.js)
- VS Code or another editor
- A browser
- Optional: Bruno or Postman for API testing
- For the database phase: a MongoDB Atlas account (the Free M0 tier is enough for learning) or a local MongoDB installation

Verify Node and npm:

```bash
node --version
npm --version
```

## 3. Project structure

```text
ecommerce-app/
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Header.js
│       │   └── ProductCard.js
│       ├── hooks/
│       │   └── useProducts.js
│       ├── lib/
│       │   └── queryClient.js
│       ├── pages/
│       │   ├── ProductsPage.js
│       │   └── CartPage.js
│       ├── services/
│       │   ├── api.js
│       │   └── productApi.js
│       ├── store/
│       │   └── cartStore.js
│       ├── App.js
│       ├── index.js
│       └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── backend/
    ├── src/
    │   ├── data/
    │   │   └── products.js       # temporary in-memory data
    │   ├── routes/
    │   │   └── productRoutes.js  # product API endpoints
    │   └── server.js             # Express app and server startup
    ├── .env.example
    └── package.json
```

### How a product request travels through the application

```text
ProductsPage.js
   │ calls useProducts()
   ▼
useProducts.js (TanStack Query)
   │ calls getProducts()
   ▼
productApi.js
   │ uses Axios instance
   ▼
services/api.js ───── HTTP GET /api/products ─────► Express server
                                                     │
                                                     ▼
                                              productRoutes.js
                                                     │
                                      currently reads data/products.js
                                      later reads MongoDB via Mongoose
                                                     │
                                                     ▼
                                      JSON response back to React
```

The browser should call the backend API. It should **not** connect directly to MongoDB. Keep the MongoDB URI and database credentials on the backend only.

## 4. Install and run the application

Open two terminal windows in the project folder.

### Terminal 1 – start the backend

```bash
cd backend
npm install
npm run dev
```

Expected URL: `http://localhost:5000`

Test these endpoints in a browser or Bruno:

- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/products`
- `GET http://localhost:5000/api/products/p1001`

The health endpoint should return a success message. The products endpoint should return the sample products.

### Terminal 2 – start the frontend

```bash
cd frontend
npm install
npm start
```

The React app opens at `http://localhost:3000`.

If the browser does not open automatically, enter that URL manually. Keep both terminal processes running while using the application.

## 5. Understand the frontend

### 5.1 `index.js` – application providers

`index.js` is the React entry point. It renders the app and wraps it with:

- `QueryClientProvider`: makes the TanStack Query client available to components.
- `BrowserRouter`: enables client-side routing.

`lib/queryClient.js` creates the shared QueryClient and its default query behaviour. A provider makes shared functionality available without passing it through every component as props.

### 5.2 `App.js` – routes and page layout

`App.js` renders the shared header and footer, then defines routes:

- `/` → `ProductsPage`
- `/cart` → `CartPage`

React Router changes the visible page without requiring a full browser page reload.

### 5.3 Components and pages

- `ProductsPage.js`: product listing, search, category filter, loading and error states.
- `ProductCard.js`: displays an individual product and provides the add-to-cart interaction.
- `Header.js`: shared navigation and cart information.
- `CartPage.js`: displays cart items and calculates the cart total.

A **page** usually represents a route. A **component** is a reusable piece of UI that a page can render.

### 5.4 API service files – `services/api.js` and `services/productApi.js`

`api.js` creates one Axios instance with a common backend base URL:

```js
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});
```

`productApi.js` contains the product-specific HTTP call:

```js
export async function getProducts() {
  const response = await api.get('/products');
  return response.data;
}
```

Keeping HTTP calls in service files separates API communication from UI rendering. The `REACT_APP_` prefix is required by Create React App for custom environment variables exposed to the frontend.

Optional frontend environment configuration: create `frontend/.env` with:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Restart `npm start` after changing a frontend environment file. Never put database credentials or other secrets in a React environment variable; frontend variables are visible to users in the browser bundle.

### 5.5 `hooks/useProducts.js` – TanStack Query

```js
export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });
}
```

- `queryKey`: uniquely identifies this server-data query in the cache.
- `queryFn`: function that performs the request and returns the data.
- `data`: successful response data.
- `isLoading`: initial loading state when no data is available yet.
- `isFetching`: a request is currently running, including background refetches.
- `isError` and `error`: indicate and describe a failed request.
- `refetch`: manually runs the query again.

TanStack Query is used for **server state** (data owned by the backend). It handles caching and request lifecycle state. It does not replace the backend or database.

### 5.6 `store/cartStore.js` – Zustand

The cart is currently stored in Zustand in the browser. It contains actions such as `addItem` and `removeItem` and the current `items` array.

This is **client state** because the current cart is owned by the frontend rather than loaded from the backend. In this starter, cart state is in memory and is not persisted to MongoDB; refreshing the page may clear it. Cart persistence and user-specific carts can be added in a later phase.

## 6. Understand the backend

### 6.1 What are Node.js and Express?

Node.js is the JavaScript runtime that executes backend JavaScript. Express is a framework running on Node.js that makes it easier to define HTTP endpoints, read request data and send responses.

### 6.2 `server.js` – create the Express server

The current server:

1. Loads environment variables using `dotenv`.
2. Creates the Express application.
3. Enables CORS so the frontend at port 3000 can call the backend at port 5000.
4. Enables `express.json()` to parse incoming JSON request bodies.
5. Registers the health route and product routes.
6. Starts listening on the configured port.

### 6.3 `routes/productRoutes.js` – API endpoints

The current product router provides:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Get all products; supports `search` and `category` query parameters. |
| GET | `/api/products/:id` | Get one product by its ID. |

Examples:

```text
GET /api/products?search=watch
GET /api/products?category=Accessories
GET /api/products/p1001
```

An API route receives a request, performs the required work and sends an HTTP response, commonly JSON. A `200` status means success; `404` means the requested resource was not found.

### 6.4 `data/products.js` – temporary data

This file exports a JavaScript array. The route currently filters and reads this array. This is useful while learning routes, but it is not persistent storage: changes are lost when the server restarts. In the next phase, Mongoose will read product documents from MongoDB instead.

## 7. Connect MongoDB Atlas using Mongoose

This phase replaces the temporary in-memory product array with a real database. Follow the steps in order.

### Step 1 – create a MongoDB Atlas free cluster

1. Open [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and create/sign in to your account.
2. Create a project, then create a cluster and choose the **Free (M0)** option. Check the selected tier before creating it; do not choose a paid Flex or Dedicated tier for this learning setup.
3. In **Database Access**, create a database user with a username and password. This is separate from your Atlas website login.
4. In **Network Access**, add your current public IP address. For a temporary learning-only setup, Atlas also offers an allow-from-anywhere rule (`0.0.0.0/0`), but it is less secure; remove it when no longer needed.
5. Open the cluster's **Connect** flow, choose **Drivers**, select Node.js, and copy the connection string.
6. Replace the username, password and database name placeholders in the string. Use a URL-encoded password if it contains reserved URL characters.

Do not paste your real connection string, password or `.env` contents into chat, screenshots, GitHub or source code.

### Step 2 – install Mongoose in the backend

From the `backend` directory:

```bash
npm install mongoose
```

Mongoose is an Object Data Modeling (ODM) library. It lets the backend define the shape of documents with schemas and interact with MongoDB using models.

### Step 3 – add the connection string to `.env`

Create `backend/.env` (not `.env.example`) and add:

```env
PORT=5000
CLIENT_URL=http://localhost:3000
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@<your-cluster-host>/shopsphere?retryWrites=true&w=majority
```

Use the actual Atlas connection string and credentials from your own cluster. The `shopsphere` part is the database name; MongoDB creates the database when data is first written.

The backend `.gitignore` should include `.env`. Never commit this file. Keep `.env.example` as a safe template with placeholder values only.

### Step 4 – create the database connection module

Create `backend/src/config/db.js`:

```js
const mongoose = require('mongoose');

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Add it to backend/.env');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

module.exports = connectDB;
```

This function connects the backend to the MongoDB database. `await` ensures the connection is established before the server starts accepting requests.

### Step 5 – create a Product model

Create `backend/src/models/Product.js`:

```js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
```

A **schema** defines the fields and validation rules for a document. A **model** is the interface used by application code to create, find, update and delete documents in a MongoDB collection. Mongoose maps this model to a collection (normally `products`). `timestamps: true` adds `createdAt` and `updatedAt` fields.

### Step 6 – replace the product routes so they query MongoDB

Replace the contents of `backend/src/routes/productRoutes.js` with:

```js
const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

// GET /api/products?search=watch&category=Accessories
router.get('/', async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json(product);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
```

Notice the change: the route no longer imports `../data/products`. `Product.find()` and `Product.findById()` query MongoDB through the Mongoose model. MongoDB-generated IDs are ObjectIds, so the old sample IDs such as `p1001` will no longer work after switching to the database.

### Step 7 – connect to MongoDB before starting Express

Replace `backend/src/server.js` with:

```js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'E-Commerce API is running',
  });
});

app.use('/api/products', productRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`E-Commerce API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
```

The startup order is important: load environment variables → connect to MongoDB → start listening for API requests. If the database connection fails, this example exits rather than starting an API that cannot read its data.

### Step 8 – add sample products to MongoDB

Create `backend/src/seed.js`:

```js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    description: 'Wireless headphones for everyday listening.',
    stock: 20,
  },
  {
    name: 'Classic Wrist Watch',
    category: 'Accessories',
    price: 3199,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    description: 'A classic everyday wrist watch.',
    stock: 15,
  },
  {
    name: 'Everyday Backpack',
    category: 'Accessories',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    description: 'A practical backpack for daily use.',
    stock: 12,
  },
  {
    name: 'Running Sneakers',
    category: 'Fashion',
    price: 2799,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    description: 'Comfortable sneakers for running and walking.',
    stock: 18,
  },
  {
    name: 'Minimal Desk Lamp',
    category: 'Home',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    description: 'A minimal lamp for your desk.',
    stock: 10,
  },
  {
    name: 'Ceramic Coffee Mug Set',
    category: 'Home',
    price: 899,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
    description: 'A set of ceramic coffee mugs.',
    stock: 25,
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted successfully.');
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
```

Run this once from the `backend` directory:

```bash
node src/seed.js
```

This script **adds** the sample products; it does not delete existing records. If you run it multiple times, duplicate sample products may be inserted. For a clean learning database, inspect/delete old sample records in Atlas before seeding again. Do not run destructive database commands on data you need.

### Step 9 – verify the database connection

Start the backend:

```bash
npm run dev
```

Look for a MongoDB connected message in the terminal. Then test:

- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/products`

Open Atlas → your cluster → **Browse Collections** to confirm that the `shopsphere` database and `products` collection contain the sample documents. Refresh the React page; the frontend continues to call the same `/api/products` endpoint, but the backend now retrieves the products from MongoDB.

## 8. What happens after MongoDB is connected?

1. User opens the React product page.
2. `useProducts()` asks TanStack Query for `['products']`.
3. The query function calls `getProducts()`.
4. Axios sends `GET /api/products` to Express.
5. Express matches the product route.
6. The route calls `Product.find()`.
7. Mongoose queries MongoDB and returns product documents.
8. Express sends the documents as JSON.
9. TanStack Query stores the response in its cache and React renders the product cards.

The frontend service URL does not need to change when you replace the in-memory array with MongoDB. The database connection is internal to the backend.

## 9. Common issues and fixes

| Problem | What to check |
|---|---|
| `npm` or `node` not found | Install Node.js and open a new terminal. |
| Frontend cannot reach API | Confirm backend is running on port 5000 and `REACT_APP_API_URL` is correct. Restart CRA after changing `.env`. |
| CORS error | Confirm `CLIENT_URL=http://localhost:3000` and that the backend was restarted. |
| Atlas connection timeout | Check Network Access IP allowlist, internet access and the cluster status. |
| Authentication failed | Check the Atlas **database user** username/password, not your Atlas website login. URL-encode reserved characters in the password. |
| `MONGODB_URI is missing` | Confirm `backend/.env` exists and contains the variable with the exact name. |
| Product list is empty | Run the seed script and inspect the `shopsphere.products` collection in Atlas. |
| Old IDs return 400/404 | Database records use MongoDB ObjectIds, not the starter IDs such as `p1001`. Copy an actual `_id` from the API response. |
| Port 5000 is already in use | Stop the other process or change `PORT` in `backend/.env`. |

## 10. Suggested learning and implementation order

Work through one phase at a time and test it before moving forward:

1. **Frontend basics:** JSX, components, props, state, event handling and rendering lists.
2. **Styling and navigation:** Tailwind CSS and React Router.
3. **API integration:** HTTP, REST, Axios, request/response, status codes and CORS.
4. **TanStack Query:** `useQuery`, query keys, loading/error states, caching, stale time, refetching and invalidation.
5. **Client state:** Zustand store, adding/removing cart items and derived totals.
6. **Backend fundamentals:** Node.js, Express, middleware, routes, controllers, validation and error handling.
7. **MongoDB fundamentals:** databases, collections, documents, BSON, ObjectIds and CRUD operations.
8. **Mongoose:** connection, schemas, models, validation and queries.
9. **Full-stack CRUD:** add create/update/delete product APIs and connect them to React using TanStack Query mutations. Invalidate `['products']` after successful product changes.
10. **Later features:** authentication, user-specific carts, order persistence and checkout. Payment processing should only be added with a proper payment provider; never store card details yourself.

## 11. Security and project notes

- Never expose `MONGODB_URI` in frontend code or commit `.env` files.
- Use a restricted database user and allowlist only the IP addresses you need.
- Validate and sanitize data received from users before saving it.
- Do not trust prices or totals sent by the browser for real purchases; calculate/verify them on the backend.
- The current starter is for learning, not production. It does not include authentication, authorization, persistent carts, order management or payment processing.
