import React from 'react';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import NavMenu from '../components/common/NavMenu';

const NavBar = () => {
  return (
    <header className="w-full p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <div className="font-bold text-lg">
            Logo
          </div>

          {/* Desktop Menu */}
          <div>
            <NavMenu/>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-3">
            <LanguageSwitcher />
          </div>

        </div>
      </div>
    </header>
  );
};

export default NavBar;