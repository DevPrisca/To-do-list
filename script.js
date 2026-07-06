const inputBox = document.getElementById('inputBox');
const listContainer = document.getElementById('list-container');
//  THIS WOULD REMAIND ME TO WRITE SOMTHING IF IT'S EMPTY
function addTask() {
  const text = inputBox.value.trim();
  if (!text) {
    alert('You must write something!');
    return;
  }
//   THIS WOULD CLEAR THE INPUT BOX AFTER ADDING A TASK AND ALSO ADD A DELETE BUTTON TO EACH TASK
  const li = document.createElement('li');
  li.textContent = text;

  const span = document.createElement('span');
  span.textContent = '\u00d7';
  span.className = 'delete';
  li.appendChild(span);

  listContainer.appendChild(li);

  inputBox.value = '';
  inputBox.focus();

  saveData();
}
//  THIS WOULD ALLOW THE USER TO ADD A TASK BY PRESSING THE ENTER KEY
inputBox.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

//  THIS WOULD ALLOW THE USER TO ADD A TASK BY CLICKING THE ADD BUTTON
const addButton = document.getElementById('addButton');
addButton.addEventListener('click', addTask);

// single click handler for list (toggle checked / delete)
listContainer.addEventListener('click', function (e) {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
    saveData();
  } else if (e.target.classList.contains('delete')) {
    e.target.parentElement.remove();
    saveData();
  }
});

function saveData() {
  localStorage.setItem('data', listContainer.innerHTML);
}

function showTask() {
  const data = localStorage.getItem('data');
  if (data) listContainer.innerHTML = data;
}

showTask();
