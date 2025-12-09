const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', auth, upload.array('images',6), async (req,res)=>{
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ msg:'Forbidden' });
    const files = (req.files || []).map(f => `/uploads/${f.filename}`);
    const body = { ...req.body, images: files };
    const product = await Product.create(body);
    res.json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/', async (req,res)=>{
  try {
    const products = await Product.find().populate('category');
    res.json(products);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', auth, upload.array('images',6), async (req,res)=>{
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ msg:'Forbidden' });
    const files = (req.files || []).map(f => `/uploads/${f.filename}`);
    const body = { ...req.body };
    if (files.length) body.images = files;
    const product = await Product.findByIdAndUpdate(req.params.id, body, { new: true });
    res.json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', auth, async (req,res)=>{
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ msg:'Forbidden' });
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok:true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
