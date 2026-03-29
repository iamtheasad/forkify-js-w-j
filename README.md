# 🍽️ Forkify App

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Architecture](https://img.shields.io/badge/Architecture-MVC-blue)
![Bundler](https://img.shields.io/badge/Bundler-Parcel-green)
![Status](https://img.shields.io/badge/Status-Completed-success)
![License](https://img.shields.io/badge/License-Learning-lightgrey)

A modern recipe search and bookmarking application built using **Vanilla JavaScript (ES6+)**.  
This project showcases strong fundamentals in **state management, API integration, and scalable architecture (MVC)**.

---

## 🚀 Live Demo

🔗 **Live URL:** <a href="https://forkify-js-w-j.netlify.app/" target="_blank">https://forkify-js-w-j.netlify.app/</a>

🔗 **Repository:** <a href="https://github.com/iamtheasad/forkify-js-w-j">Repository</a>

---

## ✨ Features

- 🔍 Real-time recipe search using external API
- 📄 Detailed recipe view with ingredients & cooking time
- ⏱️ Dynamic servings adjustment (auto-updates quantities)
- 🔖 Bookmark system with persistent storage
- ➕ Upload custom recipes (user-generated content)
- 📑 Pagination for optimized result browsing
- ⚡ Fast and responsive user experience

---

## 🧠 Key Concepts Demonstrated

- **MVC Architecture (Model-View-Controller)**
- **State Management (Centralized data handling)**
- **Async JavaScript (async/await, fetch API)**
- **Reusable Component-Based Design**
- **Efficient DOM Updating (without re-rendering entire UI)**
- **Local Storage for persistence**

---

## 🛠️ Tech Stack

| Category     | Technology        |
| ------------ | ----------------- |
| Language     | JavaScript (ES6+) |
| Markup       | HTML5             |
| Styling      | SCSS / CSS3       |
| Architecture | MVC Pattern       |
| API          | Forkify API       |
| Bundler      | Parcel            |

---

## 📂 Project Structure

src/
│
├── js/
│ ├── model.js # Data & API handling
│ ├── controller.js # Application logic
│ ├── helpers.js # Utility functions
│
│ ├── views/
│ │ ├── View.js # Base view (parent class)
│ │ ├── recipeView.js # Recipe details UI
│ │ ├── searchView.js # Search input handling
│ │ ├── resultsView.js # Search results list
│ │ ├── previewView.js # Single result item
│ │ ├── paginationView.js # Pagination controls
│ │ ├── bookmarksView.js # Bookmarked items
│ │ └── addRecipeView.js # Upload recipe form
│
├── img/ # SVG icons (sprite)
├── sass/ # SCSS styles
│
└── index.html # Entry HTML file

---

## ⚙️ Application Flow

1. User searches for a recipe
2. `searchView` captures input
3. `controller.js` fetches data from API
4. `resultsView` renders recipe list
5. User selects a recipe
6. `recipeView` displays detailed data
7. User can bookmark or upload recipes

---

## 📸 Screenshots

> ![alt text](image.png)

---

## 📦 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/iamtheasad/forkify-js-w-j.git
cd forkify-js-w-j
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Run Development Server

```
npm start
```

### 4️⃣ Build for Production

```
npm run build
```

## ⚠️ Challenges Faced

- Managing complex application state
- Handling async errors gracefully
- Keeping UI in sync with data
- Designing reusable view components

---

## 📄 License

This project is for **learning purposes only** and not intended for commercial use.

## 👨‍💻 Author

**Md Rana**  
Frontend Engineer (React / Next.js)

- 🔗 LinkedIn: [https://www.linkedin.com/in/iamtheasad/](#)
- 🐙 GitHub: https://github.com/iamtheasad

---
