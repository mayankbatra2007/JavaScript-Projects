{
  /* <input type="text" id="task-input">
<button id="add-btn">Add Task</button>
<ul id="task-list"></ul>
<span id="task-count">0</span>
<button id="clear-all-btn">Clear All</button> */
}

// - Access the input field to get the task.
// - Access the Add Task button to detect clicks.
// - Access the task list to insert new tasks.
// - Access the counter to update the number.
// - Access Clear All to remove all tasks.

const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const clearAllBtn = document.querySelector("#clear-all-btn");

// access the input text
// id='task-input'
// taskInput.value -> text inside input


function updateTaskCount(){
    taskCount.textContent = taskList.children.length;
}

addBtn.addEventListener("click", () => {
  console.log("Add Task button clicked");
  let task = taskInput.value.trim();
  if (task === "") {
    alert("Please enter a task!");
  } else {
    const taskItem = document.createElement("li");
    taskItem.classList.add("task-item");

    const taskText = document.createElement("span");
    taskText.textContent = task;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.classList.add("complete-btn");

    completeBtn.addEventListener("click", () => {
        taskItem.classList.toggle("completed");
    });

    taskText.addEventListener("click", () => {
        taskItem.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        taskItem.remove();
        updateTaskCount();
    });

    taskItem.appendChild(taskText);
    taskItem.appendChild(completeBtn);
    taskItem.appendChild(deleteBtn);
    taskList.appendChild(taskItem);

    taskInput.value = "";
    updateTaskCount();
  }
});

clearAllBtn.addEventListener("click", () => {
    taskList.innerHTML = "";
    updateTaskCount();
});