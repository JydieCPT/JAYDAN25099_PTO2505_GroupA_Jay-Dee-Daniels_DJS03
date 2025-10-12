🎧 Podcast Explorer App

A React + Vite web application that allows users to explore podcasts fetched from the Podcast API
.
This project demonstrates API integration, dynamic rendering, component-based architecture, and clean UI development using React.

🗂️ Table of Contents

🎯 Project Overview

🧩 Features

🛠️ Technologies Used

📁 Folder Structure

⚙️ Installation & Setup

🚀 Usage

📜 API Reference

🧠 Code Overview

💡 Future Improvements

👨‍💻 Author

🎯 Project Overview

The Podcast Explorer App is a simple web application built with React and Vite that fetches and displays podcasts from an external API.
Users can view available podcasts, explore by genre, and access information dynamically rendered from the API.

This project was developed as part of a school coding module focusing on JavaScript, React fundamentals, and API handling.

🧩 Features

✅ Fetches live podcast data from a public API
✅ Displays podcasts in a responsive grid layout
✅ Modular React components (Header, PodcastCard, PodcastGrid)
✅ Handles loading and error states gracefully
✅ Clean and reusable code with utilities (formatDate.js)
✅ Ready for further features like search, filtering, and favorites

🛠️ Technologies Used
Category	Tools / Frameworks
Frontend Framework	React
 via Vite

Styling	CSS 
Language	JavaScript (ES6+)
Build Tool	Vite
API	Podcast API
Version Control	Git & GitHub

📁 Folder Structure
JAYDAN25099_PTO2505_GroupA_Jay-Dee-Daniels_DJS03/
│
├─ 📄 index.html
├─ 📄 package.json
├─ 📄 vite.config.js
│
├─ 📂 src/
│   ├─ 📄 App.jsx
│   ├─ 📄 main.jsx
│   │
│   ├─ 📂 api/
│   │   └─ fetchPodcasts.js
│   │
│   ├─ 📂 components/
│   │   ├─ header.jsx
│   │   ├─ podcastGrid.jsx
│   │   └─ podcastCard.jsx
│   │
│   ├─ 📂 utils/
│   │   └─ formatDate.js
│   │
│   └─ 📄 genres.js
│
└─ 📄 README.md

⚙️ Installation & Setup

Follow these steps to run the project locally 👇

# 1️⃣ Clone the repository
git clone https://github.com/JydieCPT/JAYDAN25099_PTO2505_GroupA_Jay-Dee-Daniels_DJS03

# 2️⃣ Navigate to the project folder
cd podcast-explorer

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the development server
npm run dev


Once it’s running, open your browser and go to:
👉 http://localhost:5173/

🚀 Usage

The app automatically fetches podcasts from the API.

You can explore all available podcasts displayed in a responsive grid.

Each podcast card shows key information (title, genre, date, etc.).

Use the header for navigation (customizable later for genre filters or search).

📜 API Reference

Base URL:

https://podcast-api.netlify.app/

File	Description
# App.jsx	Main app logic — fetches podcasts, manages loading/error states
# fetchPodcasts.js	Handles async API calls and error management
# Header.jsx	Displays the application title and navigation
# PodcastGrid.jsx	Renders a grid layout of podcast cards
# PodcastCard.jsx	Displays podcast details inside a styled card
# formatDate.js	Utility to format ISO date strings for display
# genres.js	Contains static genre data used for categorization


💡 Future Improvements

🚧 Add search functionality
🚧 Add genre filter dropdown
🚧 Display detailed podcast view in a modal or new page
🚧 Implement local storage for favorites/bookmarks
🚧 Add dark mode toggle
