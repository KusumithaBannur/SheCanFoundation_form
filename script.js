const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event){

  event.preventDefault();

  successMessage.textContent = "Form Submitted Successfully!";

  form.reset();

});