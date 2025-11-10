const cl = console.log;

const todoForm = document.getElementById("todoForm")
const todoItemControl = document.getElementById("todoItem") 
const todoList = document.getElementById("todoList")
const updateTodoBtn = document.getElementById("updateTodoBtn")
const addTodoBtn = document.getElementById("addTodoBtn")


//if there is data in db then get todo data from db (localStorage) otherwise set empty array
let todoArr;
if(localStorage.getItem('todoArr')){
	todoArr =JSON.parse(localStorage.getItem('todoArr'));
}
else{
	todoArr = [];
}

cl(todoArr)//null
const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

const createLists = arr=>{
	let result="";
	todoArr.forEach(todo=>{
		result+=`<li class="list-group-item d-flex justify-content-between" id=${todo.todoId}>
									<strong>${todo.todoItem}</strong>
									<div>
										<i class="fas fa-edit text-success" onclick="onEdit(this)"></i>
										<i class="fas fa-trash-alt text-danger" onclick="onRemove(this)"></i>
									</div>
								</li>`
	})
	
	todoList.innerHTML= result;
}

createLists(todoArr)

const onRemove = ele => {

Swal.fire({
  title: "Are you sure?",
  text: "You won't Remove this Todo Item !!!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#007bff",
  cancelButtonColor: "#dc3545",
  confirmButtonText: "Yes,Remove it!!!"
}).then((result) => {
 // cl(result)
 //cl(result.isConfirmed)//if this is true to remove it, else dont remove
 if (result.isConfirmed) {
	//get REMOVE_ID

	let EDIT_ID = ele.closest("li").id;
	cl(EDIT_ID)
//then remove  obj from array

	let getIndex = todoArr.findIndex(todo=>{
		return todo.todoId === EDIT_ID;
	})
	cl(getIndex)
	let removedObj = todoArr[getIndex]
    todoArr.splice(getIndex,1)

	//update array in localStorage

localStorage.setItem('todoArr',JSON.stringify(todoArr));
			
   	//remove li from ul/ui
	ele.closest("li").remove()  

	   	swal.fire({
        title : `todo item ${removedObj.todoItem} is Removed Successfully !!!`,
		timer : 2000,
		icon : 'success'    
})
  }
 })
}

const onEdit = ele => {
	//get EDIT_ID

	let EDIT_ID = ele.closest("li").id;
	localStorage.setItem('EDIT_ID',EDIT_ID)
	cl(EDIT_ID)

	//get EDIT_OBJ from array
	let EDIT_OBJ = todoArr.find(todo=> todo.todoId === EDIT_ID);

cl(EDIT_OBJ)

//patch boject in form
	//show update button, hide add button
	todoItemControl.value = EDIT_OBJ.todoItem;
	updateTodoBtn.classList.remove("d-none");
	addTodoBtn.classList.add("d-none");
} 

const onTodoAdd = eve =>{

	eve.preventDefault();
	// cl(`submited!!`)
	let todoObj={
		todoItem:todoItemControl.value,
		todoId:uuid()
}
	cl(todoObj)
	todoForm.reset();
    //add in Array
	todoArr.unshift(todoObj)
	//update in localStorage
	localStorage.setItem('todoArr',JSON.stringify(todoArr));
	//createLists(todoArr) instead of creating all li, create only one li of new object and append it to ul

	let li = document.createElement('li');
		li.className = `list-group-item d-flex justify-content-between`;
		li.id = todoObj.todoId;
		li.innerHTML=`
					<strong>${todoObj.todoItem}</strong>
					    <div>
					<i class="fas fa-edit text-success" onclick="onEdit(this)"></i>
					<i class="fas fa-trash-alt text-danger" onclick="onRemove(this)"></i>
					</div>
		`

	todoList.prepend(li)//new li added in ul/ui

	swal.fire({
		title : 'New Todo item Added Successfully !!!',
		timer : 2000,
        icon : 'success'        
})

}

const onTodoUpdate = eve =>{
	//get UPDATE_ID
	let UPDATE_ID = localStorage.getItem("EDIT_ID")
	cl("UPDATE_ID",UPDATE_ID)

	//update_obj
	let UPDATE_OBJ ={
		todoItem:todoItemControl.value,
		todoId:UPDATE_ID
	}
cl(UPDATE_OBJ)
	todoForm.reset();

	//update /replace obj in array

	let getIndex = todoArr.findIndex(todo=> todo.todoId === UPDATE_ID)
	todoArr[getIndex] = UPDATE_OBJ;
	//update in localStorage

	localStorage.setItem('todoArr',JSON.stringify(todoArr));

	//upadate li in ul/ui
	let li = document.getElementById(UPDATE_ID)
	li.firstElementChild.innerText = UPDATE_OBJ.todoItem
	
	//hide update button, show add button
	updateTodoBtn.classList.add("d-none")
	addTodoBtn.classList.remove("d-none")

	swal.fire({
		title : `Todo Item  with id${ UPDATE_ID}is Updated Successfully !!!`,
		timer : 2000,
		icon : 'success'        
})
}

todoForm.addEventListener("submit",onTodoAdd);
updateTodoBtn.addEventListener("click",onTodoUpdate)








