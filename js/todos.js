import { getNavbarUI } from './navbar.js';
import { getFooterUI } from './footer.js';
import { displayTodos } from './displayTodos.js';
import { isLoggedIn } from './auth.js';

async function initTodosPage() {
    // Check authentication first
    if (!sessionStorage.getItem('isLoggedIn') && !isLoggedIn()) {
        alert('You must be logged in to view this page.');
        window.location.href = 'login.html';
        return;
    }

    const appContainer = document.getElementById('app-container');
    appContainer.innerHTML = getNavbarUI() + getFooterUI();

    // Fetch and display Todos
    try {
        const response = await fetch('jsonplaceholder.typicode.com');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const todos = await response.json();
        displayTodos(todos);
    } catch (error) {
        console.error('Error fetching todos:', error);
        document.getElementById('todos-container').innerHTML = '<p>Failed to load todos.</p>';
    }
}

initTodosPage();
