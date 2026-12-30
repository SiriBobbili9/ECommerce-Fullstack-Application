require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    description: 'High-quality wireless headphones',
    stock: 20,
  },
  {
    name: 'Classic Wrist Watch',
    category: 'Accessories',
    price: 3199,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
    description: 'Elegant everyday wrist watch',
    stock: 15,
  },
  {
    name: 'Running Sneakers',
    category: 'Fashion',
    price: 2799,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    description: 'Comfortable running sneakers',
    stock: 25,
  },
  {
    name: 'Mac Book',
    category: 'Electronics',
    price: 79999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
    description: 'Apple MacBook laptop',
    stock: 10,
  },
  {
    name: 'Leather Wallet',
    category: 'Accessories',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1585386959984-a415522c1f3e',
    description: 'Premium leather wallet',
    stock: 30,
  },
  {
    name: 'Smartphone',
    category: 'Electronics',
    price: 49999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
    description: 'Latest model smartphone',
    stock: 20,
  },
  {
    name: 'Gaming Console',
    category: 'Electronics',
    price: 39999,
    image: 'https://images.unsplash.com/photo-1606813909361-4f5b8f5b8f5b',
    description: 'Next-gen gaming console',
    stock: 15,
  },
  {
    name: 'Tablet',
    category: 'Electronics',
    price: 29999,
    image: 'https://images.unsplash.com/photo-1587825140708-1c1a1c1a1c1a',
    description: 'Latest model tablet',
    stock: 18,
  },
  {
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1585386959984-a415522c1f3e',
    description: 'Portable Bluetooth speaker',
    stock: 22,
  },
  {
    name: 'Fitness Tracker',
    category: 'Electronics',
    price: 9999,
    image: 'https://images.unsplash.com/photo-1585386959984-a415522c1f3e',
    description: 'Track your fitness activities',
    stock: 12,
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log('Sample products inserted successfully');
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();