import React from 'react';
import { Box, Grid, Card, CardContent, Typography } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const IndianCitiesWeather = ({ onCitySelect }) => {
  const majorIndianCities = [
    { name: 'Mumbai', lat: 19.0760, lon: 72.8777, state: 'Maharashtra' },
    { name: 'Delhi', lat: 28.7041, lon: 77.1025, state: 'Delhi' },
    { name: 'Bangalore', lat: 12.9716, lon: 77.5946, state: 'Karnataka' },
    { name: 'Hyderabad', lat: 17.3850, lon: 78.4867, state: 'Telangana' },
    { name: 'Chennai', lat: 13.0827, lon: 80.2707, state: 'Tamil Nadu' },
    { name: 'Kolkata', lat: 22.5726, lon: 88.3639, state: 'West Bengal' },
    { name: 'Pune', lat: 18.5204, lon: 73.8567, state: 'Maharashtra' },
    { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714, state: 'Gujarat' },
    { name: 'Jaipur', lat: 26.9124, lon: 75.7873, state: 'Rajasthan' },
    { name: 'Lucknow', lat: 26.8467, lon: 80.9462, state: 'Uttar Pradesh' },
    { name: 'Chandigarh', lat: 30.7333, lon: 76.7794, state: 'Chandigarh' },
    { name: 'Kochi', lat: 9.9312, lon: 76.2673, state: 'Kerala' },
  ];

  const handleCityClick = (city) => {
    onCitySelect({
      label: `${city.name}, ${city.state}, IN`,
      value: `${city.lat} ${city.lon}`,
    });
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: 'white',
          fontFamily: 'Poppins',
          fontWeight: 600,
          mb: 2,
          textAlign: 'center',
        }}
      >
        🇮🇳 Popular Indian Cities
      </Typography>
      <Grid container spacing={2}>
        {majorIndianCities.map((city) => (
          <Grid item xs={6} sm={4} md={3} lg={2} key={city.name}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.2)',
                  transform: 'translateY(-5px)',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                },
              }}
              onClick={() => handleCityClick(city)}
            >
              <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
                  <LocationOnIcon sx={{ color: '#2d95bd', fontSize: 20, mr: 0.5 }} />
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'white',
                      fontWeight: 600,
                      fontSize: { xs: '0.85rem', sm: '0.95rem' },
                      fontFamily: 'Poppins',
                    }}
                  >
                    {city.name}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontSize: { xs: '0.7rem', sm: '0.75rem' },
                    display: 'block',
                    textAlign: 'center',
                  }}
                >
                  {city.state}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default IndianCitiesWeather;
