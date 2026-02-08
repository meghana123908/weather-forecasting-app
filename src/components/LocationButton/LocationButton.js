import React from 'react';
import { IconButton, Tooltip, CircularProgress } from '@mui/material';
import MyLocationIcon from '@mui/icons-material/MyLocation';

const LocationButton = ({ onClick, loading }) => {
  return (
    <Tooltip title="Use My Location">
      <IconButton
        onClick={onClick}
        disabled={loading}
        sx={{
          color: 'white',
          '&:hover': {
            color: '#2d95bd',
          },
        }}
      >
        {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : <MyLocationIcon />}
      </IconButton>
    </Tooltip>
  );
};

export default LocationButton;
