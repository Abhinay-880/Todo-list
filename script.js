const input = document.getElementById("inputEle");
const listContainer = document.getElementById("ulList");

function getTasksFromLocalStorage() {
  const storedTasks = localStorage.getItem("tasks");
  return storedTasks ? JSON.parse(storedTasks) : [];
}

let taskArr = getTasksFromLocalStorage();
let id = taskArr.length;

function getIndexById(id) {
  return taskArr.findIndex(task => task.uniqueId === id);
}

function addBtnClicked() {
  let task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  id += 1;
  const newTask = { uniqueId: id, text: task, completed: false };
  taskArr.push(newTask);
  createTaskElement(newTask);
  input.value = "";
}

function createTaskElement(task) {
  const list = document.createElement("li");
  list.classList.add("listStyle");
  listContainer.appendChild(list);

  const selectBtn = document.createElement("input");
  selectBtn.type = "checkbox";
  selectBtn.classList.add("select-icon");
  selectBtn.checked = task.completed;

  const text = document.createElement("p");
  text.textContent = task.text;
  text.classList.add("taskName");
  if (task.completed) {
    text.style.textDecoration = "line-through";
  }

  selectBtn.addEventListener("change", function () {
    const index = getIndexById(task.uniqueId);
    taskArr[index].completed = selectBtn.checked;
    text.style.textDecoration = selectBtn.checked ? "line-through" : "none";
    // 👇 no localStorage update here
  });

  const editIcon = document.createElement("p");
  editIcon.textContent = "✏️";
  editIcon.classList.add("icon");

  const deleteIcon = document.createElement("p");
  deleteIcon.textContent = "❌";
  deleteIcon.classList.add("delete-icon");
  deleteIcon.addEventListener("click", function () {
    const index = getIndexById(task.uniqueId);
    taskArr.splice(index, 1);
    listContainer.removeChild(list);
    // 👇 no localStorage update here
  });

  list.appendChild(selectBtn);
  list.appendChild(text);
  list.appendChild(editIcon);
  list.appendChild(deleteIcon);
}

function saveToLocal() {
  localStorage.setItem("tasks", JSON.stringify(taskArr));
  alert("Tasks saved! ✅");
}

function loadTasks() {
  for (let task of taskArr) {
    createTaskElement(task);
  }
}

loadTasks();
