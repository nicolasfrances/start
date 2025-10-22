// Authentication handler for login page

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const alertBox = document.getElementById('alertBox');

    // Check if user is already logged in
    checkAuthStatus();

    // Handle form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        // Basic validation
        if (!username || !password) {
            showAlert('Please enter both username and password', 'error');
            return;
        }

        // Disable button and show loading state
        loginBtn.disabled = true;
        loginBtn.textContent = 'Logging in...';

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.ok) {
                showAlert('Login successful! Redirecting...', 'success');

                // Redirect to dashboard after a short delay
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1000);
            } else {
                showAlert(data.error || 'Login failed. Please try again.', 'error');
                loginBtn.disabled = false;
                loginBtn.textContent = 'Login';
            }
        } catch (error) {
            console.error('Login error:', error);
            showAlert('An error occurred. Please try again later.', 'error');
            loginBtn.disabled = false;
            loginBtn.textContent = 'Login';
        }
    });

    // Check if user is already authenticated
    async function checkAuthStatus() {
        try {
            const response = await fetch('/api/auth/status');
            const data = await response.json();

            if (data.authenticated) {
                // User is already logged in, redirect to dashboard
                window.location.href = '/dashboard';
            }
        } catch (error) {
            console.error('Auth status check failed:', error);
        }
    }

    // Show alert message
    function showAlert(message, type) {
        alertBox.textContent = message;
        alertBox.className = `alert alert-${type} show`;

        // Auto-hide error messages after 5 seconds
        if (type === 'error') {
            setTimeout(() => {
                alertBox.classList.remove('show');
            }, 5000);
        }
    }

    // Clear alert when user starts typing
    document.getElementById('username').addEventListener('input', () => {
        alertBox.classList.remove('show');
    });

    document.getElementById('password').addEventListener('input', () => {
        alertBox.classList.remove('show');
    });
});
