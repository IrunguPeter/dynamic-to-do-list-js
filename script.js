/**
 * Advanced Application of JavaScript: To-Do List with Local Storage
 * This script handles task management and ensures data persistence.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    /**
     * 2. Define the addTask Function
     * @param {string} taskText - The text of the task.
     * @param {boolean} save - Whether to save the task to Local Storage.
     */
    function addTask(taskText, save = true) {
        // If taskText is not provided (e.g., called from button click), get it from input
        if (typeof taskText !== 'string') {
            taskText = taskInput.value.trim();
        }

        // Validate input
        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // --- Task Creation ---
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.className = 'remove-btn';

        // 3. Task Removal with Local Storage Update
        removeButton.onclick = function() {
            taskList.removeChild(listItem);
            removeTaskFromStorage(taskText);
        };

        listItem.appendChild(removeButton);
        taskList.appendChild(listItem);

        // 4. Save Task to Local Storage
        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            storedTasks.push(taskText);
            localStorage.setItem('tasks', JSON.stringify(storedTasks));
        }

        // Clear the input field
        taskInput.value = "";
    }

    /**
     * 5. Function to Load Tasks from Local Storage
     */
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.forEach(taskText => addTask(taskText, false)); // 'false' prevents duplication
    }

    /**
     * 6. Function to Remove Task from Local Storage
     * @param {string} taskToRemove - The text content of the task to delete.
     */
    function removeTaskFromStorage(taskToRemove) {
        let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        // Filter out the task that matches the text content
        storedTasks = storedTasks.filter(task => task !== taskToRemove);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }

    // --- Attach Event Listeners ---

    // Handle button click
    addButton.addEventListener('click', () => addTask());

    // Handle "Enter" keypress
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // 7. Invoke Load Function on Page Load
    loadTasks();
});