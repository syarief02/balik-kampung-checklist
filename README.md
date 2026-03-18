# 🏠 Balik Kampung Checklist

A premium, interactive web-based checklist application designed to make packing for *Balik Kampung* (returning to hometown for Eid/Raya) seamless and organized. Built with a modern dark theme and a focus on user experience.

[**View Live App**](https://syariefazman.com/checklist) | [**Vercel Deployment**](https://balik-kampung-checklist.vercel.app/)

![Balik Kampung Checklist](assets/screenshot.png) *(Note: Add a screenshot to the `assets/` folder if desired)*

---

## ✨ Features

- **Categorized Packing Lists:** Items are grouped into logical categories (Baby Alia, Feeding, Laundry, Clothing, Toiletries, Health, Electronics, Travel) to keep packing structured.
- **Smart Progress Tracking:** Visual progress bar at the top tracks overall completion, alongside individual progress indicators for each category.
- **Persistent Storage:** Uses `localStorage` to automatically save your progress. You can close the tab and return later without losing your checked items.
- **Real-time Search:** Instantly filter checklist items across all categories using the search bar. Categories automatically expand if they contain matching results.
- **Bulk Actions:** Handy controls to "Check All", "Uncheck All", or completely "Reset" the list with one click.
- **Premium UI/UX:** 
  - Glassmorphism design elements and smooth CSS transitions.
  - Custom branded checkboxes and animated toast notifications.
  - Floating decorative *ketupat* background.
- **Celebration Animation:** Confetti particle effects trigger when the checklist hits 100% completion.

---

## 💻 Tech Stack

- **HTML5:** Semantic document structure.
- **CSS3:** Modern CSS featuring Flexbox/Grid layouts, custom properties (variables), backdrop filters for glassmorphism, and keyframe animations.
- **Vanilla JavaScript (ES6+):** Lightweight logic handling DOM manipulation, event listeners, search filtering, and LocalStorage integration without any external frameworks.
- **Hosting:** Deployed seamlessly via [Vercel](https://vercel.com).

---

## 🚀 Getting Started

To run this project locally, simply clone the repository and open `index.html` in any web browser. No build steps or package managers are required!

```bash
# Clone the repository
git clone https://github.com/syarief02/balik-kampung-checklist.git

# Navigate into the project directory
cd balik-kampung-checklist

# Open index.html in your default browser (macOS)
open index.html

# For Windows:
start index.html
```

---

## 🎨 Project Structure

```text
├── index.html   # Main application structure and checklist data
├── style.css    # Premium Raya theme and responsive layout
├── script.js    # Logic for progress, storage, search, and animations
└── .vercel/     # Vercel deployment configuration
```

---

## 👨‍💻 Created By

**Syarief Azman**
- Website: [SyariefAzman.com](https://syariefazman.com)
- GitHub: [@syarief02](https://github.com/syarief02)
- LinkedIn: [Syarief Azman](https://linkedin.com/in/syariefazman)

**Selamat Hari Raya Aidilfitri! Maaf Zahir & Batin 🌙✨**
