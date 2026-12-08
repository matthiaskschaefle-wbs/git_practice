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
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    const todos = await response.json();
    todos.slice(0, 20).forEach(function (todo) {
      //   - create an <li>
      const li = document.createElement('li');
      //   - put the todo title in it (textContent)
      li.textContent = todo.title;
      //   - if todo.completed is true: style it as done (e.g. line-through, green)    
      if (todo.completed) {
        // STEP 4: Style each todo by its "completed" status
        //   Tip: you can use Tailwind classes with element.classList.add("...")
        li.classList.add('line-through', 'text-green-600');
        //   - else: style it as open (e.g. red)        
      } else {
        li.classList.add('text-red-600');
      }
      //   - append the <li> to the list
      todoList.append(li);
    });
  } catch (error) {
    console.log(error);
  }
}

getTodos();


//   - catch: what to do if it fails (console.log the error)


// STEP 4 (inside try): await the fetch and save it in a variable called response


// STEP 5 (inside try): check if the request worked
//   - if (!response.ok) -> throw new Error("Request failed: " + response.status)


// STEP 6 (inside try): await response.json() and save it in a variable called todos


// STEP 7 (inside try): loop over the first 20 todos (slice + forEach)
//   For each todo: create an <li>, put the title in it,
//   style it by "completed" (classList.add) and append it to the list
//   (you can copy this part from your script.js: it is the same)


// STEP 8: Call the function, outside of it: getTodos();
