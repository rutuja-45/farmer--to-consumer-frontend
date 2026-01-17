document
  .getElementById("registrationForm")
  .addEventListener("submit", function (event) {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      event.preventDefault(); // Prevent form submission
      document.getElementById("error").style.display = "block";
      document.getElementById("popup").style.display = "none";
    } else {
      document.getElementById("error").style.display = "none";
    }
  });
