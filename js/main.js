// main.js - Main application initialization
console.log('main.js loaded');

document.addEventListener('DOMContentLoaded', function() {
    console.log('FoodieExpress application started');
    
    // Check if user is logged in
    if (typeof checkUserSession === 'function') {
        checkUserSession();
    }
    
    // Initialize cart
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
    
    // Check URL parameters for pre-filled email
    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get('email');
    if (email && document.getElementById('signinEmail')) {
        document.getElementById('signinEmail').value = email;
    }
});