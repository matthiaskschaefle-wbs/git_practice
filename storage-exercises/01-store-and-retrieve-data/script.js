// Web Storage API: store and retrieve data
// Each quote goes into localStorage as a string in an array, then shows up in the list.
//
// What I'm keeping in mind here:
// - arrow functions (=>)
// - querySelector at the top of the file
// - small functions, each one doing one job
// - textContent (never innerHTML)
// - one constant for the storage key, so I never misspell it

// the form and the ul have no id, so I grab them by tag
const form = document.querySelector("form");

const input = document.querySelector("#userInput");

const list = document.querySelector("ul");

const reloadButton = document.querySelector("#reload");

// one key, so I don't misspell it later
const STORAGE_KEY = "quotes";

// getItem gives me a string (or null); parse it back, or [] when nothing is saved yet
const getQuotes = () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

// localStorage only keeps strings, so the array has to be stringified
const saveQuotes = (quotes) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
};

// one quote becomes an <li> at the top of the list
const createListItem = (quote) => {
    const li = document.createElement("li");
    li.textContent = quote;
    // prepend puts it on top; append would drop it at the bottom
    list.prepend(li);
};

form.addEventListener("submit", (event) => {
    // otherwise the page reloads and I lose what I just typed
    event.preventDefault();
    const quote = input.value.trim();
    if (quote === "") return;
    const quotes = getQuotes();
    // newest quote goes to the front of the array
    saveQuotes([quote, ...quotes]);
    createListItem(quote);
    form.reset();
});

// prepend stacks each item on top, so I walk the saved list backwards
window.addEventListener("load", () => {
    getQuotes().toReversed().forEach((quote) => {
        createListItem(quote);
    });
});

// quotes stay in localStorage, so they are still here after the reload
reloadButton.addEventListener("click", () => location.reload());

// DevTools (F12) > Application > Local Storage shows what is saved
