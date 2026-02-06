
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/pharmago');

const OrderSchema = new mongoose.Schema({
  items: Array,
  total: Number,
  createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const Order = mongoose.model('Order', OrderSchema);
const User = mongoose.model('User', UserSchema);

app.post('/api/orders', async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json({ success: true });
});

app.get('/api/orders', async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

app.post('/api/register', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ success: true });
});

app.listen(5000, () => console.log('Backend running on port 5000'));
