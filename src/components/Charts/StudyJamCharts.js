import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import { useTheme } from '@mui/material/styles';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// Register ChartJS modules
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function StudyJamCharts({ data }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Helper to parse safe integers
  const getIntVal = (val) => {
    const parsed = parseInt(val, 10);
    return isNaN(parsed) ? 0 : parsed;
  };

  // Compute Metrics for Charts
  let completedBothCount = 0;
  let inProgressCount = 0;
  let notStartedCount = 0;

  let totalCourses = 0;
  let totalBadges = 0;
  let totalGenAI = 0;

  data.forEach((student) => {
    const courses = getIntVal(student['# of Courses Completed']);
    const badges = getIntVal(student['# of Skill Badges Completed']);
    const genAI = getIntVal(student['# of GenAI Game Completed']);
    const completedBoth = student['Total Completions of both Pathways']?.trim().toLowerCase() === 'yes';

    totalCourses += courses;
    totalBadges += badges;
    totalGenAI += genAI;

    if (completedBoth) {
      completedBothCount++;
    } else if (courses > 0 || badges > 0 || genAI > 0) {
      inProgressCount++;
    } else {
      notStartedCount++;
    }
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: isDark ? '#94a3b8' : '#475569',
          font: {
            family: 'Outfit, sans-serif',
            size: 12,
          },
        },
      },
      tooltip: {
        titleFont: { family: 'Outfit, sans-serif' },
        bodyFont: { family: 'Outfit, sans-serif' },
      },
    },
    scales: {
      x: {
        grid: {
          color: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#475569',
          font: { family: 'Outfit, sans-serif' },
        },
      },
      y: {
        grid: {
          color: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#475569',
          font: { family: 'Outfit, sans-serif' },
        },
      },
    },
  };

  // 1. Doughnut Chart Data
  const doughnutData = {
    labels: ['Completed Both Pathways', 'In Progress', 'Not Started'],
    datasets: [
      {
        data: [completedBothCount, inProgressCount, notStartedCount],
        backgroundColor: [
          '#34A853', // Google Green
          '#4285F4', // Google Blue
          isDark ? '#1e293b' : '#e2e8f0', // Inactive Gray
        ],
        borderColor: isDark ? '#131c2e' : '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  // 2. Bar Chart Data
  const barData = {
    labels: ['Courses Completed', 'Skill Badges Completed', 'GenAI Games Completed'],
    datasets: [
      {
        label: 'Total Milestone Completions',
        data: [totalCourses, totalBadges, totalGenAI],
        backgroundColor: [
          '#4285F4', // Google Blue
          '#FBBC05', // Google Yellow
          '#EA4335', // Google Red
        ],
        borderRadius: 8,
        borderWidth: 0,
        barThickness: 32,
      },
    ],
  };

  return (
    <Grid container spacing={3} id="analytics-section" sx={{ mb: 4 }}>
      {/* Doughnut Chart */}
      <Grid item xs={12} md={6}>
        <Card sx={{ height: 400, display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Completion Status Distribution
            </Typography>
            <Box sx={{ flexGrow: 1, position: 'relative', minHeight: 250 }}>
              <Doughnut 
                data={doughnutData} 
                options={{
                  ...chartOptions,
                  scales: {}, // Remove grids for doughnut
                }} 
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Bar Chart */}
      <Grid item xs={12} md={6}>
        <Card sx={{ height: 400, display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Milestone Breakdown Sum
            </Typography>
            <Box sx={{ flexGrow: 1, position: 'relative', minHeight: 250 }}>
              <Bar data={barData} options={chartOptions} />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
