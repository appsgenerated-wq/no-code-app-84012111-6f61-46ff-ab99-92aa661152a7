# Chimp Tracker

This is a full-stack application built with React and Manifest for tracking chimpanzee populations and sightings. It provides a simple interface for researchers to log new chimps and view existing records.

## Features

- **User Authentication**: Researchers can sign up and log in to the platform.
- **Chimp Registration**: Add new chimpanzees with details like name, age, and a biography.
- **Sighting Logs**: Record sightings of specific chimps (managed via Admin Panel or API).
- **Ownership & Permissions**: Data is protected by Manifest policies, ensuring only authorized users can modify records.
- **Admin Panel**: A complete backend interface for managing all users, chimps, and sightings.

## Backend (Manifest)

The backend is powered entirely by Manifest. The schema is defined in `manifest.yml` and includes three main entities:

- **User**: An authenticable entity representing researchers or admins.
- **Chimp**: Stores information about individual chimpanzees, including a photo and a relationship to the user who registered it.
- **Sighting**: Links a User and a Chimp to record an observation at a specific time and location.

Manifest automatically provides the REST API, database, file storage, and admin panel based on this schema.

## Frontend (React)

The frontend is a single-page application built with React and Vite. It communicates with the Manifest backend exclusively through the `@mnfst/sdk`.

- **No Custom Backend Code**: The frontend relies entirely on the Manifest SDK for authentication and CRUD operations.
- **Two Main Screens**: A public landing page and a private dashboard for logged-in users.
- **Health Check**: The app includes a simple status indicator to show if it's successfully connected to the Manifest backend.

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Setup

1. **Clone the repository.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file in the root of the project and add the URL of your deployed Manifest backend:
   ```
   VITE_BACKEND_URL=https://your-manifest-backend-url.vercel.app
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Accessing the Admin Panel

The Manifest backend auto-generates a full admin panel.

- **URL**: `${VITE_BACKEND_URL}/admin`
- **Default Admin Login**: `admin@manifest.build`
- **Default Password**: `admin`

You can use the admin panel to manage users, view all data, and test the API.