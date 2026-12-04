const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formStatus = document.querySelector("#form-status");

function showError(input, errorElement, message) {
    input.classList.add("form-invalid");
    input.classList.remove("form-valid");
    errorElement.textContent = message;
}

function showValid(input, errorElement) {
    input.classList.remove("form-invalid");
    input.classList.add("form-valid");
    errorElement.textContent = "";
}

function validateName() {
    const name = nameInput.value.trim();

    if (name === "") {
        showError(nameInput, nameError, "Name is required.");
        return false;
    }

    showValid(nameInput, nameError);
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();

    if (email === "") {
        showError(emailInput, emailError, "Email is required.");
        return false;
    }

    if (!emailInput.validity.valid) {
        showError(emailInput, emailError, "Please enter a valid email.");
        return false;
    }

    showValid(emailInput, emailError);
    return true;
}

function validateMessage() {
    const message = messageInput.value.trim();

    if (message === "") {
        showError(messageInput, messageError, "Message is required.");
        return false;
    }

    showValid(messageInput, messageError);
    return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameValid = validateName();
    const emailValid = validateEmail();
    const messageValid = validateMessage();

    if (!nameValid || !emailValid || !messageValid) {
        formStatus.textContent = "Please correct the errors above.";
        formStatus.className = "form-error";
        return;
    }

    formStatus.textContent = "Sending...";
    formStatus.className = "";

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(
            "https://formspree.io/f/mbgyreod",
            {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            }
        );

        if (response.ok) {
            formStatus.textContent =
                "Message sent successfully!";
            formStatus.className = "form-success";
            contactForm.reset();

            nameInput.classList.remove("form-valid");
            emailInput.classList.remove("form-valid");
            messageInput.classList.remove("form-valid");
        } else {
            formStatus.textContent =
                "Something went wrong. Please try again.";
            formStatus.className = "form-error";
        }
    } catch (error) {
        formStatus.textContent =
            "Unable to send your message. Please try again.";
        formStatus.className = "form-error";
    }
});
