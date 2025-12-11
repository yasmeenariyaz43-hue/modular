import { getNavbarUI } from './navbar.js';
import { getFooterUI } from './footer.js';
import { saveUser } from './auth.js';

function initSignupPage() {
    const appContainer = document.getElementById('app-container');
    appContainer.innerHTML = getNavbarUI() + getFooterUI();

    const signupForm = document.getElementById('signup-form');
    signupForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        saveUser(username, password);
        alert('Signup successful! Redirecting to login page.');
        window.location.href = 'login.html'; // Redirect on successful signup
    });
}

initSignupPage();
