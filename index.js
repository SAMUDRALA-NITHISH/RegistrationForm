// Select the form
const form = document.getElementById("registrationForm");

// Add submit event listener
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission

    // Clear previous error messages
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("dobError").textContent = "";
    document.getElementById("passwordError").textContent = "";

    let isValid = true;

    // Name validation
    const name = document.getElementById("name").value.trim();
    if (name.length < 3) {
        document.getElementById("nameError").textContent = "Name must be at least 3 characters.";
        isValid = false;
    }

    // Email validation
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").textContent = "Enter a valid email.";
        isValid = false;
    }

    // Date of Birth validation
    const dob = document.getElementById("dob").value;
    if (dob === "") {
        document.getElementById("dobError").textContent = "Please select your date of birth.";
        isValid = false;
    }

    // Password validation
    const password = document.getElementById("password").value;
    if (password.length < 6) {
        document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    // If all inputs are valid
    if (isValid) {
        alert("Registration Successful!");
        form.reset();
    }
});