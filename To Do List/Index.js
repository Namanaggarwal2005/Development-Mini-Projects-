const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const alertMsg = document.getElementById("alertMsg");

function showAlert(message) {
  alertMsg.innerText = message;
  alertMsg.style.display = "block";

  setTimeout(() => {
    alertMsg.style.display = "none";
  }, 2500);
}


addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        showAlert("Enter a task first");
        return;
    }

    const li = document.createElement("li");
    li.innerText = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    
    if(taskList.children.length==0){
        taskInput.placeholder = "Enter task";
    }
    else{
        taskInput.placeholder = "Enter another task";
    }
}

