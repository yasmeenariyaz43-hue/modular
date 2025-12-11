import { getNavbarUI } from './navbar.js';
import { getFooterUI } from './footer.js';

function initHomePage() {
    const appContainer = document.getElementById('app-container');
    appContainer.innerHTML = getNavbarUI() + getFooterUI();
}

initHomePage();
