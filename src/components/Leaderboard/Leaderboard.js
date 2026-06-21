import React, { useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Paper from '@mui/material/Paper';
import TablePagination from '@mui/material/TablePagination';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import LaunchIcon from '@mui/icons-material/Launch';
import SearchBar from '../Searchbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function Leaderboard({ students }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('rank');
  const [order, setOrder] = useState('asc');

  // Compute ranks dynamically on input list
  // Sorting rule: Pathways completed (Yes > No) -> Courses Completed desc -> Skill Badges desc -> GenAI desc
  const getInt = (val) => {
    const p = parseInt(val, 10);
    return isNaN(p) ? 0 : p;
  };

  const rankedStudents = [...students]
    .sort((a, b) => {
      const aComp = a['Total Completions of both Pathways']?.trim().toLowerCase() === 'yes' ? 1 : 0;
      const bComp = b['Total Completions of both Pathways']?.trim().toLowerCase() === 'yes' ? 1 : 0;
      if (bComp !== aComp) return bComp - aComp;

      const aCourses = getInt(a['# of Courses Completed']);
      const bCourses = getInt(b['# of Courses Completed']);
      if (bCourses !== aCourses) return bCourses - aCourses;

      const aBadges = getInt(a['# of Skill Badges Completed']);
      const bBadges = getInt(b['# of Skill Badges Completed']);
      if (bBadges !== aBadges) return bBadges - aBadges;

      const aGen = getInt(a['# of GenAI Game Completed']);
      const bGen = getInt(b['# of GenAI Game Completed']);
      return bGen - aGen;
    })
    .map((student, idx) => ({
      ...student,
      rank: idx + 1,
    }));

  // Filtering
  const filteredStudents = rankedStudents.filter((student) => {
    const name = student['Student Name']?.toLowerCase() || '';
    const email = student['Student Email']?.toLowerCase() || '';
    const status = student['Enrolment Status']?.toLowerCase() || '';
    const query = searchQuery.toLowerCase();
    return name.includes(query) || email.includes(query) || status.includes(query);
  });

  // Sorting Handler
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const comparator = (a, b) => {
    let valA = a[orderBy];
    let valB = b[orderBy];

    // Handle number comparisons
    if (['rank', '# of Courses Completed', '# of Skill Badges Completed', '# of GenAI Game Completed'].includes(orderBy)) {
      valA = getInt(valA);
      valB = getInt(valB);
      return order === 'asc' ? valA - valB : valB - valA;
    }

    // String comparisons
    valA = (valA || '').toString().toLowerCase();
    valB = (valB || '').toString().toLowerCase();
    if (valA < valB) return order === 'asc' ? -1 : 1;
    if (valA > valB) return order === 'asc' ? 1 : -1;
    return 0;
  };

  const sortedStudents = [...filteredStudents].sort(comparator);

  // Pagination Handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setPage(0);
  };

  const handleCancelSearch = () => {
    setSearchQuery('');
    setPage(0);
  };

  const columns = [
    { id: 'rank', label: 'Rank', minWidth: 60, align: 'center' },
    { id: 'Student Name', label: 'Student Name', minWidth: 180, align: 'left' },
    { id: 'Enrolment Status', label: 'Status', minWidth: 120, align: 'center' },
    { id: '# of Courses Completed', label: 'Courses Completed', minWidth: 130, align: 'center' },
    { id: '# of Skill Badges Completed', label: 'Skill Badges Completed', minWidth: 140, align: 'center' },
    { id: '# of GenAI Game Completed', label: 'GenAI Games Completed', minWidth: 140, align: 'center' },
    { id: 'Total Completions of both Pathways', label: 'Completed Pathways', minWidth: 150, align: 'center' },
    { id: 'Redemption Status', label: 'Redemption Status', minWidth: 130, align: 'center' },
    { id: 'Google Cloud Skills Boost Profile URL', label: 'Profile Link', minWidth: 110, align: 'center' },
  ];

  return (
    <Box sx={{ width: '100%', mb: 4 }} id="leaderboard-section">
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        Participant Leaderboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Rankings are sorted by total pathway completions, followed by courses, skill badges, and games completed.
      </Typography>
      
      <SearchBar 
        value={searchQuery} 
        handleChange={handleSearchChange} 
        cancelSearch={handleCancelSearch} 
      />

      <TableContainer 
        component={Paper} 
        sx={{ 
          maxHeight: 650,
          borderRadius: 3,
          boxShadow: (theme) => theme.palette.mode === 'dark' 
            ? '0 4px 20px 0 rgba(0, 0, 0, 0.3)' 
            : '0 4px 20px 0 rgba(0, 0, 0, 0.03)',
        }}
      >
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth, fontWeight: 700, fontSize: '0.85rem' }}
                  sortDirection={orderBy === column.id ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === column.id}
                    direction={orderBy === column.id ? order : 'asc'}
                    onClick={() => handleRequestSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedStudents
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => {
                const statusColor = row['Enrolment Status'] === 'All Good' ? 'success' : 'error';
                const pathwaysCompleted = row['Total Completions of both Pathways']?.trim().toLowerCase() === 'yes';
                const redemptionCompleted = row['Redemption Status']?.trim().toLowerCase() === 'yes';

                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row['Student Email'] || index}>
                    {/* Rank */}
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      {row.rank}
                    </TableCell>
                    
                    {/* Student Name */}
                    <TableCell align="left">
                      <Box>
                        <Typography sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                          {row['Student Name']}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row['Student Email']}
                        </Typography>
                      </Box>
                    </TableCell>

                    {/* Status */}
                    <TableCell align="center">
                      <Chip 
                        label={row['Enrolment Status'] || 'Unknown'} 
                        color={statusColor} 
                        size="small"
                        variant={statusColor === 'success' ? 'filled' : 'outlined'}
                        sx={{ fontWeight: 600, fontSize: '0.75rem' }}
                      />
                    </TableCell>

                    {/* Courses */}
                    <TableCell align="center" sx={{ fontWeight: 500 }}>
                      {row['# of Courses Completed']}
                    </TableCell>

                    {/* Skill Badges */}
                    <TableCell align="center" sx={{ fontWeight: 500 }}>
                      {row['# of Skill Badges Completed']}
                    </TableCell>

                    {/* GenAI Games */}
                    <TableCell align="center" sx={{ fontWeight: 500 }}>
                      {row['# of GenAI Game Completed']}
                    </TableCell>

                    {/* Pathways Completed */}
                    <TableCell align="center">
                      <Chip 
                        label={pathwaysCompleted ? 'Completed' : 'Pending'} 
                        color={pathwaysCompleted ? 'success' : 'default'}
                        size="small"
                        sx={{ fontWeight: 600, fontSize: '0.75rem' }}
                      />
                    </TableCell>

                    {/* Redemption Status */}
                    <TableCell align="center">
                      <Chip 
                        label={redemptionCompleted ? 'Redeemed' : 'No'} 
                        color={redemptionCompleted ? 'primary' : 'default'}
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 600, fontSize: '0.75rem' }}
                      />
                    </TableCell>

                    {/* Profile URL */}
                    <TableCell align="center">
                      {row['Google Cloud Skills Boost Profile URL'] ? (
                        <Link 
                          href={row['Google Cloud Skills Boost Profile URL']} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}
                        >
                          Profile <LaunchIcon fontSize="inherit" />
                        </Link>
                      ) : (
                        '-'
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      
      <TablePagination
        rowsPerPageOptions={[10, 25, 50, 100]}
        component="div"
        count={sortedStudents.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}
