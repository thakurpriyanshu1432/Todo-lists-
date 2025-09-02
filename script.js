function createTodoitem() {

    // get input valur from the input

   let inputVal = document.querySelector(".input-box input").value;

   console.log(inputVal);

    if (inputVal === "") {

        alert("enter a value");

    } else {
        // creating a element to store the to do 
        let todoitem = document.createElement("div");
        todoitem.innerHTML = `<span> ${inputVal}</span>
        <span class ="edit-hide"><input type="text"/> <i onclick="editTodo(event)" class="fa-regular fa-pen-to-square"></i></span>
          <button onclick ="edit_toggle(event)">Edit</button>
          <i onclick ="delete_todo(event)" class="fa-solid fa-trash"></i>`;

        // adding class list to the element
        todoitem.classList.add("todo-item-style");

        // appending element into the to items container 

     document.querySelector(".todo-item").appendChild(todoitem);

     document.querySelector(".input-box input").value = "";

    }
}


function editTodo(e) {
   console.log(e.target.previousElementSibling.value);


   let EditVal = e.target.previousElementSibling.value;
   e.target.parentElement.previousElementSibling.innerText = EditVal;
   e.target.previousElementSibling.value = "";

   e.target.parentElement.classList.toggle("edit-hide");
   
    

}

function edit_toggle(e) {
    e.target.previousElementSibling.classList.toggle("edit-hide");
}



function delete_todo(e) {
    e.target.parentElement.remove()
}


