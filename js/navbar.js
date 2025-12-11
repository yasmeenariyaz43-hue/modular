// Exports a function that returns a Navbar UI
export function getNavbarUI() {
    // In a real app, this would check localStorage for auth status
    // For simplicity, we just return basic links
    return `
        <nav style="display: flex; justify-content: space-around; background: #eee; padding: 1rem;">
            <a href="index.html">Home</a>
            <a href="signup.html">Sign Up</a>
            <a href="login.html">Login</a>
            <a href="todos.html">Todos (Private)</a>
        </nav>
    `;
}
