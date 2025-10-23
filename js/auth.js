/**
 * QixMart Authentication Module
 * Handles user sign in, sign up, and session management
 * Uses localStorage for demo purposes (replace with secure backend in production)
 */

class AuthManager {
    constructor() {
        this.usersKey = 'qixmart_users';
        this.currentUserKey = 'qixmart_current_user';
        this.init();
    }

    init() {
        // Check login status on page load
        this.checkLoginStatus();

        // Bind event handlers
        this.bindEvents();
    }

    bindEvents() {
        // Sign In Form
        const signinForm = document.querySelector('#signinModal form');
        if (signinForm) {
            signinForm.addEventListener('submit', (e) => this.handleSignIn(e));
        }

        // Sign Up Form
        const signupForm = document.querySelector('#signupModal form');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignUp(e));
        }

        // Sign Out Handler
        document.addEventListener('click', (e) => {
            if (e.target.closest('.account-link') && e.target.textContent.includes('Sign Out')) {
                e.preventDefault();
                this.signOut();
            }
        });

        // Profile dropdown toggle - only allow if logged in
        const profileIcon = document.getElementById('profileIcon');
        if (profileIcon) {
            profileIcon.addEventListener('click', (e) => {
                e.preventDefault();
                const currentUser = this.getCurrentUser();
                if (currentUser) {
                    // Bootstrap dropdown toggle
                    const dropdown = new bootstrap.Dropdown(profileIcon);
                    dropdown.toggle();
                } else {
                    // Open sign-in modal if not logged in
                    const signinModal = new bootstrap.Modal(document.getElementById('signinModal'));
                    signinModal.show();
                }
            });
        }
    }

    handleSignIn(e) {
        e.preventDefault();

        const email = this.sanitizeInput(document.getElementById('signin-email').value.trim());
        const password = document.getElementById('signin-password').value;

        // Validation
        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'danger');
            return;
        }

        if (!password) {
            this.showNotification('Please enter your password', 'danger');
            return;
        }

        try {
            const users = this.getUsers();
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

            if (user) {
                this.setCurrentUser({
                    name: user.name,
                    email: user.email
                });

                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('signinModal'));
                modal.hide();

                this.updateUIForLoggedInUser(user.name);
                this.showNotification(`Welcome back, ${user.name}!`, 'success');

                // Reset form
                e.target.reset();
            } else {
                this.showNotification('Invalid email or password', 'danger');
            }
        } catch (error) {
            console.error('Sign in error:', error);
            this.showNotification('An error occurred during sign in', 'danger');
        }
    }

    handleSignUp(e) {
        e.preventDefault();

        const name = this.sanitizeInput(document.getElementById('signup-name').value.trim());
        const email = this.sanitizeInput(document.getElementById('signup-email').value.trim());
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm').value;

        // Validation
        if (!name || name.length < 2) {
            this.showNotification('Please enter a valid full name (at least 2 characters)', 'danger');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'danger');
            return;
        }

        if (password.length < 6) {
            this.showNotification('Password must be at least 6 characters long', 'danger');
            return;
        }

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'danger');
            return;
        }

        try {
            const users = this.getUsers();

            // Check if user already exists
            const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (existingUser) {
                this.showNotification('An account with this email already exists', 'danger');
                return;
            }

            // Create new user
            const newUser = {
                name: name,
                email: email.toLowerCase(),
                password: password, // In production, hash passwords
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            this.saveUsers(users);

            // Auto login
            this.setCurrentUser({
                name: newUser.name,
                email: newUser.email
            });

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
            modal.hide();

            this.updateUIForLoggedInUser(newUser.name);
            this.showNotification(`Account created successfully! Welcome, ${newUser.name}!`, 'success');

            // Reset form
            e.target.reset();
        } catch (error) {
            console.error('Sign up error:', error);
            this.showNotification('An error occurred during registration', 'danger');
        }
    }

    signOut() {
        try {
            localStorage.removeItem(this.currentUserKey);

            const welcomeBtn = document.getElementById('welcomeBtn');
            const authButtons = document.getElementById('authButtons');

            if (welcomeBtn) {
                welcomeBtn.innerHTML = '<i class="fas fa-user-check me-2"></i>Welcome Back!';
            }

            if (authButtons) {
                authButtons.style.display = 'flex';
            }

            this.showNotification('You have been signed out successfully', 'info');
        } catch (error) {
            console.error('Sign out error:', error);
            this.showNotification('An error occurred during sign out', 'danger');
        }
    }

    checkLoginStatus() {
        try {
            const currentUser = this.getCurrentUser();
            if (currentUser) {
                this.updateUIForLoggedInUser(currentUser.name);
            }
        } catch (error) {
            console.error('Error checking login status:', error);
        }
    }

    updateUIForLoggedInUser(name) {
        // Hide sign-in/sign-up buttons
        const headerAuthButtons = document.getElementById('headerAuthButtons');
        if (headerAuthButtons) {
            headerAuthButtons.style.display = 'none';
        }

        // Show profile dropdown
        const profileDropdownWrapper = document.getElementById('profileDropdownWrapper');
        if (profileDropdownWrapper) {
            profileDropdownWrapper.style.display = 'block';
        }
    }

    getUsers() {
        return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    }

    saveUsers(users) {
        localStorage.setItem(this.usersKey, JSON.stringify(users));
    }

    getCurrentUser() {
        return JSON.parse(localStorage.getItem(this.currentUserKey) || 'null');
    }

    setCurrentUser(user) {
        localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    sanitizeInput(input) {
        // Basic sanitization - remove potentially harmful characters
        return input.replace(/[<>]/g, '');
    }

    showNotification(message, type = 'info') {
        try {
            const notification = document.createElement('div');
            notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
            notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; max-width: 400px;';
            notification.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            `;

            document.body.appendChild(notification);

            // Auto remove after 5 seconds
            setTimeout(() => {
                if (notification && notification.parentNode) {
                    notification.remove();
                }
            }, 5000);
        } catch (error) {
            console.error('Error showing notification:', error);
        }
    }
}

// Initialize authentication when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new AuthManager();
});
