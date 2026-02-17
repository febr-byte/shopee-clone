const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

// Database produk (simulasi)
const products = [
    {
        id: 1,
        name: "Laptop Gaming ASUS ROG",
        price: 12999000,
        category: "Elektronik",
        stock: 50,
        rating: 4.8,
        image: "https://via.placeholder.com/200"
    },
    {
        id: 2,
        name: "Smartphone Samsung Galaxy A53",
        price: 4999000,
        category: "Elektronik",
        stock: 100,
        rating: 4.6,
        image: "https://via.placeholder.com/200"
    }
];

// API Routes
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }
    res.json(product);
});

app.post('/api/orders', (req, res) => {
    const { items, total, address } = req.body;
    
    // Simulasi pemesanan
    const orderId = Math.floor(Math.random() * 1000000);
    
    res.json({
        success: true,
        orderId: orderId,
        total: total,
        status: 'Menunggu Pembayaran',
        message: 'Pesanan berhasil dibuat!'
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});