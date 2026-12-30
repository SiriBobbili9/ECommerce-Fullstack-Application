// const express = require('express');
// const products = require('../data/products');

// const router = express.Router();

// router.get('/', (req, res) => {
//   const { search, category } = req.query;
//   let result = [...products];

//   if (search) {
//     result = result.filter((product) =>
//       product.name.toLowerCase().includes(search.toLowerCase())
//     );
//   }

//   if (category && category !== 'All') {
//     result = result.filter((product) => product.category === category);
//   }

//   res.status(200).json(result);
// });

// router.get('/:id', (req, res) => {
//   const product = products.find((item) => item._id === req.params.id);

//   if (!product) {
//     return res.status(404).json({ message: 'Product not found' });
//   }

//   return res.status(200).json(product);
// });

// module.exports = router;
const express = require('express');

const {
  getProducts,
  getProductById,
} = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);

router.get('/:id', getProductById);

module.exports = router;
