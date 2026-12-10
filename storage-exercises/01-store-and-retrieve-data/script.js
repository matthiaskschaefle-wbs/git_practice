// Web Storage API: Store and retrieve data
// Save each quote in localStorage as an array of strings and show it in the list.
//
// Good practices for this file:
// - arrow functions (=>)
// - querySelector at the top of the file
// - small functions, each one with a single job
// - textContent (never innerHTML)
// - one constant for the storage key, so it is never misspelled

// STEP 1: Grab the elements and save them in variables
//   - the <form>, the <input id="userInput">, the <ul> and the <button id="reload">
//   - the form and the ul have no id: select them by tag ("form", "ul")
const form = document.querySelector("form");

const input = document.querySelector("#userInput");

const list = document.querySelector("ul");

const reloadButton = document.querySelector("#reload");
// STEP 2: Create a constant for the storage key, e.g. const STORAGE_KEY = "quotes";
const STORAGE_KEY = "quotes";
// STEP 3: Create an arrow function called getQuotes
//   Its only job: read the array from localStorage and return it
//   - localStorage.getItem(STORAGE_KEY) returns a string (or null if empty)
const getQuotes = () => {
    //   - JSON.parse(...) turns the string back into an array
    //   - if there is nothing saved yet, return an empty array []
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};
// STEP 4: Create an arrow function called saveQuotes
//   It receives the array and saves it
const saveQuotes = (quotes) => {
    //   - JSON.stringify(array) turns the array into a string
    localStorage.setItem((STORAGE_KEY), JSON.stringify(quotes));
};

// STEP 5: Create an arrow function called createListItem
const createListItem = (quote) => {
    //   It receives one quote (a string) and adds it to the TOP of the list
    //   - create an <li>, put the quote in it (textContent), add some Tailwind classes
    const li = document.createElement("li");
    li.textContent = quote;
    //   - ul.prepend(li) puts it at the top (append would put it at the bottom)
    list.prepend(li);
};
// STEP 6: Handle the form submit (form.addEventListener("submit", (event) => { ... }))
//   - event.preventDefault() stops the page from reloading
form.addEventListener("submit", (event) =>{
    event.preventDefault();
    //   - read the input: input.value.trim() (trim removes spaces at the start and end)
    const quote = input.value.trim();
    //   - if it is empty: stop here (return)
    if (quote === "") return;
    //   - get the quotes, add the new one at the BEGINNING (spread: [newQuote, ...quotes])
    const quotes = getQuotes();
    //   - save the quotes
    saveQuotes([quote, ...quotes]);
    //   - create the list item
    createListItem(quote);
    //   - reset the form: form.reset()
    form.reset();
});

// STEP 7: When the page loads, show the saved quotes
window.addEventListener("load", () => {
    getQuotes().toReversed().forEach((quote) => {
      createListItem(quote);
    });
  });         

reloadButton.addEventListener("click", () => location.reload());
//   - window.addEventListener("load", () => { ... })
//   - get the quotes and create a list item for each one
//   - careful with the order: the newest quote is at index 0 and must end up on top
//     (since createListItem uses prepend, loop over a reversed copy: quotes.toReversed())



















// STEP 8: The reload button reloads the page
//   - reloadButton.addEventListener("click", () => location.reload())
//   - your quotes should still be there after the reload!

// Tip: DevTools (F12) > Application > Local Storage shows what is saved
