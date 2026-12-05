
//                             Training Academy - Booking Planner

const MAX_QUANTITY = 2 + 9;
const DISCOUNT_RATE = 5 + 9;
const SERVICE_CHARGE = 100 + (20 * 9);

let selectedCourses = [];
let currentCategory = "All";
let searchText = "";

// Display all courses
function displayCourses(courseArray) {
    const courseList = document.getElementById("course-list");

    courseList.innerHTML = "";

    for (let i = 0; i < courseArray.length; i++) {
        const course = courseArray[i];

        const courseCard = document.createElement("div");

        courseCard.innerHTML = `
            <h3>${course.name}</h3>
            <p>Category: ${course.category}</p>
            <p>Price: PKR ${course.price}</p>
            <p>Available Seats: ${course.capacity}</p>
            <p>${course.description}</p>
            <button class="add-course" data-id="${course.id}">
                Add Course
            </button>
        `;

        courseList.appendChild(courseCard);
    }

    if (courseArray.length === 0) {
        courseList.textContent = "No courses found.";
    }
}

// Search and filter courses
function filterCourses() {
    let filteredCourses = courses.filter(function(course) {
        const matchesCategory =
            currentCategory === "All" ||
            course.category === currentCategory;

        const matchesSearch =
            course.name.toLowerCase().includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    displayCourses(filteredCourses);
}

// Add a course to selection
function addCourse(courseId) {
    try {
        const course = courses.find(function(item) {
            return item.id === courseId;
        });

        if (!course) {
            throw new Error("Course not found.");
        }

        const existingCourse = selectedCourses.find(function(item) {
            return item.id === courseId;
        });

        if (existingCourse) {
            if (existingCourse.quantity >= Math.min(course.capacity, MAX_QUANTITY)) {
                throw new Error("Maximum quantity reached for this course.");
            }

            existingCourse.quantity++;
        } else {
            selectedCourses.push({
                id: course.id,
                name: course.name,
                price: course.price,
                capacity: course.capacity,
                quantity: 1
            });
        }

        displaySelectedCourses();
        calculateQuotation();

    } catch (error) {
        alert(error.message);
    }
}

// Display selected courses
function displaySelectedCourses() {
    const selectedArea = document.getElementById("selected-courses");

    selectedArea.innerHTML = "";

    if (selectedCourses.length === 0) {
        selectedArea.textContent = "No courses selected yet.";
        return;
    }

    for (let i = 0; i < selectedCourses.length; i++) {
        const item = selectedCourses[i];

        const itemDiv = document.createElement("div");

        itemDiv.innerHTML = `
            <p>
                <strong>${item.name}</strong>
                - PKR ${item.price}
            </p>

            <p>Quantity: ${item.quantity}</p>

            <button class="increase-course" data-id="${item.id}">
                +
            </button>

            <button class="decrease-course" data-id="${item.id}">
                -
            </button>

            <button class="remove-course" data-id="${item.id}">
                Remove
            </button>
        `;

        selectedArea.appendChild(itemDiv);
    }
}

// Update course quantity
function updateQuantity(courseId, change) {
    try {
        const item = selectedCourses.find(function(course) {
            return course.id === courseId;
        });

        if (!item) {
            throw new Error("Selected course not found.");
        }

        const maximum = Math.min(item.capacity, MAX_QUANTITY);

        if (change > 0 && item.quantity >= maximum) {
            throw new Error("Maximum quantity reached.");
        }

        item.quantity += change;

        if (item.quantity <= 0) {
            const index = selectedCourses.findIndex(function(course) {
                return course.id === courseId;
            });

            selectedCourses.splice(index, 1);
        }

        displaySelectedCourses();
        calculateQuotation();

    } catch (error) {
        alert(error.message);
    }
}

// Remove a course
function removeCourse(courseId) {
    const index = selectedCourses.findIndex(function(course) {
        return course.id === courseId;
    });

    if (index !== -1) {
        selectedCourses.splice(index, 1);
    }

    displaySelectedCourses();
    calculateQuotation();
}

// Calculate quotation
function calculateQuotation() {
    let subtotal = 0;

    for (let i = 0; i < selectedCourses.length; i++) {
        subtotal += selectedCourses[i].price *
                    selectedCourses[i].quantity;
    }

    let discount = 0;

    if (selectedCourses.length >= 3) {
        discount = subtotal * DISCOUNT_RATE / 100;
    }

    let serviceCharge = selectedCourses.length > 0
        ? SERVICE_CHARGE
        : 0;

    let grandTotal = Math.round(
        subtotal - discount + serviceCharge
    );

    document.getElementById("subtotal").textContent =
        subtotal.toLocaleString();

    document.getElementById("discount").textContent =
        Math.round(discount).toLocaleString();

    document.getElementById("service-charge").textContent =
        serviceCharge.toLocaleString();

    document.getElementById("grand-total").textContent =
        grandTotal.toLocaleString();

    console.log("Quotation calculated on:", new Date().toLocaleString());
    console.log("Grand Total:", grandTotal);

    return grandTotal;
}

// Check customer's budget
function checkBudget() {
    const budget = Number(document.getElementById("budget-input").value);
    const total = calculateQuotation();
    const message = document.getElementById("budget-message");

    if (budget <= 0 || !Number.isFinite(budget)) {
        message.textContent = "Please enter a valid budget.";
    } else if (total <= budget) {
        message.textContent = "Good news! Your selected courses are within your budget.";
    } else {
        message.textContent =
            "Your budget is short by PKR " +
            (total - budget).toLocaleString();
    }
}

// Add course button events
document.getElementById("course-list").addEventListener("click", function(event) {
    if (event.target.classList.contains("add-course")) {
        addCourse(Number(event.target.dataset.id));
    }
});

// Selected course button events
document.getElementById("selected-courses").addEventListener("click", function(event) {
    const courseId = Number(event.target.dataset.id);

    if (event.target.classList.contains("increase-course")) {
        updateQuantity(courseId, 1);
    }

    if (event.target.classList.contains("decrease-course")) {
        updateQuantity(courseId, -1);
    }

    if (event.target.classList.contains("remove-course")) {
        removeCourse(courseId);
    }
});

// Search event
document.getElementById("search-input").addEventListener("input", function(event) {
    searchText = event.target.value;
    filterCourses();
});

// Category filter event
document.getElementById("category-filter").addEventListener("change", function(event) {
    currentCategory = event.target.value;
    filterCourses();
});

// Budget button event
document.getElementById("budget-check").addEventListener("click", checkBudget);

// Continue to registration
document.getElementById("continue-registration").addEventListener("click", function() {
    if (selectedCourses.length === 0) {
        alert("Please select at least one course first.");
        return;
    }

    window.location.href = "registration.html";
});

// Initial display
filterCourses();
displaySelectedCourses();
calculateQuotation();
