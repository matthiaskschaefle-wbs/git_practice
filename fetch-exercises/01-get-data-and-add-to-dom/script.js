// Fetch API: GET data and add to DOM
// API docs: https://jsonplaceholder.typicode.com/
// Endpoint: https://jsonplaceholder.typicode.com/todos

// STEP 1: Grab the <ul id="todo-list"> from the page and save it in a variable
const todoList = document.querySelector('#todo-list');

// STEP 2: Fetch the todos from the endpoint
// - fetch(url) sends the request
fetch("https://jsonplaceholder.typicode.com/todos")
    .then(function (response) {
        //   - the first .then gets the response -> return response.json()
        return response.json();
    })
    // STEP 3: Inside the second .then, loop over the todos with forEach
    //   - the second .then gets the data (an array of todos)
    .then(function (todos) {
        //   For each todo:
        // BONUS: show only the first 20 todos (look up array.slice)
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
        //   - console.log the data first to see what each todo looks like
        console.log(todos);
    });










