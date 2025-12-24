const products = [
    { id: 1, name: "Paracetamol 500mg (100 tabs)", price: 150, img: "https://faizpharmacy.com/wp-content/uploads/2024/09/cetamol-500mg.jpg" },
    { id: 2, name: "Amoxicillin 500mg Capsules", price: 450, img: "https://deliverypharmacyke.com/wp-content/uploads/2023/09/prescription-1-4-1.jpg" },
    { id: 3, name: "Vitamin C 1000mg Tablets", price: 350, img: "https://www.goodlife.co.ke/wp-content/smush-webp/2022/05/CETAMOL.jpg.webp" },
    { id: 4, name: "Ibuprofen 400mg Tablets", price: 280, img: "https://faizpharmacy.com/wp-content/uploads/2024/09/cetamol-500mg.jpg" },
    { id: 5, name: "Artemether/Lumefantrine Tabs", price: 850, img: "https://altimpharmacy.com/wp-content/uploads/2025/03/AMOXICILLIN-250MG-INDIA-KENYA.jpg" }
];

let cart = [];

const productGrid = document.getElementById('productGrid');
products.forEach(p => {
    const div = document.createElement('div');
    div.classList.add('product');
    div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>KES ${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productGrid.appendChild(div);
});

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `${item.name} - KES ${item.price} <button onclick="removeFromCart(${index})" style="background:red; color:white; border:none; padding:5px 10px; margin-left:10px; border-radius:5px;">Remove</button>`;
        cartItems.appendChild(li);
    });
    cartCount.textContent = cart.length;
    cartTotal.textContent = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Checkout Flow
const checkoutBtn = document.getElementById('checkoutBtn');
const confirmModal = document.getElementById('confirmModal');
const successModal = document.getElementById('successModal');

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert('Your cart is empty!');
    document.getElementById('confirmItems').innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const p = document.createElement('p');
        p.textContent = `${item.name} - KES ${item.price}`;
        document.getElementById('confirmItems').appendChild(p);
        total += item.price;
    });
    document.getElementById('confirmTotal').textContent = total;
    confirmModal.style.display = 'flex';
});

document.querySelectorAll('.confirm-close').forEach(btn => {
    btn.onclick = () => confirmModal.style.display = 'none';
});

document.getElementById('confirmOrderBtn').addEventListener('click', () => {
    confirmModal.style.display = 'none';
    successModal.style.display = 'flex';
});

document.querySelector('.success-close').onclick = () => successModal.style.display = 'none';

// Generate & Download Invoice on Success
document.getElementById('downloadInvoice').addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('New Tuk Pharmacy Ltd - Invoice', 20, 20);
    doc.setFontSize(12);
    doc.text('Order Date: ' + new Date().toLocaleDateString('en-KE'), 20, 35);
    doc.text('Phone: 0708 070 613', 20, 45);
    doc.text('Items:', 20, 60);
    let y = 70;
    let total = 0;
    cart.forEach(item => {
        doc.text(`• ${item.name} - KES ${item.price}`, 30, y);
        total += item.price;
        y += 10;
    });
    doc.setFontSize(16);
    doc.text(`Total: KES ${total}`, 20, y + 10);
    doc.setFontSize(12);
    doc.text('Thank you! Delivery in 24-48 hours.', 20, y + 30);
    doc.save('NewTukPharmacy_Order_Invoice.pdf');
    cart = [];
    updateCart();
    successModal.style.display = 'none';
});

// Slideshow, Accordion, Login (same as before)
let slideIndex = 0;
const slides = document.querySelectorAll('.slides img');
function showSlides() {
    slides.forEach(s => s.style.display = 'none');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.display = 'block';
    setTimeout(showSlides, 4000);
}
showSlides();

document.querySelector('.accordion').addEventListener('click', function() {
    const panel = this.nextElementSibling;
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
});

const loginModal = document.getElementById('loginModal');
document.getElementById('loginBtn').onclick = () => loginModal.style.display = 'flex';
document.querySelector('.close').onclick = () => loginModal.style.display = 'none';
window.onclick = (e) => { if (e.target.classList.contains('modal')) e.target.style.display = 'none'; };

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;
    if (user === 'customer' && pass === 'pharmacy123') {
        alert('Login successful!');
        loginModal.style.display = 'none';
    } else {
        document.getElementById('loginError').textContent = 'Invalid. Try customer / pharmacy123';
    }
});

document.getElementById('shopNow').onclick = () => document.getElementById('products').scrollIntoView({behavior: 'smooth'});