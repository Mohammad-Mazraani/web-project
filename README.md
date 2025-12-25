# World Monuments Tour Website
This project is a multi-page, responsive website showcasing famous world monuments. It demonstrates core web technologies include HTML, CSS, and JavaScript.

## Summary of Features:

*   Responsive Design: The layout adapts seamlessly to desktops (3-column gallery), tablets (2-column), and mobile devices (stacked layout) using CSS Grid and Flexbox.
*   Custom Theme: A sophisticated "Gold & Charcoal" color palette provides a premium, modern aesthetic without relying on external frameworks.
*   Semantic HTML: Proper use of HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) ensures accessibility.
*   Interactive Gallery: A grid of monument cards that link to detailed individual pages.
*   Detail Pages: Dedicated pages for 6 major monuments with a split-layout design (content on left, quick facts on right).
*   Feedback Form: A functional feedback page with client-side validation.

## JavaScript Explanation:

The project uses a single JavaScript file (`js/main.js`) to handle interactivity:

1.  Active Navigation Highlighting: 
    *   The script automatically detects the current page URL.
    *   It adds an `.active` class to the corresponding link in the navigation menu, giving users visual context of their location.

2.  Form Validation:
    *   Validation logic is applied to the Feedback form (`feedback.html`).
    *   Name: Checks if the field is not empty.
    *   Email: Validates the format using a regular expression (Regex).
    *   Message: Ensures the message is at least 10 characters long.
    *   Error Handling: Displays specific error messages next to invalid fields and prevents form submission until all errors are resolved.
    *   Data Persistence: On successful submission, data is saved to the browser's `localStorage` to simulate a backend submission.

## Known Bugs:

*   Image Placeholders: If the image files (e.g., `monument1.jpg`, `monument2.jpg`) are missing from the `images/` directory, the browser will display the `alt` text with a grey background. Ensure all images are placed correctly.
*   Browser Compatibility: The site uses modern CSS features (Grid, Flexbox). It functions best in modern browsers (Chrome, Firefox, Edge, Safari). Internet Explorer support is not guaranteed.

## How to Run the Site:

1.  Download/Clone: Download the project folder to your local machine.
2.  Check Images: Ensure you have the required image files in the `images/` folder:
    *   `monument1.jpg`
    *   `monument2.jpg`
    *   `monument3.jpg`
    *   `monument4.jpg`
    *   `monument5.jpg`
    *   `monument6.jpg`
3.  Open: Locate the `index.html` file in the root directory.
4.  Run: Double-click `index.html` to open it in your default web browser. No server installation is required.
