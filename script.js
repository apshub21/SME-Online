document.querySelectorAll(".nav-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".nav").classList.toggle("open");
  });
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav").classList.remove("open");
  });
});

document.querySelectorAll(".form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you. This prototype form can be connected to email, WhatsApp or Google Forms later.");
  });
});
