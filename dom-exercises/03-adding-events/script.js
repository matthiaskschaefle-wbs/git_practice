// Write your solution here
// Array of 10 random tasks as strings
const tasks = [
  'Complete the project',
  'Attend the meeting',
  'Write a report',
  'Review the code',
  'Fix the bugs',
  'Update the documentation',
  'Plan the next sprint',
  'Conduct user testing',
  'Optimize the performance',
  'Design',
];

const consoleButton = document.querySelector("#console-btn");

consoleButton.addEventListener("click", function () {
  console.log("Button Clicked!");
});

const logToConsole = document.querySelector('#alert-btn');

logToConsole.addEventListener('click', function () {
  alert("Console Logged.");
});

const addButton = document.querySelector("#add-item-btn");   
const itemList = document.querySelector("#item-list");

addButton.addEventListener("click", function () {             
  const randomIndex = Math.floor(Math.random() * tasks.length);
  const randomTask = tasks[randomIndex];

  const numberPicker = document.createElement("li");
  numberPicker.textContent = randomTask;
  itemList.append(numberPicker);

  itemList.scrollTop = itemList.scrollHeight;                  
});                                                            