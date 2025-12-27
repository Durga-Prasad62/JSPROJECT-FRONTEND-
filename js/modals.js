// modals.js - Modal and notification functionality
console.log('modals.js loaded');

// Make functions globally available
window.addToCart = function(productId) {
    console.log('addToCart called:', productId);
    
    if (typeof addProductToCart === 'function') {
        const success = addProductToCart(productId);
        if (success) {
            showModal();
        }
        return success;
    } else {
        console.error('addProductToCart not found!');
        alert('Cart system error. Please refresh.');
        return false;
    }
};

window.showModal = function() {
    console.log('Showing modal');
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
        // Auto-close after 2 seconds
        setTimeout(() => {
            closeModal();
        }, 2000);
    } else {
        alert('Added to cart!');
    }
};

window.closeModal = function() {
    console.log('Closing modal');
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
    }
};

window.proceedToCheckout = function() {
    if (window.cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'checkout.html';
};

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === this) {
                closeModal();
            }
        });
    }
    
    // Initialize cart count
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
});