import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import rightColumnImg from '../../assets/rightColumnImg.png';

export default function WelcomeMsg() {
  return (
    <Card 
      sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'center', 
        justifyContent: 'space-between',
        p: { xs: 3, md: 4 }, 
        background: (theme) => theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #132f5c 0%, #0d1e3d 100%)'
          : 'linear-gradient(135deg, #e8f0fe 0%, #c2ecff 100%)',
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative',
        mb: 3,
        border: 'none',
      }}
    >
      <Box sx={{ flex: 1, pr: { md: 4 }, textAlign: { xs: 'center', md: 'left' } }}>
        <Typography 
          variant="h5" 
          gutterBottom 
          sx={{ 
            fontWeight: 800, 
            color: (theme) => theme.palette.mode === 'dark' ? '#9ec2f7' : '#1a73e8',
          }}
        >
          Google Cloud Study Jam '23 Tracker
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary', 
            lineHeight: 1.6,
            maxWidth: '650px',
            fontSize: '1rem',
          }}
        >
          Welcome to the official progress tracker for GDSC IIT Kanpur. Here you can monitor enrollment statuses, course milestones, skill badge completions, and pathways progress for all registered participants. Use the search bar to locate specific students, or sort by columns to see the top performers on the leaderboard.
        </Typography>
      </Box>
      <Box 
        sx={{ 
          width: { xs: '120px', md: '180px' }, 
          display: 'flex', 
          justifyContent: 'center',
          mt: { xs: 3, md: 0 },
        }}
      >
        <img 
          src={rightColumnImg} 
          alt="Cloud Study Jam Illustration" 
          style={{ 
            width: '100%', 
            height: 'auto', 
            objectFit: 'contain',
            filter: 'drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.1))',
          }} 
        />
      </Box>
    </Card>
  );
}