// Fetch API: GET data and add to DOM (async/await version)
// Same result as script.js, written with async/await instead of .then
// Open index-async.html to test this file
// Endpoint: https://jsonplaceholder.typicode.com/todos

// STEP 1: Grab the <ul id="todo-list"> and save it in a variable
const todoList = document.querySelector('#todo-list');


// STEP 2: Create an async function called getTodos
//   - the "async" keyword allows you to use "await" inside it
async function getTodos() {
  // STEP 3: Inside the function, open a try { } catch (error) { } block
  //   - try: the code that can fail (the request)
  try {
    // STEP 4 (inside try): await the fetch and save it in a variable called response
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    // STEP 5 (inside try): check if the request worked
    //   - if (!response.ok) -> throw new Error("Request failed: " + response.status)
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    // STEP 6 (inside try): await response.json() and save it in a variable called todos
    const todos = await response.json();
    // STEP 7 (inside try): loop over the first 20 todos (slice + forEach)
    todos.slice(0, 20).forEach(function (todo) {
      //   For each todo: create an <li>, put the title in it,
      const li = document.createElement('li');
      //   - put the todo title in it (textContent)
      li.textContent = todo.title;       
      //   style it by "completed" (classList.add) and append it to the list
      if (todo.completed) {       
        //   Tip: you can use Tailwind classes with element.classList.add("...")
        li.classList.add('line-through', 'text-green-600');
        //   - else: style it as open (e.g. red)        
      } else {
        li.classList.add('text-red-600');
      }
      //   - append the <li> to the list
      todoList.append(li);
    });
    //   - catch: what to do if it fails (console.log the error)
  } catch (error) {
    console.log(error);
  }
}

// STEP 8: Call the function, outside of it: getTodos();
getTodos();













