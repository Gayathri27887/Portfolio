
/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

});


/* CLOSE MENU AFTER CLICKING */

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

    });

});


/* WELCOME MESSAGE */

window.addEventListener("load", function() {

    console.log("Welcome to Gayathri's Portfolio!");

});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        const successMessage =
            document.getElementById("successMessage");

        let isValid = true;

        // Clear previous errors

        document.querySelectorAll(".input-box").forEach(box => {
            box.classList.remove("invalid");
            box.querySelector(".error").textContent = "";
        });

        successMessage.textContent = "";

        // Error function

        function showError(input, text) {

            const box = input.closest(".input-box");

            box.classList.add("invalid");

            box.querySelector(".error").textContent = text;

            isValid = false;
        }

        // NAME VALIDATION

        if (name.value.trim().length < 3) {
            showError(name, "Please enter at least 3 characters.");
        }

        // EMAIL VALIDATION

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showError(email, "Please enter a valid email address.");
        }

        // SUBJECT VALIDATION

        if (subject.value.trim().length < 3) {
            showError(subject, "Please enter a valid subject.");
        }

        // MESSAGE VALIDATION

        if (message.value.trim().length < 10) {
            showError(message, "Message must contain at least 10 characters.");
        }

        // SUCCESS MESSAGE

        if (isValid) {

            successMessage.textContent =
                "✓ Form validated successfully! Thank you for contacting me.";

            contactForm.reset();
        }

    });


    // RESET FORM

    contactForm.addEventListener("reset", function() {

        setTimeout(() => {

            document.querySelectorAll(".input-box").forEach(box => {

                box.classList.remove("invalid");

                box.querySelector(".error").textContent = "";

            });

            document.getElementById("successMessage").textContent = "";

        }, 0);

    });

}
