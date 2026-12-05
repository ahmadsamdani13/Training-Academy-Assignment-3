# Testing Report — Training Academy

## Test Cases

| No. | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| 1 | Open Home Page | Home page loads correctly | Loaded correctly | Pass |
| 2 | Navigate to Booking Planner | Planner page opens | Opened correctly | Pass |
| 3 | Navigate to Registration | Registration page opens | Opened correctly | Pass |
| 4 | Search for a course | Matching course appears | Matching course appeared | Pass |
| 5 | Filter by category | Only selected category appears | Filter worked correctly | Pass |
| 6 | Add a course | Course appears in selected list | Course added successfully | Pass |
| 7 | Increase course quantity | Quantity and subtotal update | Updated correctly | Pass |
| 8 | Decrease course quantity | Quantity and subtotal decrease | Updated correctly | Pass |
| 9 | Remove a course | Course disappears from selected list | Removed successfully | Pass |
| 10 | Select three distinct courses | 14% discount is applied | Discount applied correctly | Pass |
| 11 | Check budget | Correct budget message appears | Budget message displayed correctly | Pass |
| 12 | Submit empty registration form | Required field validation appears | Validation appeared | Pass |
| 13 | Submit valid registration form | Success confirmation appears | Success popup appeared | Pass |
| 14 | Select a past registration date | Past date is rejected | Past date was blocked | Pass |
| 15 | Validate HTML files | No HTML errors or warnings | No errors or warnings found | Pass |
| 16 | Test responsive layouts | Pages fit different screen sizes | Mobile, tablet, and desktop layouts worked | Pass |
| 17 | Register with age 15 | Registration is rejected | Age validation message displayed | Pass |
| 18 | Register with age 16 | Registration is accepted | Registration submitted successfully | Pass |

## Manual Quotation Calculations

### Test 1: Three Distinct Courses

- Subtotal = PKR 18,000
- Discount = 18,000 × 14% = PKR 2,520
- Service Charge = PKR 280
- Grand Total = 18,000 - 2,520 + 280
- **Final Total = PKR 15,760**

### Test 2: Four Distinct Courses

**Selected Courses:**
- Python Programming = PKR 5,000
- Web Development = PKR 7,000
- C++ Programming = PKR 4,500
- Graphic Designing = PKR 6,000

**Manual Calculation:**
- Subtotal = 5,000 + 7,000 + 4,500 + 6,000 = PKR 22,500
- Discount = 22,500 × 14% = PKR 3,150
- Service Charge = PKR 280
- Grand Total = 22,500 - 3,150 + 280
- **Final Total = PKR 19,630**

**Actual Result:** The planner displayed PKR 19,630.

**Status:** Pass

## Budget Test

- Grand Total = PKR 15,760
- User Budget = PKR 10,000
- Budget Shortfall = 15,760 - 10,000
- **Shortfall = PKR 5,760**

The planner displayed the correct budget shortfall message.

## Browser and Responsive Testing

- Tested the website using a desktop browser.
- Checked Home, Booking Planner, and Registration pages.
- Tested responsive layouts using iPhone and tablet device views.
- No project-related JavaScript console errors were found after removing problematic browser extensions.

## HTML Validation

All three HTML files were checked using the W3C HTML Validator:

- index.html — No errors or warnings.
- planner.html — No errors or warnings.
- registration.html — No errors or warnings.