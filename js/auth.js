export function saveUser(username, password) {
    // Store user details in localStorage
    localStorage.setItem('user', JSON.stringify({ username, password }));
}

export function authenticate(username, password) {
    const userDataString = localStorage.getItem('user');
    if (!userDataString) return false;

    const userData = JSON.parse(userDataString);
    return userData.username === username && userData.password === password;
}

export function isLoggedIn() {
    return !!localStorage.getItem('user');
}
