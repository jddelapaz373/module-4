const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const status = document.getElementById('status');

form.addEventListener('submit', function(event) {
event.preventDefault(); // prevent navigation

const taskText = input.value; // typed text
if (!taskText.trim()) return; // ignore empty

// Create a list item
const li = document.createElement('li');
li.textContent = taskText; // set text safely
// Create a delete button
const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';
deleteBtn.setAttribute('aria-label', 'Delete: ' + taskText);

deleteBtn.addEventListener('click', function() {
li.remove(); // remove the list item
status.textContent = taskText + ' deleted.';
});

// Toggle done state
li.addEventListener('click', function() {
li.classList.toggle('done'); // toggle the class
const state = li.classList.contains('done') ? 'done' : 'active';
status.textContent = taskText + ' marked ' + state + '.';
});

li.appendChild(deleteBtn); // append button to item
list.appendChild(li); // append item to list

status.textContent = taskText + ' added.';
input.value = ''; // clear the input
input.focus(); // return focus
});