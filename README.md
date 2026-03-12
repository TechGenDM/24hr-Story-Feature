# 24hr Stories Feature Clone

A client-side only implementation of a dynamic stories feature, inspired by popular social media platforms. Users can view and upload temporary content, making it perfect for practicing local storage manipulation, time-based logic, and building highly interactive frontend experiences.

This project was built following the specifications found on [roadmap.sh/projects/stories-feature](https://roadmap.sh/projects/stories-feature).

![Story Feature Screenshot](./src/assets/look.png)

## Key Features

* **View Stories:** A horizontal, scrollable bar displays user story thumbnails.
* **Interactive Story Viewer:** Click a story thumbnail to open a full-screen viewer.
    * Automatic playback: Stories advance automatically after a set duration.
    * Progress indicator: Visually tracks the viewing duration for each story.
    * Manual controls: Easily skip between previous and next stories.
* **Create Your Story:**
    * User-friendly 'plus' button integrated into the story bar.
    * Image file upload from the user's device.
    * Instant Base64 encoding and persistence to `localStorage`.
* **Ephemeral Content (24-Hour Rule):** All uploaded stories are automatically removed from `localStorage` exactly 24 hours after creation, ensuring the experience stays temporary.
* **Fully Responsive:** Designed to provide an optimal viewing experience on mobile devices, tablets, and desktops.

## Tech Stack

* **Frontend Framework:** React.js
* **Styling:** Tailwind CSS
* **State Management:** React Hooks (`useState`, `useEffect`)
* **Persistence:** HTML5 Local Storage
* **Icons:** Heroicons (or state what was used)

## Prerequisites

Before running this project locally, ensure you have the following installed:

* [Node.js](https://nodejs.org/) (which includes `npm`, the package manager)

## Getting Started

Follow these steps to set up and run the project in your local environment:

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/TechGenDM/24hr-Story-Feature](https://github.com/TechGenDM/24hr-Story-Feature)
    cd 24hr-Story-Feature
    ```

2.  **Install the dependencies:**

    ```bash
    npm install
    # or if using yarn
    yarn install
    # or if using pnpm
    pnpm install
    ```

3.  **Run the development server:**

    ```bash
    npm start
    # or if using yarn
    yarn start
    # or if using pnpm
    pnpm dev
    ```

    This will open the application in your default web browser, typically at `http://localhost:3000` (or `http://localhost:5173` if you used Vite).

## How It Works: Technical Details

### Image Persistence (LocalStorage)

Since this project has no backend server, uploaded images are converted to Base64 strings and stored directly in the user's browser `localStorage`. Each story entry includes:
* A unique `id` (e.g., using `Date.now()`)
* The Base64 `imageData`
* The `createdAt` timestamp

> **Important Note:** LocalStorage has a limited capacity (often ~5MB). To prevent data loss or crashes, consider implementing image compression before saving large files.

### 24-Hour Removal Logic

The "disappearing" behavior is handled client-side. A function is triggered upon application load that retrieves all stories from `localStorage`. It calculates the age of each story:

`currentTime - storyCreatedAt > 24 * 60 * 60 * 1000 ms`

Any story found to be older than 24 hours is automatically removed from the array, and the updated, valid list is then saved back to `localStorage`.

### Story Player & Progress

The interactive player uses React state to manage the current active story.
* `useEffect` hooks set up `setTimeout` for automatic story transitions.
* `setInterval` (or sometimes `requestAnimationFrame`) dynamically updates the progress bar based on the viewing time.
* It's crucial to include cleanup functions in these hooks (`clearTimeout`/`clearInterval`) to prevent memory leaks and erratic story-skipping behavior.

## Acknowledgments

* **roadmap.sh:** This project was inspired by and developed according to the [Stories Feature project specifications](https://roadmap.sh/projects/stories-feature).
* **Chai Aur Code:** (Optional - Add if you want to give a shout-out to that resource for the React learning) Special thanks for the excellent React tutorials that provided the foundation for this build.
