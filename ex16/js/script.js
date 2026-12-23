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