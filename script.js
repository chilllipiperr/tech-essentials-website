const products = [
    {
        id: 1,
        name: "Wireless Earbuds",
        image: "media/earbuds.svg",
        variants: [
            { name: "Essential", price: 1999, features: ["12-Hour Battery", "Standard Sound", "Tap Controls"] },
            { name: "Pro", price: 2999, features: ["Adaptive Noise Control", "24-Hour Battery", "Voice Assistant"] },
            { name: "Ultra", price: 3999, features: ["Hi-Res Audio", "36-Hour Battery", "Advanced NC"] }
        ]
    },
    {
        id: 2,
        name: "Power Bank",
        image: "media/powerbank.svg",
        variants: [
            { name: "Compact (10k)", price: 999, features: ["10,000mAh Capacity", "Standard Charging", "Single Port"] },
            { name: "Standard (20k)", price: 1499, features: ["20,000mAh Fast Charging", "Dual Output + USB-C", "LED Display"] },
            { name: "Max (30k)", price: 2499, features: ["30,000mAh Capacity", "65W PD Speed", "Multi-Port Support"] }
        ]
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        image: "media/speaker.svg",
        variants: [
            { name: "Mini", price: 1499, features: ["Pocket Size", "6-Hour Playtime", "Mono Sound"] },
            { name: "Classic", price: 2999, features: ["360° Sound Output", "IPX6 Water Resistance", "12-Hour Battery"] },
            { name: "Party", price: 4499, features: ["20W Bass Boost", "20-Hour Playtime", "Dual Pairing + RGB"] }
        ]
    },
    {
        id: 4,
        name: "Smart Desk Lamp",
        image: "media/lamp.svg",
        variants: [
            { name: "Lite", price: 1299, features: ["Manual Dimming", "Single Color Mode", "Compact Build"] },
            { name: "Pro", price: 2199, features: ["Adjustable Color Temp", "Eye Comfort Mode", "Wireless Charging"] },
            { name: "Elite", price: 3299, features: ["Voice & App Control", "10 Brightness Levels", "Fast Charging Base"] }
        ]
    },
    {
        id: 5,
        name: "Charging Hub",
        image: "media/hub.svg",
        variants: [
            { name: "4-in-1", price: 1299, features: ["4 Standard Ports", "Compact Travel Size", "Overheat Guard"] },
            { name: "6-in-1", price: 1999, features: ["65W GaN Power", "Smart Power Split", "Dual USB-C Support"] },
            { name: "12-in-1", price: 4999, features: ["12 Charging Ports", "100W Power Delivery", "Full Desktop Dock"] }
        ]
    }
];

let cart = [];

function initProducts() {
    const container = document.getElementById('landscapeProductScroll');
    if (!container) return;

    container.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'landscape-item product-display-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="landscape-text">
                <h3>${product.name}</h3>
                <div class="variant-select-group">
                    <label>Variant:</label>
                    <select onchange="updateCardDisplay(this, ${product.id})">
                        ${product.variants.map((v, index) => `<option value="${index}">${v.name}</option>`).join('')}
                    </select>
                </div>
                <div class="variant-info" id="variant-info-${product.id}">
                    <p class="price-text">₹${product.variants[0].price.toLocaleString('en-IN')}</p>
                    <ul class="variant-features">
                        ${product.variants[0].features.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                </div>
                <button class="btn" onclick="addToCart(${product.id}, getSelectedIndex(${product.id}))">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function getSelectedIndex(productId) {
    const card = document.querySelector(`.product-display-card:has(select[onchange*="${productId}"])`);
    if (!card) return 0;
    return parseInt(card.querySelector('select').value);
}

function updateCardDisplay(select, productId) {
    const variantIndex = parseInt(select.value);
    const product = products.find(p => p.id === productId);
    const variant = product.variants[variantIndex];
    const infoDiv = document.getElementById(`variant-info-${productId}`);

    infoDiv.innerHTML = `
        <p class="price-text">₹${variant.price.toLocaleString('en-IN')}</p>
        <ul class="variant-features">
            ${variant.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
    `;
}

function addToCart(productId, variantIndex) {
    const product = products.find(p => p.id === productId);
    const variant = product.variants[variantIndex];
    const cartItemId = `${productId}-${variantIndex}`;

    const existing = cart.find(item => item.cartItemId === cartItemId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            cartItemId,
            id: productId,
            name: `${product.name} (${variant.name})`,
            price: variant.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCartUI();
    if (!document.getElementById('cartSidebar').classList.contains('open')) toggleCart();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
}

function toggleAuth() {
    const modal = document.getElementById('authModal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    updateCartUI();
}

function updateQuantity(cartItemId, delta) {
    const item = cart.find(item => item.cartItemId === cartItemId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(cartItemId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    const countEl = document.getElementById('cartCount');

    container.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString('en-IN')}</p>
                <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                    <button onclick="updateQuantity('${item.cartItemId}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.cartItemId}', 1)">+</button>
                </div>
            </div>
            <button onclick="removeFromCart('${item.cartItemId}')" style="background:none; border:none; cursor:pointer;">✕</button>
        `;
        container.appendChild(div);
    });

    totalEl.innerText = `₹${total.toLocaleString('en-IN')}`;
    countEl.innerText = count;
}

window.onclick = function (event) {
    if (event.target == document.getElementById('authModal')) toggleAuth();
}

window.onload = initProducts;
