# Training Academy — Interactive Booking and Budget Planner

## 1. Project Overview

Training Academy is an interactive web-based course booking and budget planning system developed using HTML, CSS, and JavaScript. This project is an extension of the previous Training Academy website developed in Assignment 2.

The main purpose of this project is to allow users to explore available training courses, select courses, calculate their booking costs, check their budgets, and complete a registration form.

## 2. Project Features

The project contains three main pages:

### Home Page
- Introduces the Training Academy.
- Displays information about available courses.
- Provides navigation to other pages.

### Booking Planner
- Displays available courses.
- Allows users to search courses by name.
- Provides category-based filtering.
- Allows users to add, increase, decrease, and remove selected courses.
- Automatically calculates the subtotal, discount, service charge, and grand total.
- Allows users to enter a budget and check whether their selection is affordable.

### Registration Page
- Collects user information through a registration form.
- Validates required fields.
- Checks password length, age, and registration date.
- Displays a successful registration confirmation after submission.

## 3. Technologies Used

- **HTML5:** Used to create the structure of the website.
- **CSS3:** Used for styling and responsive layouts.
- **JavaScript:** Used for application logic and calculations.
- **DOM Manipulation:** Used to dynamically update page content.
- **VS Code:** Used as the development environment.
- **Live Server:** Used to run and test the website locally.

## 4. Business Rules

The project implements the following personalized business rules:

- A 14% discount is applied when at least three distinct courses are selected.
- A fixed service charge of PKR 280 is added to the booking.
- Maximum quantity is limited to 11 or the available course capacity, whichever is smaller.
- The budget checker compares the grand total with the user's entered budget.
- Users must be between 16 and 100 years old to register.

## 5. JavaScript Concepts

The project uses variables, conditional statements, loops, functions, arrays, objects, array methods, event listeners, DOM selection, mathematical calculations, date handling, and error handling.

These concepts are used to make the booking planner interactive and functional.

## 6. Testing and Validation

The Home, Booking Planner, and Registration pages were tested in the browser. Course searching, category filtering, quantity management, quotation calculations, budget checking, and registration validation were tested.

All three HTML files were checked using the W3C HTML Validator and returned no errors or warnings. Responsive layouts were also checked using desktop, tablet, and iPhone views.

## 7. Project Files

- `index.html` — Home page
- `planner.html` — Booking planner
- `registration.html` — Registration page
- `style.css` — Website styling
- `data.js` — Course records
- `planner.js` — Booking planner functionality
- `registration.js` — Registration validation
- `loop-practice.js` — JavaScript loop exercises
- `screenshots/` — Project testing screenshots

## 8. AI Assistance Declaration

AI assistance was used for guidance, understanding JavaScript concepts, debugging, improving code structure, and preparing project documentation. The website was tested locally during development.

## 9. Running the Project

Open the project folder in Visual Studio Code and run `index.html` using the Live Server extension to explore the website.