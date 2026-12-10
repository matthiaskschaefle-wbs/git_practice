// Write your solution here
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = e.target.querySelector('#name');
    const emailInput = e.target.querySelector('#email');
    const messageTextArea = e.target.querySelector('#message');
    // value = to see the value on the screen. Trim cut any char before and after.
    console.log(
        nameInput.value.trim(),
        emailInput.value.trim(),
        messageTextArea.value.trim());
});

try {
    if (!name) {
        throw new Error('Name id required');
    }
    if (!email) {
        throw new Error('Email is required!');
    }
    if (!message) {
        throw new Error('Message is required');
    }

    output.innerHTML = `<ul>
   <li>${name}</li>
   <li>${email}</li>
   <li>${message}</li>
   </ul>`;

    output.classlist.add('bg-green-500');
    output.classlist.remove('bg-red-500');
    e.target.reset();
} catch (error) {
    console.error(error.message);

}