let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function addTask() {
    const newTaskInput = document.getElementById('new-task');
    const taskText = newTaskInput.value.trim();

    const taskDate = document.getElementById('due-date');

    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }

    // Create a new task
    const newTask = {
        id: Date.now(),
        text: taskText,
        date: taskDate.value
    };

    // Add task to array
    tasks.push(newTask);

    // Save tasks to Local Storage
    localStorage.setItem('tasks', JSON.stringify(tasks));

    displayTasks();

    newTaskInput.value = '';
    taskDate.value = '';
}

function displayTasks() {
    const taskList = document.getElementById('task-list');

    taskList.innerHTML = '';

    tasks.forEach(task => {

        const formattedDate = task.date
            ? new Date(task.date).toLocaleString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            })
            : "No due date";

taskList.insertAdjacentHTML('beforeend', `
    <tr data-id="${task.id}">
        <td>${task.text}</td>
        <td>${formattedDate}</td>
        <td>
            <button class="edit-button" onclick="editTask(this)">Edit</button>
            <button class="delete-button" onclick="deleteTask(this)">Done</button>
        </td>
    </tr>
`);
    });
}

function deleteTask(button) {
    const row = button.parentElement.parentElement;

    const id = Number(row.dataset.id);

    tasks.forEach((task, index) => { if (task.id === id) tasks.splice(index, 1); });

    displayTasks();
}

function editTask(button) {
    const newTaskInput = document.getElementById('new-task');
    const taskText = newTaskInput.value.trim();

    const taskDate = document.getElementById('due-date');

    
    const row = button.parentElement.parentElement;
    
    const id = Number(row.dataset.id);
    
    const task = tasks.find(task => task.id === id);
    
    task.text = taskText;
    task.date = taskDate.value?taskDate.value : task.date;
    
    if (taskText === '') {
        taskText = task.text;
    }

    localStorage.setItem('tasks', JSON.stringify(tasks));

    displayTasks();

    newTaskInput.value = '';
    taskDate.value = '';
}

displayTasks();