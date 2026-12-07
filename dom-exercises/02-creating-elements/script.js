// Write your solution here
const header = document.createElement('header');
header.className = 'header';
document.body.append(header);

const nav = document.createElement('nav');
nav.className = 'nav';
header.append(nav);

const logo = document.createElement('a');
logo.className = 'logo';
logo.textContent = "Coffe Shop";
nav.append(logo);

const ul = document.createElement('ul');
ul.className = 'nav-list';
nav.append(ul);

const menuItems = ['Home', 'Menu', 'About', 'Contact'];
menuItems.forEach(function (text) {
    const li = document.createElement("li");
    li.className = 'nav-item';
    const link = document.createElement('a');
    link.textContent = text;
    li.append(link);
    ul.append(li);
});

const heroSection = document.createElement('section');
heroSection.className = 'hero';
document.body.append(heroSection);

const heroContent = document.createElement('div');
heroContent.className = 'hero-content';
heroSection.append(heroContent);

const h1 = document.createElement('h1');
h1.textContent = 'Welcome to Our Coffee Shop';
heroContent.append(h1);

const para = document.createElement('p');
para.textContent = 'Enjoy the best coffee in town.'
heroContent.append(para);

const button = document.createElement('a')
button.className = 'btn';
button.textContent = 'Explore Our Menu';
heroContent.append(button);

const footer = document.createElement('footer');
footer.className = 'footer';
document.body.append(footer);

const footerPara = document.createElement('p');
footerPara.textContent = '© 2024 Coffee Shop. All rights reserved.';
footer.append(footerPara);