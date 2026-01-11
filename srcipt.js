const button = document.getElementById("continueBtn");
const nameInput = document.getElementById("name");

button.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (name === "") {
    alert("Please enter your name");
    return;
  }

  // Store name (optional)
  localStorage.setItem("userName", name);

  // Example next step
  alert(`Welcome, ${name}! Proceeding to next step...`);

  // window.location.href = "dashboard.html";
});
