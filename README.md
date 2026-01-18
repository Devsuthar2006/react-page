# Single Page Application (SPA)

A modern React-based Single Page Application with smooth navigation and state management.

## Features

- ✅ **React Router DOM** - Client-side routing without page reloads
- ✅ **React Context API** - Global state management across all pages
- ✅ **Smooth Page Transitions** - Animated transitions between pages
- ✅ **Dark Mode Support** - Toggle between light and dark themes
- ✅ **Persistent State** - User data and preferences saved in localStorage
- ✅ **Page Visit Tracking** - Automatic tracking of navigation visits
- ✅ **Responsive Design** - Works seamlessly on all device sizes
- ✅ **Three Pages** - Home, About, and Contact pages with full functionality

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
```

Creates an optimized production build in the `build` folder.

## Deployment

### Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `build`
5. Netlify will automatically detect `netlify.toml`

### Vercel

1. Push your code to GitHub
2. Import your repository to Vercel
3. Vercel will automatically detect the React app
4. The `vercel.json` file handles routing configuration

## Pages

- **Home**: Welcome page with user information and features
- **About**: Information about the application and technologies
- **Contact**: Contact form and information

