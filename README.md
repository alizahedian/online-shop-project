# 🛒 Online Shop App

A responsive e-commerce front-end built with **Vanilla JavaScript**, **HTML**, and **CSS**. The project fetches and displays product data from a real backend API.

## ✨ Features

- 🔗 **Real Backend Integration** — Fetches and loads data from a live backend API
- 🔐 **User Authentication** — Sign-up, login, and logout with persistence via `localStorage`
- 📱 **Responsive Design** — Works smoothly on both desktop and mobile devices
- 🛍️ **Shopping Cart** — Add items to cart with color and size selection
- 🗂️ **Product Categorization** — Browse products by category on a dedicated products page
- 🌙 **Dark / Light Mode** — Toggle between dark and light themes

> **Note:** All features provided by the practice API have been implemented, with the exception of the payment section — intentionally omitted to prevent accidental transactions.

## 🛠️ Tech Stack

- **HTML5**
- **CSS3**
- **Vanilla JavaScript (ES6+)**
- **Fetch API** — For communicating with the backend
- **localStorage** — For persisting authentication state

## 🚀 Getting Started

### Prerequisites

No build tools or dependencies are required. You only need a modern browser.

### Installation

```bash
git clone https://github.com/alizahedian/online-shop-project.git
cd online-shop-project
```

### Running the Project

Because the project uses the Fetch API to communicate with a backend, opening `index.html` directly via `file://` may cause CORS issues. It is recommended to serve it with a simple local server:

```bash
# Option 1: Using VS Code Live Server extension
# Right-click index.html → "Open with Live Server"

# Option 2: Using Python
python -m http.server 8000

# Option 3: Using Node.js
npx serve
```

Then open `http://localhost:8000` (or the port shown in your terminal) in your browser.

## 🌐 Live Demo

https://alizahedian.github.io/online-shop-project/

## 👤 Author

**Ali Zahedian**
- GitHub: [@alizahedian](https://github.com/alizahedian)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
