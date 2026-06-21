import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(1.5),
  width: '100%',
  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#f1f5f9',
  border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`,
  transition: 'all 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(1),
  '&:focus-within': {
    border: `1px solid ${theme.palette.primary.main}`,
    boxShadow: `0 0 0 2px ${theme.palette.mode === 'dark' ? 'rgba(66, 133, 244, 0.2)' : 'rgba(66, 133, 244, 0.15)'}`,
  }
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.2, 1, 1.2, 1),
    fontSize: '0.95rem',
  },
}));

export default function Searchbar({ value, handleChange, cancelSearch }) {
  return (
    <SearchContainer>
      <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
      <StyledInputBase
        placeholder="Search students by name, status, or emails..."
        onChange={(event) => handleChange(event.target.value)}
        value={value}
      />
      {value && cancelSearch && (
        <IconButton size="small" onClick={cancelSearch} sx={{ color: 'text.secondary' }}>
          <ClearIcon fontSize="small" />
        </IconButton>
      )}
    </SearchContainer>
  );
}
