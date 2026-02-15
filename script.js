/**
 * Advanced Application of JavaScript: To-Do List
 * This script handles adding, displaying, and removing tasks 
 * using DOM manipulation and event listeners.
 */

// 1. Setup Event Listener for Page Load
document.addEventListener('DOMContentLoaded', () => {
    
    // 2. Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // 3. Create the addTask Function
    function addTask() {
        // Retrieve and trim the value from the input field
        const taskText = taskInput.value.trim();

        // Check if taskText is empty
        if (taskText === "") {
            alert("Please enter a task.");
            return; // Exit function if no input
        }

        // 4. Task Creation
        // Create a new li element
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        // Create a new button element for removing the task
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.classList.add('remove-btn');

        // Assign an onclick event to the remove button
        removeButton.onclick = function() {
            taskList.removeChild(listItem);
        };

        // Append the remove button to the li, then the li to the ul
        listItem.appendChild(removeButton);
        taskList.appendChild(listItem);

        // Clear the task input field
        taskInput.value = "";
    }

    // 5. Attach Event Listeners
    // Handle button click
    addButton.addEventListener('click', addTask);

    // Handle "Enter" keypress in the input field
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Invoke addTask (Optional: Following step-by-step instruction)
    // Note: Usually, you'd only call this if you want to initialize with a task.
    // However, per the prompt instructions:
    // addTask(); 
});