import { getNavbarUI } from './navbar.js';
import { getFooterUI } from './footer.js';
import { authenticate } from './auth.js';

function initLoginPage() {
    const appContainer = document.getElementById('app-container');
    appContainer.innerHTML = getNavbarUI() + getFooterUI();

    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (authenticate(username, password)) {
            // Store a simple login state indicator in session storage for immediate use
            sessionStorage.setItem('isLoggedIn', 'true'); 
            window.location.href = 'todos.html'; // Redirect to todos on successful login
        } else {
            errorMessage.textContent = 'Invalid username or password.';
        }
    });
}

initLoginPage();
