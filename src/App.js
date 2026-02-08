import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, Link, SvgIcon, Typography, Snackbar, Alert } from '@mui/material';
import Search from './components/Search/Search';
import WeeklyForecast from './components/WeeklyForecast/WeeklyForecast';
import TodayWeather from './components/TodayWeather/TodayWeather';
import { fetchWeatherData } from './api/OpenWeatherService';
import { transformDateFormat } from './utilities/DatetimeUtils';
import UTCDatetime from './components/Reusable/UTCDatetime';
import LoadingBox from './components/Reusable/LoadingBox';
import { ReactComponent as SplashIcon } from './assets/splash-icon.svg';
import Logo from './assets/logo.png';
import ApiKeyError from './components/ApiKeyError/ApiKeyError';
import { ALL_DESCRIPTIONS } from './utilities/DateConstants';
import GitHubIcon from '@mui/icons-material/GitHub';
import {
  getTodayForecastWeather,
  getWeekForecastWeather,
} from './utilities/DataUtils';
import LocationButton from './components/LocationButton/LocationButton';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import TemperatureToggle from './components/TemperatureToggle/TemperatureToggle';
import VoiceButton from './components/VoiceButton/VoiceButton';
import WeatherAlerts from './components/WeatherAlerts/WeatherAlerts';
import IndianCitiesWeather from './components/IndianCitiesWeather/IndianCitiesWeather';
import { useGeolocation } from './hooks/useGeolocation';
import { useVoiceInput } from './hooks/useVoiceInput';
import { useTheme } from './context/ThemeContext';
import { fetchCities } from './api/OpenWeatherService';

function App() {
  const [todayWeather, setTodayWeather] = useState(null);
  const [todayForecast, setTodayForecast] = useState([]);
  const [weekForecast, setWeekForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });
  
  const { location, error: geoError, loading: geoLoading, getLocation } = useGeolocation();
  const { isListening, transcript, startListening } = useVoiceInput();
  const { isDarkMode } = useTheme();

  // Apply dark mode class to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Handle location-based weather
  useEffect(() => {
    if (location) {
      fetchWeatherByCoords(location.latitude, location.longitude, 'Your Location');
    }
  }, [location]);

  // Handle voice input
  useEffect(() => {
    const handleVoiceSearch = async (cityName) => {
      try {
        const data = await fetchCities(cityName);
        if (data && data.data && data.data.length > 0) {
          const city = data.data[0];
          await fetchWeatherByCoords(city.latitude, city.longitude, `${city.name}, ${city.countryCode}`);
        } else {
          setSnackbar({
            open: true,
            message: `City "${cityName}" not found`,
            severity: 'warning',
          });
        }
      } catch (error) {
        setSnackbar({
          open: true,
          message: 'Voice search failed',
          severity: 'error',
        });
      }
    };

    if (transcript) {
      handleVoiceSearch(transcript);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript]);

  // Show geolocation errors
  useEffect(() => {
    if (geoError) {
      setSnackbar({
        open: true,
        message: `Location Error: ${geoError}`,
        severity: 'error',
      });
    }
  }, [geoError]);

  const fetchWeatherByCoords = async (latitude, longitude, cityName) => {
    setIsLoading(true);
    setError(false);

    const currentDate = transformDateFormat();
    const date = new Date();
    let dt_now = Math.floor(date.getTime() / 1000);

    try {
      const [todayWeatherResponse, weekForecastResponse] =
        await fetchWeatherData(latitude, longitude);
      
      // Check if API returned valid data
      if (!todayWeatherResponse || !weekForecastResponse) {
        throw new Error('Invalid API response');
      }

      const all_today_forecasts_list = getTodayForecastWeather(
        weekForecastResponse,
        currentDate,
        dt_now
      );

      const all_week_forecasts_list = getWeekForecastWeather(
        weekForecastResponse,
        ALL_DESCRIPTIONS
      );

      setTodayForecast([...all_today_forecasts_list]);
      setTodayWeather({ city: cityName, ...todayWeatherResponse });
      setWeekForecast({
        city: cityName,
        list: all_week_forecasts_list,
      });
      
      setSnackbar({
        open: true,
        message: `✅ Weather loaded for ${cityName}`,
        severity: 'success',
      });
    } catch (error) {
      console.error('Weather fetch error:', error);
      setError(true);
      setErrorMessage(error.message || 'Failed to fetch weather data');
      setSnackbar({
        open: true,
        message: error.message || 'Failed to fetch weather data',
        severity: 'error',
      });
    }

    setIsLoading(false);
  };

  const searchChangeHandler = async (enteredData) => {
    const [latitude, longitude] = enteredData.value.split(' ');
    await fetchWeatherByCoords(latitude, longitude, enteredData.label);
  };

  const handleLocationClick = () => {
    getLocation();
  };

  const handleVoiceClick = () => {
    if (isListening) return;
    startListening();
    setSnackbar({
      open: true,
      message: 'Listening... Say a city name',
      severity: 'info',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  let appContent = (
    <Box
      xs={12}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      sx={{
        width: '100%',
        minHeight: '500px',
      }}
    >
      <SvgIcon
        component={SplashIcon}
        inheritViewBox
        sx={{ fontSize: { xs: '100px', sm: '120px', md: '140px' } }}
      />
      <Typography
        variant="h4"
        component="h4"
        sx={{
          fontSize: { xs: '14px', sm: '16px' },
          color: 'rgba(255,255,255, .85)',
          fontFamily: 'Poppins',
          textAlign: 'center',
          margin: '2rem 0',
          maxWidth: '80%',
          lineHeight: '22px',
        }}
      >
        🇮🇳 Explore current weather data and 6-day forecast of Indian cities!
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontSize: { xs: '12px', sm: '14px' },
          color: 'rgba(255,255,255, .7)',
          fontFamily: 'Poppins',
          textAlign: 'center',
          mb: 3,
        }}
      >
        Search for any Indian city or click on popular cities below
      </Typography>
      <IndianCitiesWeather onCitySelect={searchChangeHandler} />
    </Box>
  );

  if (todayWeather && todayForecast && weekForecast) {
    appContent = (
      <React.Fragment>
        <Grid item xs={12}>
          <WeatherAlerts weatherData={todayWeather} />
        </Grid>
        <Grid item xs={12} md={todayWeather ? 6 : 12}>
          <Grid item xs={12}>
            <TodayWeather data={todayWeather} forecastList={todayForecast} />
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <WeeklyForecast data={weekForecast} />
        </Grid>
      </React.Fragment>
    );
  }

  if (error) {
    appContent = (
      <Box sx={{ width: '100%' }}>
        <ApiKeyError errorMessage={errorMessage} />
        <Box sx={{ mt: 3 }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: '12px', sm: '14px' },
              color: 'rgba(255,255,255, .7)',
              fontFamily: 'Poppins',
              textAlign: 'center',
              mb: 3,
            }}
          >
            Once you've added your API key, try selecting a city:
          </Typography>
          <IndianCitiesWeather onCitySelect={searchChangeHandler} />
        </Box>
      </Box>
    );
  }

  if (isLoading) {
    appContent = (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          minHeight: '500px',
        }}
      >
        <LoadingBox value="1">
          <Typography
            variant="h3"
            component="h3"
            sx={{
              fontSize: { xs: '10px', sm: '12px' },
              color: 'rgba(255, 255, 255, .8)',
              lineHeight: 1,
              fontFamily: 'Poppins',
            }}
          >
            Loading...
          </Typography>
        </LoadingBox>
      </Box>
    );
  }

  return (
    <Container
      sx={{
        maxWidth: { xs: '95%', sm: '80%', md: '1100px' },
        width: '100%',
        height: '100%',
        margin: '0 auto',
        padding: '1rem 0 3rem',
        marginBottom: '1rem',
        borderRadius: {
          xs: 'none',
          sm: '0 0 1rem 1rem',
        },
        boxShadow: {
          xs: 'none',
          sm: 'rgba(0,0,0, 0.5) 0px 10px 15px -3px, rgba(0,0,0, 0.5) 0px 4px 6px -2px',
        },
        backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.3)' : 'transparent',
        transition: 'background-color 0.3s ease',
      }}
    >
      <Grid container columnSpacing={2}>
        <Grid item xs={12}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              width: '100%',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: 1,
            }}
          >
            <Box
              component="img"
              sx={{
                height: { xs: '16px', sm: '22px', md: '26px' },
                width: 'auto',
              }}
              alt="logo"
              src={Logo}
            />

            <UTCDatetime />
            
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <TemperatureToggle />
              <LocationButton onClick={handleLocationClick} loading={geoLoading} />
              <VoiceButton isListening={isListening} onClick={handleVoiceClick} />
              <ThemeToggle />
              <Link
                href="https://github.com/Amin-Awinti"
                target="_blank"
                underline="none"
                sx={{ display: 'flex' }}
              >
                <GitHubIcon
                  sx={{
                    fontSize: { xs: '20px', sm: '22px', md: '26px' },
                    color: 'white',
                    '&:hover': { color: '#2d95bd' },
                  }}
                />
              </Link>
            </Box>
          </Box>
          <Search onSearchChange={searchChangeHandler} />
        </Grid>
        {appContent}
      </Grid>
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
