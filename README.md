# SnapGallery

SnapGallery is a modern, responsive image gallery website built with **HTML, CSS, and JavaScript**. It showcases a premium photography-portfolio style interface with smooth animations, category filtering, search, and an interactive lightbox viewer.

## Overview

This project is a front-end internship-style portfolio gallery that highlights curated images across multiple categories. It focuses on clean UI/UX, responsive design, and interactive JavaScript features without using any external frameworks.

## Features

- **Modern responsive UI**
  - Premium photography-portfolio layout
  - Clean typography using Google Fonts (Playfair Display + Poppins)
  - Smooth hover effects, transitions, and scroll-reveal animations
  - Fully responsive for desktop, tablet, and mobile devices

- **Navigation**
  - Sticky navigation bar with SnapGallery branding
  - Section links: Home, Gallery, Categories, About, Contact
  - Mobile hamburger menu with open/close toggle

- **Hero section**
  - Full-screen hero banner with background image
  - Call-to-action button that scrolls to the gallery
  - Animated intro content

- **Interactive image gallery**
  - 24 curated sample images from Unsplash
  - Categories: Nature, Architecture, Wildlife, Travel, Food, Technology
  - Responsive CSS grid layout
  - Image cards with title, category label, hover zoom, and "View Image" overlay

- **Filtering and search**
  - Filter buttons: All, Nature, Architecture, Wildlife, Travel, Food, Technology, Favorites
  - Live search by image title (also matches category/description)
  - "No images found" empty state with reset option

- **Lightbox viewer**
  - Full-screen image modal
  - Next/Previous navigation buttons
  - Keyboard navigation (Left/Right arrows)
  - `Esc` key to close
  - Click outside image to close
  - Image counter (current / total)
  - Image title, category, and description

- **Extra functionality**
  - Favorite/like button (saved in browser `localStorage`)
  - Favorites filter view
  - Image download button
  - Back-to-top button
  - Loading skeleton/spinner effects
  - Contact form and newsletter demo validation (front-end only)
  - Footer with social links and copyright

## Tech Stack

- **HTML5** – Structure and content
- **CSS3** – Styling, layout, animations, and responsive design
- **JavaScript (Vanilla)** – Gallery rendering, filtering, search, lightbox, and interactions
- **Font Awesome** – Icons
- **Google Fonts** – Typography
- **Unsplash** – Sample images

## Project Structure

```text
SnapGallery/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles, layout, animations, responsive rules
├── js/
│   └── script.js       # Gallery data and interactivity
├── assets/
│   └── images/         # Local image assets folder (optional/custom images)
└── README.md           # Project documentation
```

## Getting Started (Run in VS Code)

### Prerequisites

- [Visual Studio Code](https://code.visualstudio.com/) installed
- Internet connection (required for Unsplash images, Google Fonts, and Font Awesome CDN)

### 1. Open the project

1. Open **VS Code**.
2. Go to **File > Open Folder...**
3. Select the `SnapGallery` folder.

### 2. Install Live Server extension

1. Open the Extensions panel (`Ctrl + Shift + X`).
2. Search for **Live Server** (by Ritwick Dey).
3. Click **Install**.

### 3. Run the website

1. In the Explorer, right-click `index.html`.
2. Click **Open with Live Server**.
3. The site will open in your browser (usually at `http://127.0.0.1:5500/index.html`).

> Tip: You can also click **Go Live** in the VS Code status bar after opening `index.html`.

## How to Use

- Use the navbar links to jump between sections.
- Click **Explore Gallery** to scroll to the gallery.
- Filter images by category or click **Favorites** to view liked images.
- Use the search box to find images by title.
- Click any image card to open the lightbox.
- In the lightbox:
  - Use **Next/Previous** buttons or **Arrow keys** to navigate
  - Press **Esc** or click outside the image to close
  - Click the **heart** to favorite/unfavorite
  - Click the **download** button to save the image

## Customization

### Add or edit gallery images
Open `js/script.js` and update the `galleryImages` array. Each image object includes:

```js
{
  id: 25,
  title: 'Image Title',
  category: 'nature', // nature | architecture | wildlife | travel | food | technology
  description: 'Short image description.',
  src: 'FULL_IMAGE_URL',
  thumb: 'THUMBNAIL_IMAGE_URL',
  alt: 'Accessible image description'
}
```

### Change colors and styling
Edit the CSS variables at the top of `css/style.css` (inside `:root`) to customize the theme colors, fonts, shadows, and spacing.

### Use local images
Place your images in `assets/images/` and update the `src`/`thumb` paths in `js/script.js` (for example: `assets/images/photo.jpg`).

## Notes

- This is a static front-end project (no backend).
- The contact and newsletter forms are demo forms with client-side validation only.
- Favorites are stored locally in your browser using `localStorage`.

## Credits

- Images: [Unsplash](https://unsplash.com/)
- Icons: [Font Awesome](https://fontawesome.com/)
- Fonts: [Google Fonts](https://fonts.google.com/)

## License

This project is created for educational and portfolio purposes. You are free to modify and use it for learning or personal projects.
