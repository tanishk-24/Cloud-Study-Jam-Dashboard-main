import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Navbar from '../components/Navbar/Navbar';
import Sidebar from '../components/Sidebar/Sidebar';

export default function SharedLayout({ isDarkMode, toggleTheme }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
        toggleSidebar={handleToggleSidebar} 
      />
      <Sidebar isOpen={isSidebarOpen} />
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: 3, 
          width: { sm: `calc(100% - ${isSidebarOpen ? 240 : 0}px)` },
          transition: 'width 0.2s ease-in-out, margin 0.2s ease-in-out',
          ml: { sm: isSidebarOpen ? '240px' : '0px' },
        }}
      >
        <Toolbar /> {/* Spaces content below the fixed AppBar */}
        <Outlet />
      </Box>
    </Box>
  );
}
