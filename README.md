# Accessible Payments Dashboard

## Project Overview
The Accessible Payments Dashboard is a multi-page, client-side web application designed to simulate a digital payments dashboard similar to real-world financial platforms. The project focuses on usability, accessibility, responsive design, and clean software engineering practices.

This project demonstrates practical frontend development skills using HTML, CSS, and JavaScript, with an emphasis on accessibility standards (WCAG) and user-centered design.

---

## Objectives
- Build a responsive, accessible web-based dashboard
- Demonstrate multi-page navigation and shared data handling
- Implement persistent data storage without using a backend
- Follow clean project structure and software development methodology
- Create documentation suitable for academic review and industry internships

---

## Features
- Multi-page navigation (Dashboard, Transactions, Add Transaction)
- Persistent transaction storage using browser localStorage
- Dynamic dashboard summary metrics (Total Transactions, Total Amount)
- Transaction listing rendered dynamically using JavaScript
- Form-based transaction entry with validation
- Responsive UI for desktop and mobile devices
- Accessibility-compliant design using semantic HTML and ARIA attributes

---

## Technologies Used
- **HTML5** – Semantic structure and accessibility
- **CSS3** – Responsive layout and styling
- **JavaScript (ES6)** – Dynamic content rendering and data management
- **Browser localStorage** – Client-side data persistence
- **VS Code** – Development environment

---

## Project Structure
accessible-payments-dashboard/
│
├── index.html
├── transactions.html
├── add-transaction.html
│
├── css/
│ └── style.css
│
├── js/
│ ├── data.js
│ ├── dashboard.js
│ ├── transactions.js
│ └── add.js
│
├── assets/
│ └── screenshots/
│ ├── dashboard.png
│ ├── transactions.png
│ └── add-transaction.png
│
├── docs/
│ ├── architecture-diagram.png
│ └── accessibility-notes.md
│
└── README.md




---

## System Design

### Architecture Diagram
The application follows a client-side architecture where all UI logic and data persistence are handled within the browser.

- User interacts with the system via a web browser
- HTML, CSS, and JavaScript manage presentation and logic
- Browser localStorage is used to persist transaction data across sessions

**Diagram:** `docs/architecture-diagram.png`

---

### Context Diagram
The system acts as a standalone application where the user directly interacts with the Accessible Payments Dashboard.

---

## Accessibility Considerations
- Use of semantic HTML elements (`header`, `nav`, `main`, `section`)
- Proper labeling of form inputs and table headers
- ARIA attributes to support screen readers
- Keyboard-navigable components
- High-contrast and readable design

The application follows WCAG accessibility principles to ensure usability for a wide range of users.

---

## Screenshots

All application screenshots are available in the following directory:
assets/screenshots/


Included screenshots demonstrate:
- Dashboard overview
- Transactions listing
- Add Transaction form
- Persistent data behavior across page reloads

---

## How to Run the Project
1. Clone or download the repository
2. Open the project folder in VS Code
3. Open `index.html` in a web browser
4. Navigate between pages using the menu
5. Add transactions and observe persistent data storage

---

## Learning Outcomes
- Hands-on experience with frontend web development
- Understanding of client-side data persistence
- Practical exposure to accessibility and usability principles
- Experience documenting and structuring a real-world software project

---

## Author
**Tejaswi Yadav**  
Software Engineering Intern Aspirant  

---

## License
This project is created for academic and learning purposes.
README updated with assets/screenshots