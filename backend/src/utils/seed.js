import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Classic White T-Shirt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    category: 'tops',
    gender: 'unisex',
    description: 'A comfortable and stylish white t-shirt perfect for everyday wear',
    stock: 100,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Gray']
  },
  {
    name: 'Denim Jeans',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1542272454315-7f6b86bb5322?w=400&h=500&fit=crop',
    category: 'bottoms',
    gender: 'men',
    description: 'Premium denim jeans with a modern fit',
    stock: 75,
    sizes: ['M', 'L', 'XL'],
    colors: ['Blue', 'Black']
  },
  {
    name: 'Summer Floral Dress',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
    category: 'dresses',
    gender: 'women',
    description: 'Beautiful floral dress perfect for summer occasions',
    stock: 50,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Floral Blue', 'Floral Pink']
  },
  {
    name: 'Leather Jacket',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    category: 'outerwear',
    gender: 'unisex',
    description: 'Classic leather jacket that never goes out of style',
    stock: 30,
    sizes: ['M', 'L', 'XL'],
    colors: ['Black', 'Brown']
  },
  {
    name: 'Cotton Polo Shirt',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=500&fit=crop',
    category: 'tops',
    gender: 'men',
    description: 'Premium cotton polo shirt for a smart casual look',
    stock: 80,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'White', 'Red']
  },
  {
    name: 'Yoga Leggings',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop',
    category: 'activewear',
    gender: 'women',
    description: 'High-performance yoga leggings with moisture-wicking fabric',
    stock: 120,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'Purple', 'Teal']
  },
  {
    name: 'Wool Blazer',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop',
    category: 'outerwear',
    gender: 'men',
    description: 'Professional wool blazer for business occasions',
    stock: 40,
    sizes: ['M', 'L', 'XL'],
    colors: ['Charcoal', 'Navy']
  },
  {
    name: 'Silk Scarf',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1601924287021-0f5e2bb7aafd?w=400&h=500&fit=crop',
    category: 'accessories',
    gender: 'women',
    description: 'Elegant silk scarf with beautiful patterns',
    stock: 60,
    sizes: [],
    colors: ['Red', 'Blue', 'Gold']
  },
  {
    name: 'Chino Shorts',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop',
    category: 'bottoms',
    gender: 'men',
    description: 'Comfortable chino shorts for casual summer days',
    stock: 90,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Khaki', 'Navy', 'Olive']
  },
  {
    name: 'Cardigan Sweater',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop',
    category: 'outerwear',
    gender: 'women',
    description: 'Cozy cardigan sweater for layering',
    stock: 70,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Cream', 'Gray', 'Burgundy']
  },
  {
    name: 'Sports Watch',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop',
    category: 'accessories',
    gender: 'unisex',
    description: 'Stylish sports watch with multiple features',
    stock: 45,
    sizes: [],
    colors: ['Black', 'Silver']
  },
  {
    name: 'Running Shoes',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
    category: 'shoes',
    gender: 'unisex',
    description: 'High-performance running shoes for athletes',
    stock: 85,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Red']
  }
];

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@humbell.com',
    password: 'admin123',
    isAdmin: true
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    isAdmin: false
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    isAdmin: false
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    await Product.deleteMany();
    await User.deleteMany();

    console.log('👥 Creating users...');
    const createdUsers = await User.create(sampleUsers);
    console.log(`✅ ${createdUsers.length} users created`);

    console.log('📦 Creating products...');
    const createdProducts = await Product.create(sampleProducts);
    console.log(`✅ ${createdProducts.length} products created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Sample Credentials:');
    console.log('   Admin: admin@humbell.com / admin123');
    console.log('   User:  john@example.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

