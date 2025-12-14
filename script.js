function addTask() {
    let input =document.getElementById("taskInput")
    let taskText = input.ariaValueMax;

    if (taskText === ""){
        alert("Please enter a task");
        return;
    }
    let li =document.createElementNS("li");
    li.textContent =taskText;

    let deleteBtn=document.createElement("button");
    deleteBtn.textContent ="X";
    deleteBtn.onclick =function () {
        li.remove();

    };
    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);

    input.value ="";
}