// 🔹 TOGGLE MENU
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });
}

// 🔹 FORM VALIDATION
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMsg = document.getElementById("successMsg");

    // reset
    nameError.classList.add("hidden");
    emailError.classList.add("hidden");
    messageError.classList.add("hidden");
    successMsg.classList.add("hidden");

    let valid = true;

    if (name === "") {
      nameError.classList.remove("hidden");
      valid = false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      emailError.classList.remove("hidden");
      valid = false;
    }

    if (message === "") {
      messageError.classList.remove("hidden");
      valid = false;
    }

    if (valid) {
      successMsg.classList.remove("hidden");
      form.reset();
    }
  });
}