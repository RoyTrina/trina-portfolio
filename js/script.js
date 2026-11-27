// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const targetID = this.getAttribute('href');

        if (targetID === '#') {
            return;
        }

        const target = document.querySelector(targetID);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Back to the Top button

const backToTopButton = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});

backToTopButton.addEventListener('click', function () {
    window.scrollTo({
        top: 0, behavior: 'smooth'
    });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active state from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active state to the clicked button
        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            if (filter === "all" || card.dataset.category.includes(filter)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });
    });
});

// Contact form success message
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        formStatus.textContent = "Sending your message...";
        formStatus.className = "form-status";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent = "Thank you! Your message has been sent successfully.";
                formStatus.classList.add("success");
                contactForm.reset();
            } else {
                formStatus.textContent = "Sorry, something went wrong. Please try again.";
                formStatus.classList.add("error");
            }
        } catch (error) {
            formStatus.textContent = "Sorry, something went wrong. Please try again.";
            formStatus.classList.add("error");
        }
    })
}
