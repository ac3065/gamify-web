# Sports Exchange Platform - ReddyBook

A modern sports betting exchange platform built with React.js and Tailwind CSS, inspired by professional betting platforms.

## Features (Stage 1 - Foundation)

### Layout Components
- **Sticky Navigation Header**: Logo, search bar, login/signup buttons
- **Sub-Header/Marquee**: Scrolling news and category tabs (Cricket, Football, Tennis, Casino)
- **Three-Column Desktop Layout**:
  - Left Sidebar: All sports and quick links
  - Main Content: Banners and live events grid
  - Right Sidebar: Bet slip panel
- **Responsive Mobile Design**: Bottom navigation bar and hamburger menu

### Design
- Dark theme with `#0e121a` background
- Yellow (`#ffcc00`) and Green (`#10b981`) accent colors
- Fully responsive with mobile-first approach
- Smooth transitions and hover effects

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx           # Main layout wrapper
│   ├── Header.jsx           # Top navigation bar
│   ├── SubHeader.jsx        # Category tabs and marquee
│   ├── LeftSidebar.jsx      # Sports list sidebar
│   ├── MainContent.jsx      # Main content area
│   ├── RightSidebar.jsx     # Bet slip sidebar
│   ├── BottomNavigation.jsx # Mobile bottom nav
│   └── MobileMenu.jsx       # Mobile hamburger menu
├── App.js
├── index.js
└── index.css
```

## Technologies Used

- **React 18.2.0**: UI framework
- **Tailwind CSS 3.3.2**: Utility-first CSS framework
- **PostCSS & Autoprefixer**: CSS processing

## Responsive Breakpoints

- Mobile: < 768px (Bottom navigation visible)
- Tablet: 768px - 1024px (Left sidebar hidden)
- Desktop: > 1024px (Full three-column layout)
- Large Desktop: > 1280px (Right sidebar visible)

## Next Steps (Future Stages)

- Add real-time data integration
- Implement betting functionality
- Add user authentication
- Connect to backend API
- Add state management (Redux/Context)
- Implement WebSocket for live updates
