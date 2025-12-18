/**
 * Lever Pioneer - Authentication System
 * Handles admin login and session management
 */

// Admin credentials (in production, this would be server-side)
const ADMIN_CREDENTIALS = {
    email: 'admin@leverpioneer.com',
    password: 'admin123'
};

// Session config
const SESSION_KEY = 'lever_pioneer_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

document.addEventListener('DOMContentLoaded', () => {
    initLoginForm();
    initPasswordToggle();
    checkExistingSession();
});

/**
 * Initialize login form handling
 */
function initLoginForm() {
    const form = document.getElementById('loginForm');
    const errorDiv = document.getElementById('loginError');
    const errorText = document.getElementById('errorText');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember')?.checked || false;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Hide any previous errors
        errorDiv.classList.remove('show');

        // Show loading state
        submitBtn.innerHTML = '⏳ Signing in...';
        submitBtn.disabled = true;

        // Simulate network delay for realism
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Validate credentials
        if (validateCredentials(email, password)) {
            // Success
            submitBtn.innerHTML = '✓ Success!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            // Create session
            createSession(email, remember);

            // Redirect to software after short delay
            setTimeout(() => {
                redirectToSoftware();
            }, 800);

        } else {
            // Failure
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Show error
            errorText.textContent = 'Invalid email or password. Please try again.';
            errorDiv.classList.add('show');

            // Shake animation
            form.classList.add('shake');
            setTimeout(() => form.classList.remove('shake'), 500);
        }
    });
}

/**
 * Validate login credentials
 */
function validateCredentials(email, password) {
    return (
        email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() &&
        password === ADMIN_CREDENTIALS.password
    );
}

/**
 * Create a session after successful login
 */
function createSession(email, remember) {
    const session = {
        email: email,
        loginTime: Date.now(),
        expires: Date.now() + SESSION_DURATION,
        isAdmin: true
    };

    // Store in localStorage (remember) or sessionStorage (session only)
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Check for existing valid session
 */
function checkExistingSession() {
    const session = getSession();

    if (session && isSessionValid(session)) {
        // Already logged in, redirect to software
        redirectToSoftware();
    }
}

/**
 * Get current session
 */
function getSession() {
    const localSession = localStorage.getItem(SESSION_KEY);
    const sessionSession = sessionStorage.getItem(SESSION_KEY);

    const sessionStr = localSession || sessionSession;

    if (sessionStr) {
        try {
            return JSON.parse(sessionStr);
        } catch (e) {
            return null;
        }
    }

    return null;
}

/**
 * Check if session is still valid
 */
function isSessionValid(session) {
    if (!session) return false;
    return session.expires > Date.now() && session.isAdmin === true;
}

/**
 * Redirect to the elevator design software
 */
function redirectToSoftware() {
    // Redirect to the frontend application
    // In production, this would check the actual software URL
    window.location.href = 'http://localhost:5173';
}

/**
 * Logout and clear session
 */
function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = '../index.html';
}

/**
 * Initialize password visibility toggle
 */
function initPasswordToggle() {
    const toggleBtn = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');

    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            toggleBtn.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }
}

/**
 * Add shake animation CSS dynamically
 */
(function addShakeAnimation() {
    const style = document.createElement('style');
    style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
      20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
      animation: shake 0.5s ease-in-out;
    }
  `;
    document.head.appendChild(style);
})();

// Export for use in other scripts
window.LeverPioneerAuth = {
    getSession,
    isSessionValid,
    logout,
    checkExistingSession
};
