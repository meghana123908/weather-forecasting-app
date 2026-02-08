import React from 'react';
import { Box, Typography, Button, Card, CardContent, Alert, AlertTitle } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const ApiKeyError = ({ errorMessage }) => {
  const isApiKeyError = errorMessage?.includes('API') || errorMessage?.includes('key') || errorMessage?.includes('401') || errorMessage?.includes('429');

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 3,
        maxWidth: '800px',
        margin: '0 auto',
      }}
    >
      <ErrorOutlineIcon sx={{ fontSize: 80, color: '#ff6b6b', mb: 2 }} />
      
      <Typography
        variant="h4"
        sx={{
          color: 'white',
          fontFamily: 'Poppins',
          fontWeight: 600,
          mb: 2,
          textAlign: 'center',
        }}
      >
        {isApiKeyError ? '🔑 API Key Required' : '⚠️ Unable to Load Weather Data'}
      </Typography>

      <Alert severity="error" sx={{ mb: 3, width: '100%' }}>
        <AlertTitle sx={{ fontWeight: 'bold' }}>Error Details</AlertTitle>
        {errorMessage || 'Something went wrong. Please try again.'}
      </Alert>

      {isApiKeyError && (
        <Card
          sx={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            width: '100%',
            mb: 3,
          }}
        >
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <VpnKeyIcon sx={{ color: '#4dabf7', mr: 1 }} />
              <Typography
                variant="h6"
                sx={{ color: 'white', fontFamily: 'Poppins', fontWeight: 600 }}
              >
                How to Fix This (5 Minutes)
              </Typography>
            </Box>

            <Box sx={{ color: 'rgba(255, 255, 255, 0.9)', mb: 2 }}>
              <Typography variant="body1" sx={{ mb: 2, fontWeight: 600 }}>
                Step 1: Get Your FREE API Key
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, pl: 2 }}>
                1. Go to OpenWeatherMap.org
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, pl: 2 }}>
                2. Click "Sign Up" and create account
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, pl: 2 }}>
                3. Verify your email
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, pl: 2 }}>
                4. Copy your API key from the dashboard
              </Typography>

              <Typography variant="body1" sx={{ mb: 2, fontWeight: 600 }}>
                Step 2: Add API Key to Project
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, pl: 2 }}>
                • Open <code style={{ background: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '4px' }}>.env</code> file
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, pl: 2 }}>
                • Replace <code style={{ background: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '4px' }}>YOUR_API_KEY_HERE</code> with your actual key
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, pl: 2 }}>
                • Restart the server (Ctrl+C, then npm start)
              </Typography>

              <Alert severity="warning" sx={{ mt: 2 }}>
                <AlertTitle>⏱️ Important!</AlertTitle>
                API key takes 10-15 minutes to activate after creation. Please wait if you just created it!
              </Alert>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
              <Button
                variant="contained"
                startIcon={<OpenInNewIcon />}
                href="https://openweathermap.org/api"
                target="_blank"
                sx={{
                  background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                  color: 'white',
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(45deg, #1976D2 30%, #00ACC1 90%)',
                  },
                }}
              >
                Get Free API Key
              </Button>

              <Button
                variant="outlined"
                href="https://github.com/Amin-Awinti/the-weather-forecasting/blob/main/API_KEY_SETUP.md"
                target="_blank"
                sx={{
                  color: 'white',
                  borderColor: 'white',
                  '&:hover': {
                    borderColor: '#2d95bd',
                    background: 'rgba(45, 149, 189, 0.1)',
                  },
                }}
              >
                View Setup Guide
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      <Typography
        variant="body2"
        sx={{
          color: 'rgba(255, 255, 255, 0.7)',
          textAlign: 'center',
          mb: 2,
        }}
      >
        Need help? Check the <strong>API_KEY_SETUP.md</strong> file in the project root for detailed instructions.
      </Typography>
    </Box>
  );
};

export default ApiKeyError;
