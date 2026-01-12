let todos = [];

function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Masukkan tugas!");
        return;
    }

    todos.push({ text, done: false });
    input.value = "";
    render();
}

function render() {
    const list = document.getElementById("todoList");
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <label>
                <input type="checkbox" ${todo.done ? "checked" : ""} 
                onclick="toggleDone(${index})">
                <span class="${todo.done ? "done" : ""}">
                    ${todo.text}
                </span>
            </label>
            <button class="delete" onclick="deleteTodo(${index})">✖</button>
        `;

        list.appendChild(li);
    });

    updateProgress();
}

function toggleDone(index) {
    todos[index].done = !todos[index].done;
    render();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    render();
}

function updateProgress() {
    const doneCount = todos.filter(t => t.done).length;
    const percent = todos.length === 0 ? 0 :
        Math.round((doneCount / todos.length) * 100);

    document.getElementById("progressText").innerText = percent + "%";
    document.getElementById("barFill").style.width = percent + "%";
}
