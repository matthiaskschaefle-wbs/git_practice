// OBJECT LITERALS
// 1. Create an object called book using object literal syntax { }.
// 2. The book object should have these properties:
//    - title: a string with the title of the book
//    - author: a string with the author of the book
//    - pages: a number with the total pages
//    - isRead: a boolean (true or false)
// 3. Add a method named summary to the book object.
//It should RETURN a string in this format:
//    "Title: [title], Author: [author], Pages: [pages], Read: [Yes/No]"
const book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    isRead: true,
    summary: function () {
        return `Title: ${this.title}, Author: ${book.author}, Pages: ${this.pages}, Read: ${this.isRead ? "Yes" : "No"}`;
    }
};

// 4. Call book.summary() and log the result.
console.log(book.summary());
