console.log("Enhanced cart.js loaded");

// ==============================
// PRODUCT DATABASE (INR PRICES)
// ==============================
const PRODUCT_DB = {
    1: { 
        name: 'Margherita Pizza', 
        price: 999, // INR
        img: 'photo-1604068549290-dea0e4a305ca',
        description: 'Classic pizza with fresh mozzarella, tomato sauce, and basil'
    },
    2: { 
        name: 'Classic Cheeseburger', 
        price: 799, // INR
        img: 'photo-1568901346375-23c9450c58cd',
        description: 'Juicy beef patty with cheese, lettuce, and special sauce'
    },
    3: { 
        name: 'Chocolate Lava Cake', 
        price: 549, // INR
        img: 'photo-1578985545062-69928b1d9587',
        description: 'Rich chocolate ice cream with whipped cream and cherries'
    },
    4: { 
        name: 'Crispy Fried Chicken', 
        price: 949, // INR
        img: 'photo-1626645738196-c2a7c87a8f58',
        description: 'Crispy fried chicken with secret blend of spices'
    },
    5: { 
        name: 'Cappuccino', 
        price: 399, // INR
        img: 'photo-1509042239860-f550ce710b93',
        description: 'Perfectly brewed coffee with steamed milk foam'
    },
    6: { 
        name: 'Caesar Salad', 
        price: 699, // INR
        img: 'photo-1540420773420-3366772f4999',
        description: 'Fresh romaine lettuce with Caesar dressing and croutons'
    },
    7: { 
        name: 'Garlic Bread', 
        price: 549, // INR
        img: 'photo-1563379926898-05f4575a45d8',
        description: 'Freshly baked bread with garlic butter'
    },
    8: { 
        name: 'Fresh Lemonade', 
        price: 299, // INR
        img: 'photo-1523661149972-0f3ff1c8a2e8',
        description: 'Refreshing homemade lemonade with mint'
    },
    9: { 
        name: 'Creamy Alfredo Pasta', 
        price: 1199, // INR
        img: 'photo-1513104890138-7c749659a591',
        description: 'Pasta in rich alfredo sauce with mushrooms'
    }
};

// ==============================
// GLOBAL CART OBJECT (INR)
// ==============================
window.cart = {
    items: [],
    total: 0,
    itemCount: 0,
    deliveryFee: 49.00, // INR delivery fee
    taxRate: 0.18 // 18% GST in India
};

// ==============================
// CART MANAGEMENT FUNCTIONS
// ==============================

// Initialize cart from localStorage
function initCart() {
    try {
        const saved = localStorage.getItem("foodieExpressCart");
        if (saved) {
            window.cart = JSON.parse(saved);
        }
    } catch (e) {
        console.error("Cart load failed:", e);
        // Initialize with sample items for demo
        if (window.cart.items.length === 0) {
            addProductToCart(1);
            addProductToCart(2);
            addProductToCart(5);
        }
    }

    updateCartCount();

    // Load cart items ONLY on cart page
    if (window.location.pathname.includes("cart.html")) {
        loadCartItems();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("foodieExpressCart", JSON.stringify(window.cart));
    updateCartCount();
    
    // Trigger cart update event
    window.dispatchEvent(new CustomEvent('cartUpdated'));
}

// Update header cart count
function updateCartCount() {
    const countEls = document.querySelectorAll(".cart-count");
    countEls.forEach(el => {
        el.textContent = window.cart.itemCount;
        if (window.cart.itemCount > 0) {
            el.style.display = 'flex';
            el.style.transform = "scale(1.2)";
            setTimeout(() => (el.style.transform = "scale(1)"), 200);
        } else {
            el.style.display = 'none';
        }
    });
}

// Recalculate cart totals
function updateTotals() {
    let itemCount = 0;
    let total = 0;

    window.cart.items.forEach(item => {
        itemCount += item.quantity;
        total += item.price * item.quantity;
    });

    window.cart.itemCount = itemCount;
    window.cart.total = total;
}

// Format INR currency
function formatINR(amount) {
    return '₹' + amount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Add product to cart
window.addProductToCart = function(id) {
    const product = PRODUCT_DB[id];
    if (!product) return;

    let item = window.cart.items.find(i => i.id === id);

    if (item) {
        item.quantity++;
    } else {
        window.cart.items.push({
            id: id,
            name: product.name,
            price: product.price,
            img: product.img,
            description: product.description,
            quantity: 1
        });
    }

    updateTotals();
    saveCart();

    // Show success notification
    showNotification(`${product.name} added to cart!`);
    
    if (window.location.pathname.includes("cart.html")) {
        loadCartItems();
    }
};

// Remove product from cart
window.removeCartItem = function(id) {
    const itemIndex = window.cart.items.findIndex(i => i.id === id);
    if (itemIndex !== -1) {
        const itemName = window.cart.items[itemIndex].name;
        window.cart.items.splice(itemIndex, 1);
        updateTotals();
        saveCart();
        loadCartItems();
        showNotification(`${itemName} removed from cart`);
    }
};

// Update item quantity
window.updateItemQuantity = function(id, delta) {
    const item = window.cart.items.find(i => i.id === id);
    if (!item) return;

    const newQuantity = item.quantity + delta;
    
    if (newQuantity <= 0) {
        removeCartItem(id);
        return;
    }

    item.quantity = newQuantity;
    updateTotals();
    saveCart();
    
    if (window.location.pathname.includes("cart.html")) {
        loadCartItems();
    }
};

// Clear entire cart
window.clearCart = function() {
    if (window.cart.items.length > 0) {
        if (confirm("Are you sure you want to clear your cart?")) {
            window.cart.items = [];
            updateTotals();
            saveCart();
            loadCartItems();
            showNotification("Cart cleared");
        }
    }
};

// ==============================
// UI FUNCTIONS
// ==============================

// Show notification
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff8c00;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(255, 140, 0, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Load cart items in cart page
window.loadCartItems = function() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    if (window.cart.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some delicious items to get started!</p>
                <a href="products.html" class="continue-shopping">
                    <i class="fas fa-arrow-left"></i> Continue Shopping
                </a>
            </div>
        `;
        updateCartSummary();
        return;
    }

    container.innerHTML = window.cart.items.map(item => {
        return `
            <div class="cart-item" data-id="${item.id}">
                <div class="item-image">
                    <img src="https://images.unsplash.com/${item.img}?w=300&h=300&fit=crop&auto=format" alt="${item.name}">
                </div>
                <div class="item-details">
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-description">${item.description}</p>
                    <div class="item-price">${formatINR(item.price)}</div>
                    <div class="item-quantity">
                        <div class="quantity-controls">
                            <button class="quantity-btn minus-btn" onclick="updateItemQuantity(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus-btn" onclick="updateItemQuantity(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="remove-btn" onclick="removeCartItem(${item.id})">
                            <i class="fas fa-trash-alt"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    updateCartSummary();
};

// Update cart summary
window.updateCartSummary = function() {
    const subtotal = window.cart.total;
    const tax = subtotal * window.cart.taxRate;
    const delivery = window.cart.deliveryFee;
    const total = subtotal + tax + delivery;

    const subtotalEl = document.getElementById("subtotal");
    const taxEl = document.getElementById("tax");
    const deliveryFeeEl = document.getElementById("deliveryFee");
    const totalEl = document.getElementById("total");
    
    if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
    if (taxEl) taxEl.textContent = formatINR(tax);
    if (deliveryFeeEl) deliveryFeeEl.textContent = formatINR(delivery);
    if (totalEl) totalEl.textContent = formatINR(total);
};

// ==============================
// CHECKOUT FUNCTIONALITY
// ==============================
window.proceedToCheckout = function() {
    if (window.cart.items.length === 0) {
        alert("Your cart is empty. Add some items before checking out.");
        return;
    }

    const subtotal = window.cart.total;
    const tax = subtotal * window.cart.taxRate;
    const delivery = window.cart.deliveryFee;
    const total = subtotal + tax + delivery;

    const checkoutData = {
        items: window.cart.items,
        subtotal: subtotal,
        tax: tax,
        delivery: delivery,
        total: total,
        timestamp: new Date().toISOString()
    };

    // In a real app, you would send this to a server
    console.log("Checkout Data:", checkoutData);
    
    // Show checkout confirmation
    const modal = document.createElement('div');
    modal.className = 'checkout-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Order Confirmation</h3>
            <p>Your order has been placed successfully!</p>
            <p>Total: ${formatINR(total)}</p>
            <p>Estimated delivery: 30-45 minutes</p>
            <button onclick="this.closest('.checkout-modal').remove()">OK</button>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    
    modal.querySelector('.modal-content').style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 12px;
        text-align: center;
        max-width: 400px;
        width: 90%;
    `;
    
    modal.querySelector('.modal-content button').style.cssText = `
        background: #ff8c00;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 20px;
    `;
    
    document.body.appendChild(modal);
    
    // Clear cart after successful checkout
    window.cart.items = [];
    updateTotals();
    saveCart();
    setTimeout(loadCartItems, 100);
};

// ==============================
// EVENT LISTENERS
// ==============================

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function() {
    initCart();
    
    // Add checkout button listener if on cart page
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", window.proceedToCheckout);
    }
    
    // Listen for cart updates
    window.addEventListener('cartUpdated', function() {
        updateCartCount();
        if (window.location.pathname.includes("cart.html")) {
            updateCartSummary();
        }
    });
});

// ==============================
// EXPORT FUNCTIONS FOR HTML
// ==============================
// Functions are already attached to window object for global access