const addBtn = document.getElementById("addBtn");
const input = document.getElementById("taskInput");
const firstColumn = document.querySelector(".column");

const columns = document.querySelectorAll(".column");

let draggedTask = null;


addBtn.addEventListener("click", function(){

  const taskText = input.value;
  if(taskText === "") return;

  //TASK
  const task = document.createElement("div");
  task.classList.add("task");
  task.setAttribute('draggable', "true");


  //TEXT
  const text = document.createElement("span");
  text.textContent=taskText;

  //DELETE
  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete");

  deleteBtn.addEventListener("click", function () {
  task.remove();
  });

  //DRAG START
  task.addEventListener("dragstart",function(){
    draggedTask = task;
  });

  task.appendChild(text);
  task.appendChild(deleteBtn);


  firstColumn.appendChild(task);
  input.value= "";
});



columns.forEach(column => {
  column.addEventListener("dragover", function(e){
    e.preventDefault();
  });

  column.addEventListener("drop", function(){
    if(draggedTask){
      column.appendChild(draggedTask);
      draggedTask = null;
    }
  });
});

input.addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    addBtn.click();
  }
});


