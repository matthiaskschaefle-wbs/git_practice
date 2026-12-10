# Web Storage API: Store and retrieve data

WBS Coding School, Globals and More Web APIs. Open `index.html` with Live Server.

## Instructions

**Store data**
1. Get the contents of the input once the form is submitted.
2. Make sure the input is not empty before saving.
3. Store the value in localStorage as part of an array. Store the new value at the beginning of the array.
4. Reset the form.

**Retrieve data**
1. Every time you hit "Submit", add a new list item to the empty `ul`. The new item goes at the top.
2. When the document loads, populate the list with the contents of your storage item (try a `load` event listener on `window`).

**Reload**
- Add an event to the reload button so it reloads the page ([location.reload](https://developer.mozilla.org/en-US/docs/Web/API/Location/reload)). Your stored data should reload too.

Tip: check the Storage section in the DevTools (Application > Local Storage) to make sure the data is there.
