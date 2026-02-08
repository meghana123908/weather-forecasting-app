![Application screenshot](./public/screenshot.png)

<br/>

# 🌦️ Weather Forecasting Application - India Edition 🇮🇳

A modern, feature-rich weather application built with React.js that provides real-time weather data and forecasts specifically for **Indian cities and states**.

<br/>

## 💻 Live Demo

https://the-weather-forecasting.netlify.app

<br/>

## 🇮🇳 India-Specific Features

### Popular Indian Cities Dashboard
- **12 major Indian cities** displayed on home screen
- One-click weather access for Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow, Chandigarh, and Kochi
- Covers all major states and regions

### India-Only Search
- Search bar filters **only Indian cities**
- Shows city name with state/region
- Sorted by population (major cities first)
- 200+ Indian cities searchable

### Indian Weather Patterns
- Monsoon season alerts
- Summer heat wave warnings (>35°C)
- Winter cold alerts
- High humidity notifications (coastal cities)

<br/>

## 📋 Project Overview

This weather-based application displays **real-time weather information for Indian cities** including:
- 🌡️ Temperature (Celsius/Fahrenheit)
- 💧 Humidity levels
- 🌬️ Wind speed
- ☀️ Weather conditions (rain, clouds, sunny, etc.)
- 📅 5-6 day forecast with 3-hour intervals
- ⚠️ Weather alerts and warnings

<br/>

## 🎯 Project Objectives

To develop a comprehensive weather application that:
- Displays real-time weather data for **Indian cities and states**
- Provides accurate forecasts for upcoming days
- Offers an intuitive and responsive user interface
- Supports multiple input methods (text, voice, GPS)
- Adapts to user preferences (dark/light mode, temperature units)
- Shows India-specific weather alerts and patterns

<br/>

## ✨ Features

### Core Features
- ✅ Search weather by **Indian city name**
- ✅ **12 popular Indian cities** on dashboard
- ✅ Display temperature, humidity, wind speed, and weather conditions
- ✅ 5-6 day weather forecast
- ✅ **India-specific weather alerts** (monsoon, heat wave, etc.)
- ✅ Error handling for invalid cities
- ✅ Responsive design for all devices

### Advanced Features ⭐
- 🎤 **Voice Input** - Search cities using voice commands
- 📍 **GPS Location** - Automatic weather detection based on your location
- 🌓 **Dark/Light Mode** - Toggle between themes
- 🌡️ **Temperature Unit Toggle** - Switch between Celsius and Fahrenheit
- ⚠️ **Weather Alerts** - Real-time alerts for extreme weather conditions:
  - Heat wave warnings (>35°C)
  - Freezing temperature alerts (<0°C)
  - High wind warnings (>15 m/s)
  - Thunderstorm warnings
  - Rain alerts
  - High humidity notifications
- 🎨 **Weather Icons** - Visual representation of weather conditions
- ⏰ **Real-time Clock** - UTC datetime display
- 💾 **Local Storage** - Saves user preferences

<br/>

## 🛠️ Technologies Used

### Frontend
- **React.js** - UI framework
- **Material-UI (MUI)** - Component library
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling
- **HTML5** - Structure

### APIs
- **OpenWeatherMap API** - Weather data
- **GeoDB Cities API** - City search
- **Geolocation API** - GPS location
- **Web Speech API** - Voice recognition

### Tools & Libraries
- **react-select-async-paginate** - Async city search
- **Context API** - State management
- **Custom Hooks** - Reusable logic
- **Local Storage** - Preference persistence

<br/>

## 📁 Project Structure

```
weather-app/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── assets/
├── src/
│   ├── api/
│   │   └── OpenWeatherService.js
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── Search/
│   │   ├── TodayWeather/
│   │   ├── WeeklyForecast/
│   │   ├── LocationButton/
│   │   ├── VoiceButton/
│   │   ├── ThemeToggle/
│   │   ├── TemperatureToggle/
│   │   ├── WeatherAlerts/
│   │   └── Reusable/
│   ├── context/
│   │   ├── ThemeContext.js
│   │   └── TemperatureContext.js
│   ├── hooks/
│   │   ├── useGeolocation.js
│   │   └── useVoiceInput.js
│   ├── utilities/
│   │   ├── DataUtils.js
│   │   ├── DatetimeUtils.js
│   │   └── IconsUtils.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .env.example
├── package.json
└── README.md
```

<br/>

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenWeatherMap API key

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/Amin-Awinti/the-weather-forecasting.git
cd the-weather-forecasting
```

2. **Install dependencies**
```bash
npm install
```

3. **Get API Keys**
   - Go to [OpenWeatherMap](https://openweathermap.org/)
   - Sign up and get your API key
   - Go to [RapidAPI GeoDB Cities](https://rapidapi.com/wirefreethought/api/geodb-cities)
   - Subscribe and get your API key

4. **Configure Environment Variables**
   - Create a `.env` file in the root directory
   - Copy contents from `.env.example`
   - Add your API keys:
```env
REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key_here
```

5. **Update API Keys in Code**
   - Open `src/api/OpenWeatherService.js`
   - Replace the RapidAPI key in `GEO_API_OPTIONS`

6. **Run the application**
```bash
npm start
```

7. **Build for production**
```bash
npm run build
```

<br/>

## 🎮 How to Use

1. **Browse Popular Indian Cities**
   - View 12 major Indian cities on the dashboard
   - Click any city card to see weather instantly
   - Cities include Mumbai, Delhi, Bangalore, and more

2. **Search by City Name**
   - Type any Indian city name in the search box
   - Select from the dropdown suggestions (shows state name)
   - View weather details instantly

3. **Use Voice Search** 🎤
   - Click the microphone icon
   - Say the Indian city name clearly
   - Weather data will load automatically

4. **Use Current Location** 📍
   - Click the location icon
   - Allow location access when prompted
   - View weather for your current location (works best in India)

5. **Toggle Temperature Unit** 🌡️
   - Click the °C/°F button
   - Switch between Celsius and Fahrenheit
   - Default is Celsius (preferred in India)

6. **Change Theme** 🌓
   - Click the sun/moon icon
   - Toggle between light and dark modes

<br/>

## 📊 Architecture

```
User Interface
     ↓
Search/Voice/GPS Input
     ↓
API Service Layer
     ↓
OpenWeatherMap API
     ↓
JSON Data Processing
     ↓
State Management (Context)
     ↓
Component Rendering
     ↓
Display Output
```

<br/>

## 🌐 Real-World Applications

- ✈️ **Travel Planning** - Check weather before trips across India
- 🌾 **Agriculture** - Monitor monsoon and weather for farming
- 🚨 **Disaster Management** - Early warning for floods, heat waves
- 🏙️ **Smart Cities** - Urban planning for Indian metros
- 📱 **Daily Use** - Personal weather checking for Indian cities
- 🏗️ **Construction** - Project scheduling based on weather
- 🎯 **Event Planning** - Outdoor event management
- 🏏 **Sports** - Cricket match weather predictions

<br/>

## 🎓 Viva Questions & Answers

**Q: Which API is used in this project?**  
**A:** OpenWeatherMap API for weather data and GeoDB Cities API for city search.

**Q: What type of data format is returned by the API?**  
**A:** JSON (JavaScript Object Notation) format.

**Q: Why is an API key required?**  
**A:** For authentication, usage tracking, and rate limiting to prevent abuse.

**Q: What is the difference between weather and forecast endpoints?**  
**A:** Weather endpoint provides current weather, while forecast provides future predictions.

**Q: How does voice search work?**  
**A:** It uses the Web Speech API to convert speech to text, then searches for that city.

**Q: How is location detected?**  
**A:** Using the browser's Geolocation API to get latitude and longitude coordinates.

**Q: What are the weather alerts based on?**  
**A:** Temperature thresholds, wind speed, weather conditions, and humidity levels.

**Q: How is dark mode implemented?**  
**A:** Using React Context API and CSS classes applied to the body element.

**Q: Why use Context API instead of props?**  
**A:** To avoid prop drilling and manage global state efficiently across components.

**Q: What happens if the API request fails?**  
**A:** Error handling displays user-friendly messages and prevents app crashes.

<br/>

## 🔧 Technical Details

### API Endpoints Used
```javascript
// Current Weather
GET https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}

// 5-Day Forecast
GET https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API_KEY}

// City Search
GET https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix={city}
```

### Key Components
- **App.js** - Main application logic
- **Search** - City search with autocomplete
- **TodayWeather** - Current weather display
- **WeeklyForecast** - 5-6 day forecast
- **WeatherAlerts** - Alert notifications
- **ThemeContext** - Dark/light mode management
- **TemperatureContext** - Unit conversion

<br/>

## 📦 Dependencies

```json
{
  "@mui/material": "^5.11.6",
  "@mui/icons-material": "^5.11.0",
  "@emotion/react": "^11.10.5",
  "@emotion/styled": "^11.10.5",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-select-async-paginate": "^0.6.1"
}
```

<br/>

## 🚀 Deployment

### Deploy to Netlify
```bash
npm run build
# Drag and drop the build folder to netlify.com/drop
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to GitHub Pages
```bash
npm install -g gh-pages
npm run build
gh-pages -d build
```

<br/>

## 📈 Future Enhancements

- [ ] Hourly forecast view
- [ ] Weather maps integration
- [ ] Historical weather data
- [ ] Weather comparison between cities
- [ ] Push notifications for alerts
- [ ] Offline mode with cached data
- [ ] Multi-language support
- [ ] Weather widgets
- [ ] Social sharing features
- [ ] Progressive Web App (PWA)

<br/>

## 🐛 Known Issues

- Voice recognition requires HTTPS or localhost
- Geolocation requires user permission
- API rate limits apply (60 calls/minute for free tier)

<br/>

## 📝 License

This project is open source and available under the MIT License.

<br/>

## 👨‍💻 Author

**Amin Awinti**
- GitHub: [@Amin-Awinti](https://github.com/Amin-Awinti)

<br/>

## 🙏 Acknowledgments

- OpenWeatherMap for weather data API
- Material-UI for component library
- GeoDB Cities for city search API
- React community for excellent documentation

<br/>

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

<br/>

---

**Made with ❤️ using React.js**

Thank You ☺
