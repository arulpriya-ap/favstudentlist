# ⭐ Favourite Student List

A responsive **Favourite Student List** application built using **React JS**, **React Router**, **Context API**, and **Tailwind CSS**. This project demonstrates global state management using `createContext()` and `useContext()`, routing between multiple pages, conditional rendering, and dynamic UI updates.

---

## 🚀 Project Overview

The Favourite Student List application allows users to manage a list of students by adding them to their favourite list and removing them whenever needed.

The project demonstrates how to share data between multiple components without prop drilling by using the **Context API**. It also uses **React Router** for seamless navigation between pages without reloading the browser.

---

## ✨ Features

- Display all students dynamically
- Add students to Favourite list
- Prevent duplicate favourite students
- Disable **Add to Favourite** button after adding
- View favourite students on a separate page
- Remove students from Favourite list
- Automatically enable **Add to Favourite** button after removal
- Responsive UI using Tailwind CSS
- Navigation using React Router
- Global state management using Context API
- Conditional rendering for empty favourite list

---

## 🛠️ Technologies Used

- React JS
- React Router DOM
- Context API
- useState
- useContext
- JavaScript (ES6)
- Tailwind CSS
- HTML5
- CSS3

---

## 📂 Project Structure

```bash
Favourite-Student-List/
│
├── src/
│   ├── Components/
│   │   ├── Navbar.jsx
│   │   └── StudentCard.jsx
│   │
│   ├── Pages/
│   │   ├── StudentsList.jsx
│   │   └── FavStudent.jsx
│   │
│   ├── StudentContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── README.md
└── vite.config.js
```

---

## 📄 Pages

### 1. Student List

The Student List page displays all available students using reusable Student Cards.

Each student card contains:

- Student Name
- Roll Number
- Add to Favourite button

Once a student is added to favourites:

- The button becomes disabled.
- The button text changes to **Added to Favourite**.
- Duplicate additions are prevented.

---

### 2. Favourite Students

The Favourite Students page displays only students who have been added to the favourite list.

Each card contains:

- Student Name
- Roll Number
- Remove button

Clicking **Remove**:

- Removes the student from the favourite list.
- Re-enables the **Add to Favourite** button on the Student List page.

If no favourite students exist, the application displays:

```text
No favourite students added yet.
```

---

## 🎯 Functionalities Implemented

### Student List

- Display all students dynamically
- Responsive student cards
- Add student to favourites
- Disable button after adding

### Favourite List

- Display favourite students only
- Remove student from favourites
- Automatic UI update
- Conditional rendering

---

## ⚛️ React Concepts Used

### Functional Components

The entire application is built using React Functional Components.

### React Router

Used for navigation between pages.

Routes implemented:

```text
/              -> Student List

/favstudent    -> Favourite Students
```

### Context API

Implemented using:

- createContext()
- useContext()

Context is used to share student data across multiple pages without passing props manually.

### useState

Used to manage:

- Student List
- Favourite status

### Conditional Rendering

Used to:

- Show "No favourite students added yet."
- Enable/Disable Add to Favourite button
- Dynamically update UI

### map()

Used to display:

- Student cards
- Favourite student cards

### filter()

Used to display only favourite students.

### Event Handling

Implemented using:

- onClick()
- Add to Favourite
- Remove from Favourite

---

## 🎨 Tailwind CSS Concepts Used

- Responsive Grid Layout
- Flexbox
- Padding
- Margin
- Rounded Corners
- Shadows
- Hover Effects
- Responsive Design
- Button States
- Typography
- Background Colors
- Border Utilities

---

## 💻 UI Features

- Modern Navigation Bar
- Responsive Student Cards
- Responsive Favourite Cards
- Hover Effects
- Button State Changes
- Smooth Shadow Effects
- Mobile Friendly Layout

---

## 📱 Responsive Design

The application is fully responsive.

Supported devices:

- Desktop
- Laptop
- Tablet
- Mobile

Tailwind responsive utilities used:

- md:grid-cols-2
- lg:grid-cols-3

---

## 🧠 Learning Outcomes

Through this project, I gained practical experience in:

- Building React applications
- Working with React Router
- Managing global state using Context API
- Understanding createContext() and useContext()
- Using useState effectively
- Implementing conditional rendering
- Dynamically rendering lists using map()
- Filtering data using filter()
- Handling user interactions
- Creating reusable React components
- Designing responsive layouts with Tailwind CSS
- Structuring React projects efficiently

---

## 📌 Author

**Arul Priya**

GitHub:
https://github.com/arulpriya-ap

---

## 🙏 Acknowledgements

This project was developed as part of my React learning journey to practice:

- React JS
- React Router
- Context API
- Tailwind CSS
- State Management
- Responsive Web Design

Special thanks to **Error Makes Clever Academy** for providing continuous guidance and learning support throughout my Full Stack Web Development journey.

---

## ⭐ If you like this project

If you found this project helpful, please consider giving it a ⭐ on GitHub.

Happy Coding! 🚀
