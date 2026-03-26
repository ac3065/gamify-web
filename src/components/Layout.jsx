import React, { useState } from 'react';
import Header from './Header';
import SubHeader from './SubHeader';
import LeftSidebar from './LeftSidebar';
import MainContent from './MainContent.jsx';
import BottomNavigation from './BottomNavigation';
import MobileMenu from './MobileMenu';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white text-black">
      {/* HEADER */}
      <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

      {/* CATEGORY SCROLL */}
      <div className="shrink-0">
        <SubHeader />
      </div>

      {/* MAIN LAYOUT — fills viewport below header stack; no document scroll */}
      <div className="flex min-h-0 flex-1 flex-row overflow-hidden">
        {/* SIDEBAR — desktop only; own scroll; mobile uses hamburger + MobileMenu */}
        <LeftSidebar />

        {/* MAIN CONTENT — independent vertical scroll */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth pb-20 lg:pb-0">
            <MainContent />
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <BottomNavigation className="lg:hidden fixed bottom-0 left-0 w-full z-50" />

      {/* MOBILE MENU (DRAWER) */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </div>
  );
};

export default Layout;