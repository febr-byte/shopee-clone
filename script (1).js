// Data produk contoh
const products = [
    {
        id: 1,
        name: "Laptop Gaming ASUS ROG",
        price: 12999000,
        image: "https://via.placeholder.com/200",
        rating: 4.8,
        reviews: 256,
        sold: 1200
    },
    {
        id: 2,
        name: "Smartphone Samsung Galaxy A53",
        price: 4999000,
        image: "https://via.placeholder.com/200",
        rating: 4.6,
        reviews: 512,
        sold: 3200
    },
    {
        id: 3,
        name: "Headphone Wireless Sony",
        price: 1499000,
        image: "https://via.placeholder.com/200",
        rating: 4.7,
        reviews: 189,
        sold: 890
    },
    {
        id: 4,
        name: "Smartwatch Apple Watch Series 8",
        price: 5999000,
        image: "https://via.placeholder.com/200",
        rating: 4.9,
        reviews: 345,
        sold: 2100
    },
    {
        id: 5,
        name: "Kamera Mirrorless Canon EOS R6",
        price: 28999000,
        image: "https://via.placeholder.com/200",
        rating: 4.8,
        reviews: 78,
        sold: 450
    },
    {
        id: 6,
        name: "Tablet iPad Pro 12.9 inch",
        price: 8999000,
        image: "https://via.placeholder.com/200",
        rating: 4.7,
        reviews: 267,
        sold: 1500
    },
    {
        id: 7,
        name: "Monitor Gaming 144Hz 27 inch",
        price: 3499000,
        image: "https://via.placeholder.com/200",
        rating: 4.6,
        reviews: 123,
        sold: 680
    },
    {
        id: 8,
        name: "Mechanical Keyboard RGB",
        price: 899000,
        image: "https://via.placeholder.com/200",
        rating: 4.5,
        reviews: 445,
        sold: 2900
    }
];

// Keranjang belanja
let cart = [];

// Load produk saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    loadCart();
});

// Tampilkan produk
function displayProducts(productsToDisplay) {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">Rp ${formatPrice(product.price)}</div>
                <div class="product-rating">
                    <span>⭐ ${product.rating}</span> (${product.reviews} ulasan) | Terjual ${product.sold}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    + Keranjang
                </button>
            </div>
        `;
        productList.appendChild(productCard);
    });
}

// Format harga ke rupiah
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Tambah ke keranjang
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    alert(`${name} ditambahkan ke keranjang!`);
}

// Simpan keranjang ke localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load keranjang dari localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Update jumlah item di keranjang
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartLink = document.querySelector('.cart-link');
    if (cartLink) {
        cartLink.textContent = `🛒 Keranjang (${totalItems})`;
    }
}

// Pencarian produk
document.querySelector('.search-bar button')?.addEventListener('click', function() {
    const searchTerm = document.querySelector('.search-bar input').value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered.length > 0 ? filtered : products);
});