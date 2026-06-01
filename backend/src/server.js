const express = require('express');
const cors = require('cors');
require('dotenv').config();
const adminRoutes = require('./routes/adminRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const path = require('path'); // thêm path
const voucherRoutes = require('./routes/voucherRoutes');
const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Thêm static folder để phục vụ ảnh
app.use('/images', express.static(path.join(__dirname, 'public/images')));

app.get('/', (req, res) => res.json({ message: 'Bookstore AI API is running' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/admin', adminRoutes);
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/vouchers', voucherRoutes);
app.use('/api/payment', paymentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));