// Smooth scroll when clicking Hire Me button
document.querySelector(".hire-btn").addEventListener("click", function(e) {
  e.preventDefault();
  document.querySelector("#hire-me").scrollIntoView({ behavior: "smooth" });
});

// Form validation
document.getElementById("hireForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMessage = document.getElementById("formMessage");

  if (name.length < 3) {
    formMessage.textContent = "Name must be at least 3 characters.";
    formMessage.style.color = "red";
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    formMessage.textContent = "Please enter a valid email.";
    formMessage.style.color = "red";
    return;
  }
  if (message.length < 5) {
    formMessage.textContent = "Message must be at least 5 characters.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "Message sent successfully!";
  formMessage.style.color = "green";
  document.getElementById("hireForm").reset();
});
