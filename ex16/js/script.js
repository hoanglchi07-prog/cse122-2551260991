const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoStats = document.getElementById("todo-stats");

function updateStats() {
    const todoItems = todoList.querySelectorAll("li");
    let remainingTasks = 0;

    todoItems.forEach(function(item) {
        const checkbox = item.querySelector(".todo-checkbox");

        if (!checkbox.checked) {
            remainingTasks++;
        }
    });

    todoStats.textContent =
        "Còn " + remainingTasks + " việc chưa hoàn thành";
}

function createTodoItem(name) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";

    const span = document.createElement("span");
    span.className = "todo-name";
    span.textContent = name;
    span.tabIndex = 0;
    span.setAttribute("role", "checkbox");
    span.setAttribute("aria-checked", "false");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "delete-button";
    button.textContent = "Xoá";
    button.setAttribute("aria-label", "Xóa công việc: " + name);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);

    todoList.appendChild(li);
}

function updateTodoItem(item) {
    const checkbox = item.querySelector(".todo-checkbox");
    const name = item.querySelector(".todo-name");

    item.classList.toggle("done", checkbox.checked);

    name.tabIndex = 0;
    name.setAttribute("role", "checkbox");
    name.setAttribute("aria-checked", checkbox.checked);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = input.value.trim();

    if (name === "") {
        input.setCustomValidity("Vui lòng nhập tên công việc!");
        input.reportValidity();
        input.setCustomValidity("");
        input.focus();
        return;
    }

    createTodoItem(name);
    input.value = "";
    input.focus();

    updateStats();
});