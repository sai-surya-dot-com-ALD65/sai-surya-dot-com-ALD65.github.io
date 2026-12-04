const button = document.getElementById("greet-btn");
const statusText = document.getElementById("status-text");

button.addEventListener("click", () => {
  statusText.textContent = "ALD-65 initialized! Ready for commands.";
  statusText.style.color = "#3fb950";
  button.textContent = "Active";
});

