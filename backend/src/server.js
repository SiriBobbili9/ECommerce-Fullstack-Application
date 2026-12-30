// require('dotenv').config();

// const express = require('express');
// const cors = require('cors');
// const productRoutes = require('./routes/productRoutes');

// const app = express();

// app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
// app.use(express.json());

// app.get('/api/health', (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: 'E-Commerce API is running',
//   });
// });

// app.use('/api/products', productRoutes);

// app.use((req, res) => {
//   res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`E-Commerce API running at http://localhost:${PORT}`);
// });
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'E-Commerce API is running',
  });
});

app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();