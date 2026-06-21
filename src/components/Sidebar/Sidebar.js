import React from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import BarChartIcon from '@mui/icons-material/BarChart';
import SchoolIcon from '@mui/icons-material/School';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

const drawerWidth = 240;

export default function Sidebar({ isOpen }) {
  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon color="primary" />, target: 'dashboard-hero' },
    { text: 'Leaderboard', icon: <LeaderboardIcon color="secondary" />, target: 'leaderboard-section' },
    { text: 'Analytics & Charts', icon: <BarChartIcon color="warning" />, target: 'analytics-section' },
  ];

  const externalLinks = [
    { text: 'Cloud Skills Boost', icon: <SchoolIcon color="info" />, url: 'https://www.cloudskillsboost.google/' },
    { text: 'Redemption Portal', icon: <CardGiftcardIcon color="error" />, url: 'https://www.cloudskillsboost.google/catalog' },
    { text: 'GDSC Portal', icon: <HelpOutlineIcon />, url: 'https://gdsc.community.dev/indian-institute-of-technology-iit-kanpur/' },
  ];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={isOpen}
      sx={{
        width: isOpen ? drawerWidth : 0,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: 'background.paper',
          borderRight: (theme) => `1px solid ${theme.palette.divider}`,
          boxShadow: 'none',
          transition: 'width 0.2s ease-in-out',
        },
      }}
    >
      <Toolbar /> {/* Offsets height of fixed Navbar */}
      <Box sx={{ overflow: 'auto', px: 2, py: 3 }}>
        <Typography 
          variant="overline" 
          sx={{ px: 2, fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1 }}
        >
          Navigation
        </Typography>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                onClick={() => handleScrollTo(item.target)}
                sx={{
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        <Typography 
          variant="overline" 
          sx={{ px: 2, fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1 }}
        >
          Resources
        </Typography>
        <List>
          {externalLinks.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component="a" 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer"
                sx={{
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}