# Basic Informational Site

A simple multi-page portfolio website built with **pure Node.js** — no frameworks, no dependencies.

Built as part of [The Odin Project](https://www.theodinproject.com/lessons/nodejs-basic-informational-site) Node.js curriculum.

## 📸 Pages

- **Home** — Hero section with a brief introduction
- **About** — Background, skills and contact button
- **Contact** — Email, phone, GitHub and LinkedIn links
- **404** — Custom not found page for unknown routes

## 🛠️ Built With

- Node.js (built-in `http`, `fs`, `path` modules)
- HTML5
- CSS3 (Flexbox)
- Font Awesome icons

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed

### Run the project

```bash
# Clone the repository
git clone https://github.com/haleemurrasheed/basic-info-site.git

# Navigate into the project folder
cd basic-info-site

# Start the server
node index.js
```

Then open your browser at **http://localhost:8080**

## 📁 Project Structure

```
basic-info-site/
├── img/
│   └── hr.png
├── index.html
├── about.html
├── contact-me.html
├── 404.html
├── index.js
└── style.css
```

## 💡 Key Concepts

- Building an HTTP server from scratch without Express
- Manual routing based on `req.url`
- Serving static files (HTML, CSS, images) with correct `Content-Type` headers
- Proper HTTP status codes (`200`, `404`, `500`)
- DRY principle with a reusable `serveFile` helper function

## 👤 Author

**Haleem ur Rasheed**
- GitHub: [@haleemurrasheed](https://github.com/haleemurrasheed)
- LinkedIn: [haleem-ur-rasheed](https://www.linkedin.com/in/haleem-ur-rasheed-04992421/)
