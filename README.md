# LapLogic

LapLogic is a full-stack platform for motorsport data analysis. It scrapes live timing and historical results, processes race data, and provides a web interface for visualization, comparison, and management of races, riders, and lap data.

---

## Tech Stack

- **Frontend:** React, JavaScript, Tailwind CSS, Headless UI, React-Toastify, Swiper
- **Backend/API:** Node.js, Express, Sequelize ORM
- **Database:** PostgreSQL
- **AI Integration:** OpenAI
- **Data Scraping & Processing:** Node.js, Python (For Live Data Scrapping)
- **Other Tools:** Redux, Axios, dotenv

---

## Features

- Real-time live timing dashboard
- Historical results extraction from PDFs and web sources
- Rider and race comparison tools
- Admin tools for managing race data
- REST API for frontend/backend communication

---

## Prerequisites

- Node.js (v16+)
- npm or yarn
- Python 3.8+
- PostgreSQL (v12+)

---

## Running the App

### 1. Start the Database

Make sure PostgreSQL is running and your database is created.

### 2. Start the Backend API

```bash
cd server
npm start
```

### 3. Start the Frontend

```bash
cd client
npm start
```

### 5. Concurrent Running

- The backend API and frontend should run concurrently.
- Scrapers can be run on demand or scheduled (e.g., with cron).

---

## Project Structure

```
LapLogic/
├── client/         # React frontend for data visualization and interaction
├── server/         # Node.js/Express API server
├── README.md       # Project documentation and database schema
├── DEPLOY.md       # Project Deployment Guide
├── .gitignore      # File to be ignored by git
```

---

## Architecture Overview

- **Frontend (`client/`):**  
  React app for user interface, dashboards, and data visualizations.

- **Backend/API (`server/`):**  
  Node.js/Express server exposing REST APIs, handling authentication, business logic, and database interactions.

- **Database:**  
  PostgreSQL for persistent storage of race, rider, and lap data.

---

- **Highlighted Feature: Rider Comparison**
  This code sample specifically demonstrates a Rider Comparison feature built with clean architecture and best practices.

  - **Key Functionalities:**
   - **Dialog-based Interface:** A user-friendly dialog allows the selection of a comparison rider.

   - **Dynamic Dropdowns:** Options to choose from available Events, Locations, and Races for the selected rider.

   - **Data Binding:** Once a comparison rider and their race are selected, the system fetches and displays side-by-side performance data with the primary rider.

   - **Separation of Concerns:** UI components, Redux logic, and API services are modular and follow clear boundaries.

   - **Responsive Design:** The UI is fully responsive and optimized for different screen sizes.

   - **State Management:** Redux Toolkit is used to manage global state in a predictable and scalable way.


- **Purpose of This Sample**

- This snippet is intended to showcase:
- Scalable frontend architecture
- Modular and reusable component design
- Clean and maintainable code practices
- Real-world UI/UX flow for comparing complex entities