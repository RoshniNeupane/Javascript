const addItem = () => {
  const inputValue = document.getElementById("todoInput").value.trim();
  if (!inputValue) return;
  const todoList = getItem();
  todoList.push(inputValue);
  const todoString = JSON.stringify(todoList);
  localStorage.setItem("todo", todoString);
  loadItems();
  document.getElementById("todoInput").value="";
};
const getItem = () => {
  const todoList = JSON.parse(localStorage.getItem("todo"));
  return todoList ? todoList : [];
};
const removeItem = () => {};
const sortItem=()=>{
   const todoList=getItem();
   todoList.sort()
   const sortedData=JSON.stringify(todoList);
   

    localStorage.setItem("todo",sortedData);
    loadItems(sortedData);
}
const loadItems = (loadList=null) => {
  const ulElement = document.getElementById("todoList");
  ulElement.innerHTML = "";
  const todoList = loadList?? getItem();
  if (todoList.length) {
    todoList.map((todo) => {
      const liElement = document.createElement("li");
      liElement.className = "list-group-item";
      liElement.textContent = todo;
      ulElement.appendChild(liElement);
    });
  }
};
const search = () => {
const searchValue=document.getElementById("searchInput").value.trim().toLowerCase();

if(!searchValue)loadItems;
const todoList=getItem();
const filteredData=todoList.filter((todo)=>todo.includes(searchValue));
console.log(filteredData);
};