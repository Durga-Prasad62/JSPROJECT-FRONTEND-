// auth.js - Authentication functionality
console.log('auth.js loaded');

// Show/hide forms
window.showForm = function(formId) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    // Show selected form
    const formElement = document.getElementById(formId + 'Form');
    if (formElement) formElement.classList.add('active');
    
    // Clear messages
    showMessage('', '');
};

// Toggle password visibility
window.togglePassword = function(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
};

// Show message
function showMessage(message, type) {
    const messageDiv = document.getElementById('authMessage');
    if (!messageDiv) return;
    
    messageDiv.textContent = message;
    messageDiv.className = 'auth-message';
    
    if (type) {
        messageDiv.classList.add(type);
        messageDiv.style.display = 'block';
    } else {
        messageDiv.style.display = 'none';
    }
}

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Sign In
window.signIn = function(event) {
    event.preventDefault();
    
    const email = document.getElementById('signinEmail')?.value.trim();
    const password = document.getElementById('signinPassword')?.value;
    
    if (!email || !isValidEmail(email)) {
        showMessage('Please enter valid email', 'error');
        return false;
    }
    
    if (!password || password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return false;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('foodieExpressUsers')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Save session
        const userSession = {
            id: user.id,
            name: user.name,
            email: user.email,
            signedIn: true
        };
        sessionStorage.setItem('foodieExpressUser', JSON.stringify(userSession));
        
        showMessage('Success! Redirecting...', 'success');
        setTimeout(() => window.location.href = 'index.html', 1000);
    } else {
        showMessage('Invalid email or password', 'error');
    }
    
    return false;
};

// Sign Up
window.signUp = function(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName')?.value.trim();
    const email = document.getElementById('signupEmail')?.value.trim();
    const password = document.getElementById('signupPassword')?.value;
    const confirmPassword = document.getElementById('signupConfirmPassword')?.value;
    
    if (!name) {
        showMessage('Please enter your name', 'error');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showMessage('Please enter valid email', 'error');
        return false;
    }
    
    if (!password || password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return false;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return false;
    }
    
    // Check if user exists
    const users = JSON.parse(localStorage.getItem('foodieExpressUsers')) || [];
    if (users.some(u => u.email === email)) {
        showMessage('Email already registered', 'error');
        return false;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('foodieExpressUsers', JSON.stringify(users));
    
    // Auto sign in
    const userSession = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        signedIn: true
    };
    sessionStorage.setItem('foodieExpressUser', JSON.stringify(userSession));
    
    showMessage('Account created! Redirecting...', 'success');
    setTimeout(() => window.location.href = 'index.html', 1500);
    
    return false;
};

// Check user session
window.checkUserSession = function() {
    const userSession = JSON.parse(sessionStorage.getItem('foodieExpressUser'));
    if (userSession && userSession.signedIn) {
        // Update UI
        const userLink = document.querySelector('a[href="signin.html"]');
        if (userLink) {
            userLink.innerHTML = userSession.name;
            userLink.href = '#';
        }
        return true;
    }
    return false;
};

// Sign out
window.signOut = function() {
    sessionStorage.removeItem('foodieExpressUser');
    window.location.href = 'signin.html';
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkUserSession();
});