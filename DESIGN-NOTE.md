# Design Note — Training Academy Booking Planner

## 1. Project Purpose
The purpose of this project is to develop an interactive booking and budget planner for a Training Academy using JavaScript and the DOM.

Users can browse courses, search and filter courses, select multiple courses, adjust quantities, calculate the total cost, and check whether their selection fits their budget.

## 2. Page Layout

- **Home Page:** Introduces the Training Academy and displays course information.
- **Booking Planner:** Displays courses, search and category filters, selected courses, and quotation details.
- **Registration Page:** Collects user information and validates the registration form.

## 3. Business Rules

- A 14% discount is applied when at least three distinct courses are selected.
- A service charge of PKR 280 is added to the quotation.
- Maximum quantity is 11 or the available course capacity, whichever is smaller.
- Users must be between 16 and 100 years old to register.

## 4. Basic Planner Sketch

```text
--------------------------------
       TRAINING ACADEMY
--------------------------------
 Search Courses: [__________]
 Category:       [__________]

 Available Courses
 [Course 1] [Add]
 [Course 2] [Add]
 [Course 3] [Add]

 Selected Courses
 Course | Quantity | Remove

 Subtotal:       PKR
 Discount:       PKR
 Service Charge: PKR
 Grand Total:    PKR

 Budget: [________]
 [Check Budget]
--------------------------------
```

## 5. Basic Pseudocode

1. Load course records from data.js.
2. Display all available courses.
3. Allow users to search and filter courses.
4. Add selected courses to the booking list.
5. Allow users to increase, decrease, or remove quantities.
6. Calculate subtotal, discount, service charge, and grand total.
7. Compare the grand total with the user's budget.
8. Allow users to continue to the registration page.
9. Validate registration details before submission.