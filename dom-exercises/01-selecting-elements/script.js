// Write your solution here

// Create a heroTitle and used querySelector with .(class)hero-content h1 (because h1 is what the exercise needs)
const heroTitle = document.querySelector('.hero-content h1');
// console.log(heroTitle);

// Create a navLinks and used querySelectorAll with .(class)nav-list used a (used a to select all a's)
const navLinks = document.querySelectorAll('.nav-list a');
// console.log(navLinks);

const button = document.querySelector('.btn');
console.log(button);

heroTitle.style.fontSize = '3rem';

const header = document.querySelector('.header');

header.style.backgroundColor = '#b5651d';

navLinks.forEach(function(link) {
    link.style.color = '#faf0e6';
});


const heroContent = document.querySelector('.hero-content');

const openingHours = document.createElement("p");

openingHours.textContent = "Open daily from 7 AM to 9 PM";

heroContent.append(openingHours);
