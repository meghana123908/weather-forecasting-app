const GEO_API_URL = 'https://wft-geo-db.p.rapidapi.com/v1/geo';

const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';
// IMPORTANT: Replace with your own API key from https://openweathermap.org/api
// The default key may be rate-limited. Get your FREE key in 2 minutes!
const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'YOUR_API_KEY_HERE';

const GEO_API_OPTIONS = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': '4f0dcce84bmshac9e329bd55fd14p17ec6fjsnff18c2e61917',
    'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
  },
};

export async function fetchWeatherData(lat, lon) {
  try {
    // Check if API key is set
    if (!WEATHER_API_KEY || WEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error('⚠️ API Key not configured! Please add your OpenWeatherMap API key in .env file or src/api/OpenWeatherService.js');
    }

    let [weatherPromise, forcastPromise] = await Promise.all([
      fetch(
        `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      ),
      fetch(
        `${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      ),
    ]);

    const weatherResponse = await weatherPromise.json();
    const forcastResponse = await forcastPromise.json();
    
    // Check for API errors
    if (weatherResponse.cod && weatherResponse.cod !== 200) {
      if (weatherResponse.cod === 401) {
        throw new Error('❌ Invalid API Key! Please check your OpenWeatherMap API key.');
      } else if (weatherResponse.cod === 429) {
        throw new Error('⏱️ API Rate Limit Exceeded! Please wait a few minutes or get a new API key from openweathermap.org');
      } else {
        throw new Error(weatherResponse.message || 'Weather API error');
      }
    }
    
    if (forcastResponse.cod && forcastResponse.cod !== '200') {
      throw new Error(forcastResponse.message || 'Forecast API error');
    }
    
    return [weatherResponse, forcastResponse];
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
}

export async function fetchCities(input) {
  try {
    // Filter for Indian cities only by adding countryIds=IN
    const response = await fetch(
      `${GEO_API_URL}/cities?minPopulation=10000&namePrefix=${input}&countryIds=IN&limit=10&sort=-population`,
      GEO_API_OPTIONS
    );

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch cities');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching cities:', error);
    throw error;
  }
}

// Fetch Indian states/cities for initial suggestions
export async function fetchIndianCities() {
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
    { name: 'Indore', lat: 22.7196, lon: 75.8577, state: 'Madhya Pradesh' },
    { name: 'Bhopal', lat: 23.2599, lon: 77.4126, state: 'Madhya Pradesh' },
    { name: 'Visakhapatnam', lat: 17.6869, lon: 83.2185, state: 'Andhra Pradesh' },
  ];
  
  return majorIndianCities;
}
