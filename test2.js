const fortunes = [
  "You will dream in JavaScript tonight.",
  "Your code will compile on the first try tomorrow.",
  "A missing semicolon will ruin your weekend.",
  "You will discover a new framework that changes everything.",
  "A bug you have been fighting will suddenly make sense.",
  "Someone will ask you to fix their printer because you write code."
];

const button = document.getElementById('fortuneBtn');
const display = document.getElementById('fortuneDisplay');

button.addEventListener('click', () => {
  // Generate a random integer between 0 and the length of the array
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  
  display.textContent = fortunes[randomIndex];
});