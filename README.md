# ALX Listing App

## Description
ALX Listing App is an Airbnb-style listing page scaffold. It aims to provide a solid, modular foundation for building and displaying property listings with a focus on clean architecture, reusable components, and scalable styling.

## Project Goals
- Create a Next.js app with TypeScript for type safety.
- Integrate ESLint for code quality and TailwindCSS for styling.
- Establish a clear, scalable folder structure to support a listing UI.
- Provide reusable UI components and TypeScript interfaces.
- Organize assets for easy access and future expansion.

## Project Structure and Purpose

- `components/`
  - `common/Card.tsx` — A reusable Card component to display property information (image, title, price, rating, etc.).
  - `common/Button.tsx` — A reusable Button component for actions like “Book Now” or “Details.”
  - These components are designed to be composition-friendly so you can build various listing cards with consistent styling.

- `interfaces/`
  - `index.ts` — Placeholder interfaces for core UI props, starting with:
    - `CardProps` — Props for the Card component (e.g., title, image, price, location, rating, etc.).
    - `ButtonProps` — Props for the Button component (e.g., label, onClick, variant, etc.).

- `constants/`
  - `index.ts` — Central place to store reusable data or strings, such as API URLs, configuration settings, or UI text constants.

- `public/assets/`
  - Assets (images, SVGs, icons) used across the app (e.g., placeholder property images).
  - Organized folders for easy access (e.g., `public/assets/images/`, `public/assets/svg/`).

- `pages/` (since App Router is disabled, this is the default Pages Router)
  - Basic pages and routes for listing pages and details. The scaffold will support further pages as you implement features.

- `styles/`
  - Tailwind and global styles (in `globals.css`):
    - Import only Tailwind layers:
      - `@tailwind base;`
      - `@tailwind components;`
      - `@tailwind utilities;`

## How to Run Locally

1. **Install dependencies**
   - Ensure you have Node.js installed (preferably LTS version).
   - In the project root, install dependencies:
     ```
     npm install
     ```
2. **Run the development server**
   - Start the Next.js dev server:
     ```
     npm run dev
     ```
   - Open your browser at:
     - http://localhost:3000

> Note: If you’re starting from a fresh scaffold, you’ll typically see the default Next.js homepage. From here, you can begin implementing the listing page using the `components/`, `interfaces/`, `constants/`, and `public/assets` structure described above.

## Quick Start Checklist

- [ ] Create Next.js app with TypeScript, ESLint, TailwindCSS, no App Router, no `src` directory.
- [ ] Configure Tailwind with the correct content paths:
  - `./pages/**/*.{ts,tsx}`
  - `./components/**/*.{js,ts,jsx,tsx}`
- [ ] In `styles/globals.css`, include:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`
- [ ] Create folder structure:
  - `components/common/Card.tsx`
  - `components/common/Button.tsx`
  - `interfaces/index.ts` (CardProps, ButtonProps placeholders)
  - `constants/index.ts`
  - `public/assets/` (with organized assets)
