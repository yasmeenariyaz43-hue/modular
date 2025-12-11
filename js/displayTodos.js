// Exports a function displayTodos(data) that dynamically displays todos on the page.
export function displayTodos(data) {
    const container = document.getElementById('todos-container');
    if (!container) return;

    container.innerHTML = ''; // Clear previous todos

    data.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.style.padding = '10px';
        todoItem.style.borderBottom = '1px solid #ccc';
        todoItem.style.backgroundColor = todo.completed ? '#e0ffe0' : '#ffe0e0';
        
        todoItem.innerHTML = `
            <strong>${todo.title}</strong>
            <span>(${todo.completed ? 'Completed' : 'Pending'})</span>
        `;
        container.appendChild(todoItem);
    });
}
