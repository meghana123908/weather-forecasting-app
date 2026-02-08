import React from 'react';
import { Button, Tooltip } from '@mui/material';
import { useTemperature } from '../../context/TemperatureContext';

const TemperatureToggle = () => {
  const { isCelsius, toggleUnit } = useTemperature();

  return (
    <Tooltip title="Toggle Temperature Unit">
      <Button
        onClick={toggleUnit}
        variant="outlined"
        size="small"
        sx={{
          color: 'white',
          borderColor: 'white',
          minWidth: '60px',
          '&:hover': {
            borderColor: '#2d95bd',
            backgroundColor: 'rgba(45, 149, 189, 0.1)',
          },
        }}
      >
        {isCelsius ? '°C' : '°F'}
      </Button>
    </Tooltip>
  );
};

export default TemperatureToggle;
