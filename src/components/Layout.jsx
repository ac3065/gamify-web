import React, { useState } from 'react';
import Header from './Header';
import SubHeader from './SubHeader';
import LeftSidebar from './LeftSidebar';
import MainContent from './MainContent.jsx';
import RightSidebar from './RightSidebar';
import BottomNavigation from './BottomNavigation';
import MobileMenu from './MobileMenu';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* HEADER */}
      <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

      {/* CATEGORY SCROLL */}
      <SubHeader />

      {/* MAIN LAYOUT */}
      <div className="flex">

        {/* SIDEBAR — hidden on mobile, visible on desktop */}
        <LeftSidebar className="hidden lg:block" />

        {/* MAIN CONTENT — takes remaining space, never full width */}
        <div className="flex-1 min-w-0">
          <MainContent />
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