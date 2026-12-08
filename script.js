
// FAQ Accordion Functionality

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;
        const icon = question.querySelector("span");

        // Close other open questions
        questions.forEach(otherQuestion => {

            if (otherQuestion !== question) {

                otherQuestion.nextElementSibling.style.maxHeight = null;

                otherQuestion.querySelector("span").textContent = "+";

                otherQuestion.setAttribute("aria-expanded", "false");
            }

        });

        // Toggle selected question
        if (answer.style.maxHeight) {

            answer.style.maxHeight = null;
            icon.textContent = "+";
            question.setAttribute("aria-expanded", "false");

        } else {

            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.textContent = "−";
            question.setAttribute("aria-expanded", "true");

        }

    });

});


// Mobile Navigation

function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}
