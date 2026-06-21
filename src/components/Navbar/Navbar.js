import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import CloudIcon from '@mui/icons-material/Cloud';

export default function Navbar({ isDarkMode, toggleTheme, toggleSidebar }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAvatarClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleAvatarClose();
    navigate('/login');
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backdropFilter: 'blur(10px)',
        bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(19, 28, 46, 0.85)' : 'rgba(255, 255, 255, 0.85)',
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        color: 'text.primary',
        boxShadow: 'none',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            color="inherit"
            aria-label="Toggle Sidebar"
            edge="start"
            onClick={toggleSidebar}
            sx={{ mr: 1 }}
          >
            <MenuIcon />
          </IconButton>
          
          {/* Logo container */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <CloudIcon color="primary" sx={{ fontSize: 28 }} />
            <Box>
              <Typography 
                variant="h6" 
                noWrap 
                component="div" 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: '1.1rem',
                  lineHeight: 1.2,
                  background: 'linear-gradient(45deg, #4285F4 30%, #EA4335 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                GDSC IIT Kanpur
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  display: { xs: 'none', sm: 'block' },
                  fontWeight: 500, 
                  color: 'text.secondary',
                  letterSpacing: '0.05em' 
                }}
              >
                CLOUD STUDY JAM TRACKER
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Theme switcher */}
          <IconButton onClick={toggleTheme} color="inherit">
            {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>

          {/* Profile Avatar */}
          <IconButton onClick={handleAvatarClick} size="small" sx={{ p: 0 }}>
            <Avatar 
              alt="Admin" 
              src="/gdsc-logo.png" 
              sx={{ 
                width: 38, 
                height: 38,
                border: (theme) => `2px solid ${theme.palette.primary.main}`,
              }} 
            />
          </IconButton>

          <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={handleAvatarClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <Box sx={{ py: 1, minWidth: 150 }}>
              <MenuItem onClick={handleLogout} sx={{ fontWeight: 500 }}>
                Sign Out
              </MenuItem>
            </Box>
          </Popover>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
