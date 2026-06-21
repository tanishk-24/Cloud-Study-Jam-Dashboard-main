import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import PeopleIcon from '@mui/icons-material/People';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

import datacsv from '../../components/data/data.csv';
import WelcomeMsg from '../../components/WelcomeMsg/WelcomeMsg';
import StudyJamCharts from '../../components/Charts/StudyJamCharts';
import Leaderboard from '../../components/Leaderboard/Leaderboard';

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    validProfiles: 0,
    completions: 0,
    redemptions: 0,
  });

  useEffect(() => {
    fetch(datacsv)
      .then((res) => res.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const data = results.data || [];
            setStudents(data);

            // Compute statistics
            let validCount = 0;
            let completedBothCount = 0;
            let redemptionCount = 0;

            data.forEach((student) => {
              if (student['Enrolment Status']?.trim() === 'All Good') {
                validCount++;
              }
              if (student['Total Completions of both Pathways']?.trim().toLowerCase() === 'yes') {
                completedBothCount++;
              }
              if (student['Redemption Status']?.trim().toLowerCase() === 'yes') {
                redemptionCount++;
              }
            });

            setStats({
              total: data.length,
              validProfiles: validCount,
              completions: completedBothCount,
              redemptions: redemptionCount,
            });
            setLoading(false);
          },
          error: (error) => {
            console.error('Error parsing CSV:', error);
            setLoading(false);
          }
        });
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress size={50} thickness={4} />
      </Box>
    );
  }

  const metricCards = [
    {
      title: 'Total Enrolled',
      value: stats.total,
      subtitle: 'Registered Students',
      icon: <PeopleIcon sx={{ fontSize: 32 }} />,
      color: '#4285F4', // Google Blue
    },
    {
      title: 'Valid Profiles',
      value: stats.validProfiles,
      subtitle: `${((stats.validProfiles / stats.total) * 100).toFixed(1)}% Profile Health`,
      icon: <VerifiedUserIcon sx={{ fontSize: 32 }} />,
      color: '#0F9D58', // Google Green
    },
    {
      title: 'Pathways Completed',
      value: stats.completions,
      subtitle: `${((stats.completions / stats.total) * 100).toFixed(1)}% Completion Rate`,
      icon: <EmojiEventsIcon sx={{ fontSize: 32 }} />,
      color: '#F4B400', // Google Yellow
    },
    {
      title: 'Keys Redeemed',
      value: stats.redemptions,
      subtitle: `${((stats.redemptions / stats.total) * 100).toFixed(1)}% Redemption Rate`,
      icon: <CardGiftcardIcon sx={{ fontSize: 32 }} />,
      color: '#DB4437', // Google Red
    },
  ];

  return (
    <Box id="dashboard-hero" sx={{ mt: 1 }}>
      {/* Welcome Card */}
      <WelcomeMsg />

      {/* Date & Time display */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, ml: 0.5 }}>
        <CalendarTodayIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          Report generated as of October 26, 2023
        </Typography>
      </Box>

      {/* Metrics Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metricCards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Card sx={{ position: 'relative', overflow: 'hidden' }}>
              {/* Colored top border accent */}
              <Box sx={{ height: 4, width: '100%', bgcolor: card.color }} />
              <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 3 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {card.title}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                    {card.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                    {card.subtitle}
                  </Typography>
                </Box>
                <Avatar 
                  sx={{ 
                    bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', 
                    color: card.color,
                    width: 56, 
                    height: 56 
                  }}
                >
                  {card.icon}
                </Avatar>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Section */}
      <StudyJamCharts data={students} />

      {/* Leaderboard Section */}
      <Leaderboard students={students} />
    </Box>
  );
}