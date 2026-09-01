const rocket = document.getElementById('rocket');
const launchBtn = document.getElementById('launchBtn');

launchBtn.addEventListener('click', () => {
  // Adds the CSS class that forces the rocket to move up off the screen
  rocket.classList.add('fly-away');
  
  // Optional: Disable the button after launching
  launchBtn.disabled = true;
  launchBtn.style.cursor = 'not-allowed';
  launchBtn.style.opacity = '0.5';
});