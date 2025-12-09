require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');

const seed = async () => {
  await connectDB();
  // clear
  await User.deleteMany({});
  await Product.deleteMany({});
  await Category.deleteMany({});
  // create admin
  const admin = await User.create({ name: 'Admin', email: 'admin@example.com', password: await require('bcryptjs').hash('admin123',10), role: 'admin' });
  console.log('Created admin -> email: admin@example.com password: admin123');
  const catTea = await Category.create({ name: 'Ayesha Special Tea', slug: 'tea' });
  const catGarments = await Category.create({ name: 'Garments', slug: 'garments' });
  const catChem = await Category.create({ name: 'Chemicals', slug: 'chemicals' });
  const catMed = await Category.create({ name: 'Medicines', slug: 'medicines' });
  await Product.create([
    { title: 'Ayesha Special Tea — Classic', description: 'Premium blend', price: 250, stock: 100, category: catTea._id, brand: 'Ayesha' },
    { title: 'Baby Onesie (0-12)', description: 'Soft cotton', price: 800, stock: 50, category: catGarments._id, brand: 'Ayesha Kids' },
    { title: 'Ayesha Shampoo 500ml', description: 'Cleansing shampoo', price: 350, stock: 120, category: catChem._id, brand: 'Ayesha' },
    { title: 'Paracetamol 500mg (strip)', description: 'Pain relief', price: 60, stock: 200, category: catMed._id, brand: 'Generic' }
  ]);
  console.log('Seeded categories and products');
  process.exit(0);
};

seed().catch(err=>{ console.error(err); process.exit(1); });
