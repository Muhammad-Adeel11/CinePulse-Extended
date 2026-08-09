# 🎬 CinePulse

A clean, professional, Netflix-inspired movie explorer built with **React + Vite**, using the **OMDb API** and **React Context API** for global state. Built as Task 3 of a Full Stack Web Development Internship — focused on proper global state management, eliminating prop drilling, and polished loading/empty/error states.

![Status](https://img.shields.io/badge/status-complete-brightgreen)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)
![Context API](https://img.shields.io/badge/State-Context%20API-EF4444)

## Deployed Link:
- [https://cine-pulse-extended-ulc2.vercel.app/]

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technologies](#-technologies)
- [Folder Structure](#-folder-structure)
- [Prerequisites](#-prerequisites)
- [Setup Instructions](#-setup-instructions)
- [Environment Configuration](#-environment-configuration)
- [Run & Build Instructions](#-run--build-instructions)
- [Global State Explanation](#-global-state-explanation)
- [Prop-Drilling Refactor Explained](#-prop-drilling-refactor-explained)
- [Loading States](#-loading-states)
- [Empty States](#-empty-states)
- [Favorites & localStorage](#-favorites--localstorage)
- [API Usage](#-api-usage)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## 🌌 Overview

CinePulse lets users search movies, series, and episodes in real time via the OMDb API, filter results by type, and save favorites that persist across browser sessions using `localStorage`. The app is built around **two React Context providers** that hold all shared state, so components consume data directly instead of receiving it through long prop chains.

This project builds on an earlier version (Movie Explorer) and specifically demonstrates:

```
API → Loading/Skeleton → Results
                  ↓
              Zero Data → Empty State
                  ↓
               Failure → Error State
```

and

```
Multiple Components → React Context API → Shared Global State
```

---

## ✨ Features

- 🔍 **Debounced search** — waits 500ms after typing stops before calling the API
- 🎚️ **Filter by type** — Movies, Series, or Episodes
- ❤️ **Favorites system** — add/remove favorites from any movie card, with a live count badge in the Navbar
- 💾 **Persistent favorites** — saved to `localStorage`, survives page refresh and browser restarts
- 💀 **Skeleton loading state** — every data-fetching UI shows animated placeholder cards, never a blank screen
- ⚠️ **Friendly error handling** — a styled error card with a Retry button if the API call fails
- 📭 **Three distinct empty states** — before any search, zero search results, and zero favorites — each with its own message and icon
- 📱 **Fully responsive** — 2-column grid on mobile, up to 5-column on large desktop
- 🎨 **Polished dark cinematic theme** — consistent spacing, typography, hover effects, and subtle animations
- ♿ **Accessible** — semantic HTML, alt text, visible focus states, ARIA labels

---

## 🛠️ Technologies

| Category | Technology |
|---|---|
| Framework | React 18 + Vite |
| Global State | React Context API (`MovieContext`, `FavoritesContext`) |
| Styling | CSS Modules (no Tailwind / Bootstrap / MUI) |
| HTTP Client | Axios |
| Icons | React Icons |
| Persistence | Browser `localStorage` |
| Data Source | [OMDb API](https://www.omdbapi.com/) |
| Language | JavaScript (no TypeScript) |

**Explicitly not used**, per project requirements: Redux, Zustand, TypeScript, Tailwind, Bootstrap, Material UI.

---

## 📁 Folder Structure

```
cinepulse/
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   └── movieApi.js            # The ONLY file that talks to the network
│   ├── components/
│   │   ├── Navbar/                 # Consumes MovieContext + FavoritesContext
│   │   ├── Hero/
│   │   ├── Filter/                  # Consumes MovieContext directly, zero props
│   │   ├── MovieCard/
│   │   ├── MovieGrid/
│   │   ├── FavoriteButton/          # Consumes FavoritesContext directly
│   │   ├── SkeletonCard/            # Loading state
│   │   ├── ErrorCard/                # Error state + retry
│   │   ├── EmptyState/               # Reusable empty state (3 variants)
│   │   └── Footer/
│   ├── context/
│   │   ├── MovieContext.jsx          # Search, filter, results, loading, error
│   │   └── FavoritesContext.jsx      # Favorites list + localStorage sync
│   ├── pages/
│   │   ├── Home/                      # Search + results page
│   │   └── Favorites/                 # Saved movies page
│   ├── constants/
│   │   └── filters.js
│   ├── styles/                          # Design tokens, reset, global styles
│   ├── App.jsx                           # Simple page switcher (Home / Favorites)
│   └── main.jsx                          # Wraps App in both context providers
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ✅ Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A free **OMDb API key** ([get one here](https://www.omdbapi.com/apikey.aspx))

---

## 📦 Setup Instructions

```bash
# 1. Extract the project (if from a ZIP) or clone it
cd cinepulse

# 2. Install dependencies
npm install
```

---

## 🔑 Environment Configuration

The API key is loaded from an environment variable — it is **never** hardcoded in any component and **never** committed to version control.

1. Copy `.env.example` and rename the copy to `.env`
2. Get a free key at [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) (check your email to activate it)
3. Paste your key into `.env`:
   ```
   VITE_OMDB_API_KEY=your_real_key_here
   ```
4. `.env` is already listed in `.gitignore` — it will not be pushed to GitHub

> ⚠️ Vite only reads `.env` at server startup. Restart `npm run dev` after creating or editing it.

---

## ▶️ Run & Build Instructions

**Development:**
```bash
npm run dev
```
Open `http://localhost:5173`

**Production build:**
```bash
npm run build
```
Outputs optimized files to `/dist`. This has been verified to build with **zero errors**.

**Preview the production build locally:**
```bash
npm run preview
```

---

## 🧠 Global State Explanation

CinePulse uses **two separate Context providers**, each owning one clear slice of shared state — kept separate on purpose, so unrelated updates don't cause unrelated re-renders:

### `MovieContext` (`src/context/MovieContext.jsx`)
Owns: search query, debounced query, active filter, fetched movies, loading flag, error message, and whether a search has been made yet. It also contains the actual `useEffect` that calls the OMDb API whenever the debounced query or filter changes — so **no component owns fetch logic itself**, they just read the resulting state.

### `FavoritesContext` (`src/context/FavoritesContext.jsx`)
Owns: the list of favorited movies, and functions to add/remove/toggle a favorite. It syncs to `localStorage` automatically via a `useEffect` any time the favorites array changes, and reads from `localStorage` once on initial load using a lazy `useState` initializer.

Both providers wrap the entire app in `main.jsx`:
```jsx
<FavoritesProvider>
  <MovieProvider>
    <App />
  </MovieProvider>
</FavoritesProvider>
```

Any component anywhere in the tree can access this state with a single line:
```jsx
const { query, setQuery } = useMovieContext();
const { favorites, toggleFavorite } = useFavorites();
```

---

## 🔄 Prop-Drilling Refactor Explained

Two features were specifically refactored to use Context instead of passing data down through multiple component layers:

### 1. Search & Filter state (previously: `Home` → `Navbar`/`Filter` via props)
In the earlier version of this app, `Home.jsx` held `searchTerm` and `filterType` in local state and had to pass both values *and* their setter functions down as props to `Navbar` and `Filter`. Now:
- `Navbar` calls `useMovieContext()` directly to read/update `query`
- `Filter` calls `useMovieContext()` directly to read/update `filterType` — **it now takes zero props at all**
- `Home` just reads the *results* (`movies`, `loading`, `error`) from the same context — it no longer owns or passes down any search state

### 2. Favorites state (previously would have required: `App` → `Navbar` + `MovieGrid` → `MovieCard` via props)
Without Context, the favorites array and toggle function would need to be lifted to `App.jsx` and threaded through three separate prop chains: into `Navbar` (to show the count), into `MovieGrid` then into every `MovieCard` (to show/toggle the heart icon), and into the `Favorites` page. Instead:
- `Navbar` calls `useFavorites()` directly for the live count badge
- `FavoriteButton` (used inside every `MovieCard`) calls `useFavorites()` directly to check and toggle favorite status
- `FavoritesPage` calls `useFavorites()` directly to list saved movies

In both cases, components that need shared state read it directly from Context, rather than that state being passed down through components that don't otherwise need it.

---

## ⏳ Loading States

Every data-fetching UI shows a **skeleton loader**, never a blank screen or plain "Loading..." text:

- The Home page renders 10 shimmering `SkeletonCard` components (matching the real `MovieCard` layout) while `loading` is `true` in `MovieContext`
- Skeleton cards use a CSS gradient animation (`shimmer`) rather than a spinner, so there's zero layout shift when real data replaces them

---

## 📭 Empty States

The reusable `EmptyState` component is used in **three distinct situations**, each with its own icon, title, and message:

| Situation | Where | Message |
|---|---|---|
| Before any search | Home page, on first load | "Start Exploring — Search for a movie, series, or episode above to get started." |
| Search returns zero results | Home page, after a search | "No Movies Found — Try another search." |
| No favorites saved yet | Favorites page | "No Favorites Yet — Tap the heart icon on any movie card to save it here." |

---

## ❤️ Favorites & localStorage

- Every `MovieCard` has a heart-shaped `FavoriteButton` in the top-left corner of the poster
- Clicking it calls `toggleFavorite(movie)` from `FavoritesContext`, which adds or removes that movie from the `favorites` array
- The full movie object (poster, title, year, type, imdbID) is stored — so the Favorites page can display saved movies **without needing to re-fetch them from the API**
- A `useEffect` inside `FavoritesContext` writes the favorites array to `localStorage` (key: `cinepulse_favorites`) every time it changes
- On app load, `FavoritesContext` reads from `localStorage` once using a lazy `useState` initializer — so favorites persist across page refreshes and browser restarts
- The Navbar shows a live badge with the current favorites count, sourced directly from context

---

## 🌐 API Usage

All network requests live in a single file: `src/api/movieApi.js`. No component calls Axios directly.

```js
searchMovies(query, type) // returns an array of matching movies
getMovieDetails(imdbID)    // returns full details for one movie (available for future use)
```

OMDb returns HTTP 200 even when a search fails (e.g. `{"Response":"False","Error":"Movie not found!"}`) rather than a standard error code — `movieApi.js` checks for this and throws manually, so the rest of the app can handle it with a normal `try/catch`.

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```
Add `VITE_OMDB_API_KEY` under **Project Settings → Environment Variables** in the Vercel dashboard — your local `.env` file is never uploaded, so this step is required for the deployed site to fetch movies.

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```
Add `VITE_OMDB_API_KEY` under **Site settings → Environment variables**.

---

## 🐛 Troubleshooting

| Issue | Fix |
|---|---|
| "Invalid API key" error | Confirm `.env` exists (not just `.env.example`) with your real key, then restart `npm run dev` |
| Blank white page | Open DevTools (F12) → Console tab for the actual runtime error |
| Deployed site shows no movies | Add `VITE_OMDB_API_KEY` as an environment variable in your hosting provider's dashboard, then redeploy |
| Favorites disappear after refresh | Check that your browser isn't blocking `localStorage` (common in private/incognito mode) |
| `Failed to resolve import` | Confirm the file exists at the exact path and casing used in the import |

---

## 📄 License

This project was built for educational purposes as part of a Full Stack Web Development Internship.

---

Built with ❤️ by **Your Name**
