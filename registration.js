
// Training Academy - Registration Form

const registrationForm = document.getElementById("registration-form");
const formMessage = document.getElementById("form-message");

// Set today's date as the minimum registration date
const dateInput = document.getElementById("date");
const today = new Date();
const todayString = today.toISOString().split("T")[0];

dateInput.min = todayString;

// Validate registration form
function validateRegistration(name, age, selectedDate) {
    if (name.trim().length < 3) {
        throw new Error("Name must contain at least 3 characters.");
    }

    if (age < 16 || age > 100) {
        throw new Error("Age must be between 16 and 100.");
    }

    if (selectedDate < todayString) {
        throw new Error("Please select today or a future date.");
    }

    return true;
}

// Handle form submission
registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        const fullName = document.getElementById("fullname").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const age = Number(document.getElementById("age").value);
        const selectedDate = dateInput.value;
        const course = document.getElementById("course").value;

        const studyMode = document.querySelector(
            'input[name="study_mode"]:checked'
        ).value;

        const interests = document.querySelectorAll(
            'input[name="interests"]:checked'
        );

        const selectedInterests = [];

        interests.forEach(function(item) {
            selectedInterests.push(item.value);
        });

        validateRegistration(fullName, age, selectedDate);

        if (password.length < 6) {
            throw new Error("Password must contain at least 6 characters.");
        }

        // Display successful registration
        formMessage.textContent =
            "Registration successful! Thank you, " + fullName +
            ". Your course is " + course +
            ". Study mode: " + studyMode +
            ". Preferred date: " + selectedDate + ".";

        console.log("Registration Details:", {
            fullName: fullName,
            email: email,
            age: age,
            course: course,
            studyMode: studyMode,
            interests: selectedInterests,
            date: selectedDate
        });

        alert("Your registration request has been submitted successfully!");

        registrationForm.reset();
        dateInput.min = todayString;

    } catch (error) {
        formMessage.textContent = error.message;
        alert(error.message);
    }
});
