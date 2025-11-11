# Project Overview

This project, "SmartSociety," is a web-based portal for managing a residential society. It's built with React, TypeScript, and Vite, and it provides distinct interfaces for three user roles: Administrators, Management, and Residents.

- **Administrator Portal:** Allows for global user management, viewing audit trails, and monitoring master service and application logs.
- **Management Portal:** Enables management staff to handle resident information, review applications, manage financials, track worker performance, and oversee service requests.
- **Resident Portal:** Provides residents with a dashboard to view and pay bills, submit service requests and applications, and manage their profile.

The application is structured as a single-page application (SPA), with the main `App.tsx` component handling routing to the different portals based on the user's role. UI components from Recharts and Heroicons are used to enhance the user experience.

# Building and Running

To get the application running locally, follow these steps:

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Set API Key:**
    Create a `.env.local` file in the root of the project and add your Gemini API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

3.  **Run in Development Mode:**
    ```bash
    npm run dev
    ```

4.  **Build for Production:**
    ```bash
    npm run build
    ```

5.  **Preview Production Build:**
    ```bash
    npm run preview
    ```

# Development Conventions

- **Component-Based Architecture:** The application is built using React components, which are organized by user role (admin, management, resident) within the `src/components` directory.
- **TypeScript for Type Safety:** TypeScript is used throughout the project to ensure type safety. Centralized type definitions can be found in `types.ts`.
- **Styling:** The project uses a utility-first CSS approach, likely Tailwind CSS, given the class names like `flex`, `min-h-screen`, `p-4`, etc.
- **State Management:** Component-level state is managed using React's `useState` hook.
- **Routing:** The application uses a simple conditional rendering approach in `App.tsx` to switch between different user portals.
