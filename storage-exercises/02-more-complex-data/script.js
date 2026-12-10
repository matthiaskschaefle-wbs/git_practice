// Web Storage API: more complex data
// Each task goes into localStorage as an object { id, content },
// shows up in the list with a Delete button, and the button removes it
// from the page and from storage.
//
// What I'm keeping in mind here:
// - arrow functions (=>)
// - querySelector at the top of the file
// - small functions, each one doing one job
// - textContent (never innerHTML)
// - one constant for the storage key
// - DRY: one createListItem, used on load and on submit

// the form, the input, the list, and the reload button
const form = document.querySelector("form");

const input = document.querySelector("#userInput");

const list = document.querySelector("ul");

const reloadButton = document.querySelector("#reload");

// one key, so I don't misspell it later
const STORAGE_KEY = "tasks";

// read the saved array back; [] when nothing is stored yet
const getTasks = () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

// localStorage only keeps strings, so the array has to be stringified
const saveTasks = (tasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

// new task: a unique id plus the text I typed
const createTask = (text) => {
    const newTask = {
        // randomUUID has hyphens, and a CSS id shouldn't, so I strip them and prefix "task-"
        id: `task-${crypto.randomUUID().replaceAll("-", "")}`,
        content: text,
    };
    return newTask;
};

// keep every task except this id, save that, then drop the <li> from the page
const deleteTask = (id) => {
    const remainingTasks = getTasks().filter((task) => task.id !== id);
    saveTasks(remainingTasks);
    document.getElementById(id).remove();
};

// builds one <li> and puts it at the top — same function on load and on submit
const createListItem = (task) => {
    const item = document.createElement("li");
    item.id = task.id;
    const text = document.createElement("span");
    text.textContent = task.content;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("bg-red-500", "text-white", "px-2", "py-1", "rounded-md");
    deleteButton.addEventListener("click", () => deleteTask(task.id));
    item.append(text, deleteButton);
    list.prepend(item);
};

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text === "") return;
    const newTask = createTask(text);
    // newest task goes to the front of the array
    saveTasks([newTask, ...getTasks()]);
    createListItem(newTask);
    form.reset();
});

// prepend stacks each item on top, so I walk the saved list backwards
window.addEventListener("load", () => {
    getTasks().toReversed().forEach((task) => {
        createListItem(task);
    });
});

reloadButton.addEventListener("click", () => {
    location.reload();
});

// DevTools (F12) > Application > Local Storage shows what is saved
