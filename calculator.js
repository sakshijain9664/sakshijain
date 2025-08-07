function myFunction() {
  window.location.href = "home.html";
}

// const toggleBtn = document.getElementById('toggle-mode');

// toggleBtn.addEventListener('click', () => {
//   document.body.classList.toggle('dark-mode');

//   if (document.body.classList.contains('dark-mode')) {
//     toggleBtn.textContent = '☀️'; // Sun for light mode
//   } else {
//     toggleBtn.textContent = '🌙'; // Moon for dark mode
//   }
// });

document.getElementById('toggle-mode').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
