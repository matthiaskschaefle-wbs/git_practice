# Web Storage API: More complex data

WBS Coding School, Globals and More Web APIs. Open `index.html` with Live Server.

## Instructions

**Store data**
1. Get the contents of the input once the form is submitted.
2. Make sure the input is not empty before saving.
3. For every user input, create an object with:
   - `id`: use [crypto.randomUUID()](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID). Since a UUID may not be a valid CSS selector, remove the hyphens and prepend the prefix `task-`.
   - `content`: the user input
4. Store the value in localStorage as part of an array. Store the new value at the beginning of the array.
5. Reset the form.

**Retrieve data**
1. Every time you hit "Submit", add a new list item to the empty `ul`. The new item goes at the top.
2. Set the id of the object as the id of the list item.
3. Inside the list item, add a red "Delete" button. Make it look cool!
4. Attach a click event to this button. For now, just log the id of the item.
5. When the document loads, populate the list with the contents of your storage item.

**Delete**
- Clicking a "Delete" button deletes the item from the DOM and from the array in localStorage. Tip: use `.filter`.

**Reload**
- Add an event to the reload button so it reloads the page. Your stored data should reload too.

**Bonus**
- The code that creates the list items on load and on submit is probably the same. Put it in one reusable function called `createListItem`. This approach is called [DRY](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself) (Don't Repeat Yourself).
