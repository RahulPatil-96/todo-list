let taskId = 100;

function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const task = document.getElementById(data);
    const target = ev.target.closest(".task-list");
    if(target && task) target.appendChild(task);
}

function addTask(columnId) {
    const taskTitle = prompt("Enter task title:");
    if(!taskTitle) return;
    const taskDesc = prompt("Enter task description:");
    const task = document.createElement('div');
    task.className = 'task';
    task.draggable = true;
    task.id = 'task' + taskId++;
    task.ondragstart = drag;
    task.innerHTML = `<strong>${taskTitle}</strong><br>${taskDesc}`;
    document.getElementById(columnId).appendChild(task);
}