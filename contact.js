document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const firstName = formData.get("firstName");
            const lastName = formData.get("lastName");
            const email = formData.get("email");
            const subject = formData.get("subject");
            const message = formData.get("message");

            // Validation
            if (!firstName || !lastName || !email || !subject || !message) {
                alert("Please fill in all required fields");
                return;
            }

            if (!isValidEmail(email)) {
                alert("Please enter a valid email address");
                return;
            }

            if (message.length < 10) {
                alert("Please provide a more detailed message (at least 10 characters)");
                return;
            }

            // Show loading state
            showContactLoading();

            // Simulate processing (no email sending)
            setTimeout(() => {
                showSuccessMessage();
                contactForm.reset();
                // Reset character counter if present
                const counter = document.querySelector(".char-counter");
                if (counter) counter.remove();
                hideContactLoading();
            }, 1000); // Simulate 1-second delay
        });
    }

    // Add real-time validation
    addRealTimeValidation();
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show loading state
function showContactLoading() {
    const submitBtn = document.querySelector(".contact-btn");
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Processing...";
        submitBtn.style.background = "#bdc3c7";
    }
}

// Hide loading state
function hideContactLoading() {
    const submitBtn = document.querySelector(".contact-btn");
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
        submitBtn.style.background = "#3498db";
    }
}

// Show success message
function showSuccessMessage() {
    // Create success message element
    const successDiv = document.createElement("div");
    successDiv.className = "success-message";
    successDiv.innerHTML = `
        <div style="
            background: #90EE90; /* Light green color */
            color: #2c3e50;
            padding: 1rem 2rem;
            border-radius: 8px;
            margin: 1rem 0;
            text-align: center;
            animation: slideIn 0.5s ease-out;
        ">
            <h3>✅ Thank you for contacting us</h3>
            <p>We will get back to you soon.</p>
        </div>
    `;

    // Insert at the top of the contact-hero container
    const heroContainer = document.querySelector(".contact-hero .container");
    if (heroContainer) {
        heroContainer.prepend(successDiv);
    } else {
        // Fallback: insert before the form
        const form = document.querySelector(".contact-form");
        form.parentNode.insertBefore(successDiv, form);
    }

    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Add real-time validation
function addRealTimeValidation() {
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("message");

    if (emailInput) {
        emailInput.addEventListener("blur", function () {
            if (this.value && !isValidEmail(this.value)) {
                this.style.borderColor = "#e74c3c";
                showFieldError(this, "Please enter a valid email address");
            } else {
                this.style.borderColor = "#ddd";
                hideFieldError(this);
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener("input", function () {
            const charCount = this.value.length;
            const minChars = 10;

            // Show character count
            let counter = this.parentNode.querySelector(".char-counter");
            if (!counter) {
                counter = document.createElement("div");
                counter.className = "char-counter";
                counter.style.cssText = "font-size: 0.8rem; color: #666; margin-top: 0.25rem;";
                this.parentNode.appendChild(counter);
            }

            counter.textContent = `${charCount} characters (minimum ${minChars})`;

            if (charCount < minChars && charCount > 0) {
                counter.style.color = "#e74c3c";
                this.style.borderColor = "#e74c3c";
            } else {
                counter.style.color = "#666";
                this.style.borderColor = "#ddd";
            }
        });
    }
}

// Show field error
function showFieldError(field, message) {
    hideFieldError(field); // Remove existing error

    const errorDiv = document.createElement("div");
    errorDiv.className = "field-error";
    errorDiv.style.cssText = "color: #e74c3c; font-size: 0.8rem; margin-top: 0.25rem;";
    errorDiv.textContent = message;

    field.parentNode.appendChild(errorDiv);
}

// Hide field error
function hideFieldError(field) {
    const existingError = field.parentNode.querySelector(".field-error");
    if (existingError) {
        existingError.remove();
    }
}