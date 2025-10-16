// Home page forms functionality
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm")
  const signupForm = document.getElementById("signupForm")
  const contactForm = document.getElementById("contactForm")

  // Function to show subjects
  function showSubjects() {
    document.getElementById("loginCard").classList.add("hidden")
    document.getElementById("subjectsCard").classList.remove("hidden")
  }

  // Handle login form submission
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const email = document.getElementById("email").value
      const password = document.getElementById("password").value
      const remember = document.getElementById("remember").checked

      // Simple validation
      if (!email || !password) {
        showMessage("Please fill in all fields", "error")
        return
      }

      // Simulate login process
      showLoading("login", "Signing in...")

      setTimeout(() => {
        hideLoading("login")
        // Store user session (in real app, this would be handled by backend)
        localStorage.setItem("userEmail", email)
        if (remember) {
          localStorage.setItem("rememberUser", "true")
        }

        showMessage("Login successful! Welcome back.", "success")

        // Hide login section and show subjects
        setTimeout(() => {
          showSubjects()
        }, 1500)
      }, 1500)
    })
  }

  // Handle signup form submission
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const fullName = document.getElementById("fullName").value
      const email = document.getElementById("signupEmail").value
      const password = document.getElementById("signupPassword").value
      const confirmPassword = document.getElementById("confirmPassword").value
      const terms = document.getElementById("terms").checked

      // Validation
      if (!fullName || !email || !password || !confirmPassword) {
        showMessage("Please fill in all fields", "error")
        return
      }

      if (password !== confirmPassword) {
        showMessage("Passwords do not match", "error")
        return
      }

      if (password.length < 6) {
        showMessage("Password must be at least 6 characters long", "error")
        return
      }

      if (!terms) {
        showMessage("Please accept the terms and conditions", "error")
        return
      }

      // Simulate signup process
      showLoading("signup", "Creating account...")

      setTimeout(() => {
        hideLoading("signup")
        showMessage("Account created successfully! Please sign in.", "success")
        showLogin()
      }, 2000)
    })
  }

  // Handle contact form submission
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form data
      const formData = new FormData(contactForm)
      const firstName = formData.get("firstName")
      const lastName = formData.get("lastName")
      const email = formData.get("email")
      const phone = formData.get("phone")
      const subject = formData.get("subject")
      const message = formData.get("message")
      const newsletter = formData.get("newsletter")

      // Validation
      if (!firstName || !lastName || !email || !subject || !message) {
        showMessage("Please fill in all required fields", "error")
        return
      }

      if (!isValidEmail(email)) {
        showMessage("Please enter a valid email address", "error")
        return
      }

      if (message.length < 10) {
        showMessage("Please provide a more detailed message (at least 10 characters)", "error")
        return
      }

      // Show loading state
      showContactLoading()

      // Simulate form submission
      setTimeout(() => {
        hideContactLoading()

        // Show success message
        showContactSuccess()

        // Reset form
        contactForm.reset()

        // If newsletter subscription is checked
        if (newsletter) {
          setTimeout(() => {
            showMessage("You have also been subscribed to our newsletter!", "success")
          }, 1000)
        }
      }, 2000)
    })
  }

  // Check if user is remembered
  if (localStorage.getItem("rememberUser") === "true") {
    const email = localStorage.getItem("userEmail")
    if (email && document.getElementById("email")) {
      document.getElementById("email").value = email
      document.getElementById("remember").checked = true
    }
  }

  // Add real-time validation
  addRealTimeValidation()

  // Google login button
  const googleBtn = document.querySelector(".google-btn")
  if (googleBtn) {
    googleBtn.addEventListener("click", () => {
      showMessage("Google login would be implemented here with OAuth", "info")
    })
  }
})

// Show signup form
function showSignup() {
  document.getElementById("loginCard").classList.add("hidden")
  document.getElementById("signupCard").classList.remove("hidden")
}

// Show login form
function showLogin() {
  document.getElementById("signupCard").classList.add("hidden")
  document.getElementById("loginCard").classList.remove("hidden")
}

// Loading functionality
function showLoading(type, message) {
  const btn =
    type === "login"
      ? document.querySelector("#loginCard .login-btn")
      : document.querySelector("#signupCard .login-btn")

  if (btn) {
    btn.disabled = true
    btn.textContent = message
    btn.style.background = "#bdc3c7"
  }
}

function hideLoading(type) {
  const btn =
    type === "login"
      ? document.querySelector("#loginCard .login-btn")
      : document.querySelector("#signupCard .login-btn")

  if (btn) {
    btn.disabled = false
    btn.textContent = type === "login" ? "Sign In" : "Create Account"
    btn.style.background = "#3498db"
  }
}

// Contact form loading
function showContactLoading() {
  const submitBtn = document.querySelector(".contact-btn")
  if (submitBtn) {
    submitBtn.disabled = true
    submitBtn.textContent = "Sending Message..."
    submitBtn.style.background = "#bdc3c7"
  }
}

function hideContactLoading() {
  const submitBtn = document.querySelector(".contact-btn")
  if (submitBtn) {
    submitBtn.disabled = false
    submitBtn.textContent = "Send Message"
    submitBtn.style.background = "#3498db"
  }
}

// Show contact success message
function showContactSuccess() {
  const successDiv = document.createElement("div")
  successDiv.className = "success-message"
  successDiv.innerHTML = `
    <div style="
      background: #27ae60;
      color: white;
      padding: 1rem 2rem;
      border-radius: 8px;
      margin: 1rem 0;
      text-align: center;
      animation: slideIn 0.5s ease-out;
    ">
      <h4>✅ Message Sent Successfully!</h4>
      <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
    </div>
  `

  const form = document.querySelector(".contact-form")
  form.parentNode.insertBefore(successDiv, form)

  setTimeout(() => {
    successDiv.remove()
  }, 5000)
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Show message function
function showMessage(message, type) {
  const messageDiv = document.createElement("div")
  messageDiv.className = `message ${type}`

  const colors = {
    success: "#27ae60",
    error: "#e74c3c",
    info: "#3498db",
  }

  messageDiv.innerHTML = `
    <div style="
      background: ${colors[type]};
      color: white;
      padding: 1rem 2rem;
      border-radius: 8px;
      margin: 1rem 0;
      text-align: center;
      position: fixed;
      top: 100px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10000;
      animation: slideDown 0.5s ease-out;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    ">
      ${message}
    </div>
  `

  document.body.appendChild(messageDiv)

  setTimeout(() => {
    messageDiv.remove()
  }, 4000)
}

// Add real-time validation
function addRealTimeValidation() {
  const emailInputs = document.querySelectorAll('input[type="email"]')
  const messageInput = document.getElementById("message")

  emailInputs.forEach((input) => {
    input.addEventListener("blur", function () {
      if (this.value && !isValidEmail(this.value)) {
        this.style.borderColor = "#e74c3c"
        showFieldError(this, "Please enter a valid email address")
      } else {
        this.style.borderColor = "#ddd"
        hideFieldError(this)
      }
    })
  })

  if (messageInput) {
    messageInput.addEventListener("input", function () {
      const charCount = this.value.length
      const minChars = 10

      let counter = this.parentNode.querySelector(".char-counter")
      if (!counter) {
        counter = document.createElement("div")
        counter.className = "char-counter"
        counter.style.cssText = "font-size: 0.8rem; color: #666; margin-top: 0.25rem;"
        this.parentNode.appendChild(counter)
      }

      counter.textContent = `${charCount} characters (minimum ${minChars})`

      if (charCount < minChars && charCount > 0) {
        counter.style.color = "#e74c3c"
        this.style.borderColor = "#e74c3c"
      } else {
        counter.style.color = "#666"
        this.style.borderColor = "#ddd"
      }
    })
  }
}

// Show/hide field errors
function showFieldError(field, message) {
  hideFieldError(field)
  const errorDiv = document.createElement("div")
  errorDiv.className = "field-error"
  errorDiv.style.cssText = "color: #e74c3c; font-size: 0.8rem; margin-top: 0.25rem;"
  errorDiv.textContent = message
  field.parentNode.appendChild(errorDiv)
}

function hideFieldError(field) {
  const existingError = field.parentNode.querySelector(".field-error")
  if (existingError) {
    existingError.remove()
  }
}

// Add CSS animations
const style = document.createElement("style")
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
`
document.head.appendChild(style)
