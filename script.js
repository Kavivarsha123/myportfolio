
function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navLinks")
            .classList.remove("active");

    });

});


// Contact Form Validation

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (name.trim() === "" ||
            email.trim() === "" ||
            message.trim() === "") {

            document.getElementById("formMessage").innerText =
                "Please fill in all the fields.";

            return;

        }

        document.getElementById("formMessage").innerText =
            "Thank you, " + name +
            "! Your message has been validated.";

        document.getElementById("contactForm").reset();

    });
