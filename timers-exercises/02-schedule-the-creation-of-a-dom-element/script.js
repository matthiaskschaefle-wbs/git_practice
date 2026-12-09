// Schedule the creation of a DOM element
// After 3 seconds, show a promotion message inside #message-container.
//
// Good practices for this file:
// - arrow functions (=>)
// - small functions, each one with a single job
// - textContent (never innerHTML)
// - querySelector at the top of the file


// STEP 1: Grab the <section id="message-container"> and save it in a variable
const messageContainer = document.querySelector('#message-container');

// STEP 2: Create an arrow function called showPromotion
//   Its only job: build the message and put it on the page
//   - created a <div>
//   - textContent: "Special Offer: Get 20% off your next purchase!"
//   - Tailwind classes with classList.add(): background color, padding,
//     rounded corners, centered text (e.g. bg-yellow-300 p-4 rounded-lg text-center)
//   - appended it to the message container
const showPromotion = () => {
    const promotion = document.createElement('div');
    promotion.textContent = "Special Offer: Get 20% off your next purchase!";
    promotion.classList.add('bg-yellow-300', 'p-4', 'rounded-lg', 'text-center');
    messageContainer.append(promotion);
    // BONUS: make the message disappear after 5 more seconds
    //   - inside showPromotion, added another setTimeout that calls promotion.remove()
    setTimeout(() => { promotion.remove(); }, 5000);
};

// STEP 3: Schedule it
//   - setTimeout(showPromotion, 3000) runs showPromotion once, after 3 seconds
//   - note: pass the function name WITHOUT () (you give the timer the function,
//     you do not run it yourself)
setTimeout(showPromotion, 3000);