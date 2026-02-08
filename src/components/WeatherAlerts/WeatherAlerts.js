import React from 'react';
import { Alert, AlertTitle, Box } from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';

const WeatherAlerts = ({ weatherData }) => {
  const getWeatherAlerts = (data) => {
    const alerts = [];
    
    if (!data) return alerts;

    // Temperature alerts
    if (data.main?.temp > 35) {
      alerts.push({
        severity: 'error',
        title: 'Heat Wave Alert',
        message: 'Extreme heat detected! Stay hydrated and avoid outdoor activities.',
      });
    } else if (data.main?.temp < 0) {
      alerts.push({
        severity: 'warning',
        title: 'Freezing Temperature',
        message: 'Temperature below freezing. Dress warmly and be cautious of ice.',
      });
    }

    // Wind alerts
    if (data.wind?.speed > 15) {
      alerts.push({
        severity: 'warning',
        title: 'High Wind Alert',
        message: 'Strong winds detected. Secure loose objects and be cautious outdoors.',
      });
    }

    // Rain/Storm alerts
    const weatherCondition = data.weather?.[0]?.main?.toLowerCase();
    if (weatherCondition === 'thunderstorm') {
      alerts.push({
        severity: 'error',
        title: 'Thunderstorm Warning',
        message: 'Thunderstorm in the area. Stay indoors and avoid open areas.',
      });
    } else if (weatherCondition === 'rain') {
      alerts.push({
        severity: 'info',
        title: 'Rain Alert',
        message: 'Rain expected. Carry an umbrella and drive carefully.',
      });
    }

    // Humidity alerts
    if (data.main?.humidity > 80) {
      alerts.push({
        severity: 'info',
        title: 'High Humidity',
        message: 'Very humid conditions. Stay cool and hydrated.',
      });
    }

    return alerts;
  };

  const alerts = getWeatherAlerts(weatherData);

  if (alerts.length === 0) return null;

  return (
    <Box sx={{ mb: 2 }}>
      {alerts.map((alert, index) => (
        <Alert
          key={index}
          severity={alert.severity}
          icon={<WarningIcon />}
          sx={{
            mb: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            '& .MuiAlert-icon': {
              color: alert.severity === 'error' ? '#ff4444' : alert.severity === 'warning' ? '#ffaa00' : '#4dabf7',
            },
          }}
        >
          <AlertTitle sx={{ fontWeight: 'bold' }}>{alert.title}</AlertTitle>
          {alert.message}
        </Alert>
      ))}
    </Box>
  );
};

export default WeatherAlerts;
