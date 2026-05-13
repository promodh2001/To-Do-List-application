// Todo List Application Logic
const TodoList = {
    tasks: [],

    // Add a new task
    addTask(task) {
        this.tasks.push({ task, completed: false });
        this.render();
    },

    // Delete a task by its index
    deleteTask(index) {
        this.tasks.splice(index, 1);
        this.render();
    },

    // Toggle task completion status
    toggleComplete(index) {
        this.tasks[index].completed = !this.tasks[index].completed;
        this.render();
    },

    // Clear all tasks
    clearTasks() {
        this.tasks = [];
        this.render();
    },

    // Render the task list
    render() {
        const taskList = document.getElementById("taskList");
        taskList.innerHTML = ""; // Clear current list
        this.tasks.forEach((item, index) => {
            const li = document.createElement("li");
            li.textContent = item.task;

            // Add class if task is completed
            if (item.completed) {
                li.classList.add("completed");
            }

            // Action buttons
            const actionButtons = document.createElement("div");
            actionButtons.className = "action-buttons";

            const completeButton = document.createElement("button");
            completeButton.textContent = "✔";
            completeButton.onclick = () => this.toggleComplete(index);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "✖";
            deleteButton.onclick = () => this.deleteTask(index);

            actionButtons.appendChild(completeButton);
            actionButtons.appendChild(deleteButton);

            li.appendChild(actionButtons);
            taskList.appendChild(li);
        });
    }
};

// Event Listeners for Add and Clear Buttons
document.getElementById("addButton").addEventListener("click", () => {
    const taskInput = document.getElementById("taskInput");
    const task = taskInput.value.trim();
    if (task) {
        TodoList.addTask(task);
        taskInput.value = "";
    } else {
        alert("Please enter a task.");
    }
});

document.getElementById("clearButton").addEventListener("click", () => {
    TodoList.clearTasks();
});
