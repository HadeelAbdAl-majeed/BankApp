# 🏦 Bank App

## 📌 Project Overview

Bank App is a simple bank account management application built using React.js. The project demonstrates fundamental React concepts, including reusable components, state management, props, event handling, and browser-based data persistence.

## ✨ Features

- Display bank accounts using reusable cards.
- Add new bank accounts.
- Delete existing accounts.
- Display and dynamically update the total number of accounts.
- Form validation and controlled inputs.
- Automatically reset the form after adding an account.
- Save and retrieve account data using Local Storage.
- Responsive and user-friendly interface.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Local Storage
- ESLint
- Git & GitHub

## 📂 Project Structure

```text
bankApp/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Main.jsx
│   │   ├── Footer.jsx
│   │   ├── Home.jsx
│   │   ├── AccountCard.jsx
│   │   └── AddAccountForm.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
├── index.html
└── README.md
```

## 🧠 React Concepts Applied

- Functional Components
- JSX
- Props and State
- useState Hook
- useEffect Hook
- Callback Props
- Lifting State Up
- Controlled Components
- Event Handling
- Conditional Rendering
- List Rendering using map()
- Array Filtering using filter()
- Spread Operator
- Functional State Updates
- State Immutability
- Local Storage
- JSON.stringify() and JSON.parse()

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Open the application

```text
http://localhost:5173
```

### 4. Build for production

```bash
npm run build
```

### 5. Check code quality

```bash
npm run lint
```

## 💾 Data Persistence

The application uses the browser's Local Storage to preserve account data after refreshing the page.

React's useEffect hook synchronizes account state with Local Storage whenever an account is added or deleted.

## 🎯 Learning Objectives

This project was developed as a practical React assignment to improve understanding of component-based architecture, state management, data flow between components, form handling, and data persistence.

## 📝 Note

This application is a frontend-only educational project. It does not use a backend, database, or real banking services.
