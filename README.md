# Radha Rani Puja Ghar 

View Live Demo : https://radha-rani-puja-ghar-com.vercel.app

A premium, spiritual, and high-performance digital presence for Radha Rani Puja Ghar (Inaruwa, Nepal). This website showcases a curator's selection of Murtis, Vastu items, and spiritual essentials.

---

## 💻 How to Run This Project Locally (VS Code)

To run this application on your own computer, follow these simple steps:

### 1. Prerequisites
Ensure you have **[Node.js](https://nodejs.org/)** installed on your machine (Version 18 or higher).

### 2. Setup
1. **Download/Clone** the project files to your computer.
2. Open **Visual Studio Code**.
3. Go to `File > Open Folder...` and select the project directory.

### 3. Installation & Start
1. Open the integrated terminal in VS Code (`Ctrl + ` ` or `View > Terminal`).
2. Run the following command to install the necessary libraries:
   ```bash
   npm install
   ```
3. Once the installation is complete, start the development server:
   ```bash
   npm run dev
   ```
4. Clicking the link provided in the terminal (usually `http://localhost:3000`) will open the site in your browser.

---

## 🖼️ How to Change Images

Most of the website's content is managed within `src/App.tsx`. Here is how you can update different pieces of media:

### 1. Updating Product Images
To change the images in the **Trending Products** section:
- Open `src/App.tsx`.
- Locate the `const products = [...]` array at the top of the file.
- Update the `image` URL for any product with your own link (e.g., from Unsplash, imgur, or your local `public/` folder).

### 2. Updating the Founder/About Image
To update the owner's photo in the **About** section:
- Open `src/App.tsx`.
- Search for the `<section id="about">` part.
- Find the `<img>` tag roughly around line 490 and replace the `src` URL.

### 3. Updating Testimonial Avatars
To update customer profile pictures:
- Locate the `const testimonials = [...]` array at the top of `src/App.tsx`.
- Update the `avatar` field for the respective testimonial.

### 4. Hero Background
To change the main background image at the top of the site:
- In `src/App.tsx`, look for the `Hero Section` (near line 140).
- Update the `src` URL in the `<img>` tag inside the hero's `motion.div`.

---

## ✨ Features
- **Modern Smooth Scroll**: Navigate between sections gracefully.
- **Responsive Design**: Optimized for everything from small mobile screens to large desktop monitors.
- **WhatsApp Integration**: Immediate customer connection via the floating chat icon.
- **Performance Focused**: Built with React, Vite, and Framer Motion for a premium feel.
