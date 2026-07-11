# GIKI-HUB 💜

GIKI-HUB is an all-access digital portal designed for students to navigate campus life at GIKI effortlessly. Built using modern frontend technologies, it brings together essential student services, campus navigation, local dining menus, transport links, and an interactive community-driven social event manager under a single dashboard with full dark mode support.

## 🚀 Features

- **Campus Dashboard:** A centralized menu system connecting students to all available utilities and portals.
- **Dynamic Mess Menu & Crowd-Sourced Ratings:** - Displays structured breakfast, lunch, and dinner menus for the entire week.
  - Features an interactive rating module (1–10) allowing students to rate individual dishes, updating average scores instantly.
- **Social Events & Submission Queue:** A community-centric module for upcoming events, campus society updates, and concerts.
- **Admin Approval Panel:** Secure administrative verification system backed by credential validation to moderate student-submitted events before pushing them live.
- **Explore GIKI:** An information hub showcasing campus landmarks, hotspots, libraries, and trails alongside an embedded map.
- **Theme Engine:** Persistent native CSS variables configuration allowing fluid transitions between light and custom dark theme settings.

## 📁 Project Architecture

Based on the repository layout, the project structure is organized as follows:

```text
gikihub/
├── index.html            # Main landing page & hero section
├── main_menu.html        # Centralized hub/dashboard portal
├── mess.html             # Mess view interface
├── explore.html          # Campus exploration and map showcase
├── admin.html            # Admin approval queue panel
├── theme.js              # Theme engine managing dark/light modes
├── mess.js               # Dynamic week-menu and crowd rating logic
├── admin.js              # Password protection and queue persistence layer
├── style.css             # Core global UI framework and navbar layouts
├── mess-style.css        # Interactive rating cards & meal alignment grids
├── explore-style.css     # Structural cards and layout configurations for locations
└── details.css           # Grid systems and utilities layout
