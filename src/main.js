document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    addBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();

        if (taskText !== '') {
            const listItem = document.createElement('li');
            listItem.textContent = taskText;
            listItem.style.cursor = 'pointer';

            listItem.addEventListener('click', () => {
                if (listItem.style.textDecoration === 'line-through') {
                    listItem.style.textDecoration = 'none';
                } else {
                    listItem.style.textDecoration = 'line-through';
                }
            });

            taskList.appendChild(listItem);
            taskInput.value = '';
        }
    });
});