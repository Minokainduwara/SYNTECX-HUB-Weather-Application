# Weather Forecast App 🌤️

A production-ready weather forecasting application built with **React 18**, featuring real-time data from the OpenWeatherMap API.

---

## Features

- 🔍 **City search** — search any city worldwide
- 📍 **Geolocation** — one-click "use my location"
- 🌡️ **Current conditions** — temperature, feels like, humidity, wind, pressure, visibility, sunrise/sunset
- ⏱️ **Hourly forecast** — next 24 hours in 3-hour intervals
- 📅 **5-day forecast** — daily high/low with conditions
- 🔄 **°C / °F toggle** — instant unit conversion without re-fetching
- ⚠️ **Error handling** — graceful messages for bad searches or network failures
- ♿ **Accessible** — ARIA roles, labels, and keyboard navigation

---

## Project Structure

```
weather-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CurrentWeather.jsx   # Main weather card
│   │   ├── CurrentWeather.css
│   │   ├── DailyForecast.jsx    # 5-day forecast list
│   │   ├── DailyForecast.css
│   │   ├── EmptyState.jsx       # Pre-search placeholder
│   │   ├── EmptyState.css
│   │   ├── ErrorMessage.jsx     # Error banner
│   │   ├── ErrorMessage.css
│   │   ├── HourlyForecast.jsx   # Horizontal hourly strip
│   │   ├── HourlyForecast.css
│   │   ├── LoadingSpinner.jsx   # Loading indicator
│   │   ├── LoadingSpinner.css
│   │   ├── SearchBar.jsx        # City search + locate button
│   │   ├── SearchBar.css
│   │   ├── UnitToggle.jsx       # °C / °F toggle
│   │   └── UnitToggle.css
│   ├── hooks/
│   │   └── useWeather.js        # Custom hook — all data fetching logic
│   ├── utils/
│   │   ├── api.js               # API calls (fetchWeatherByCity / Coords)
│   │   └── weatherUtils.js      # Helper functions (formatTemp, groupForecast…)
│   ├── App.jsx                  # Root component
│   ├── App.css
│   ├── index.js                 # React entry point
│   └── index.css                # Global styles
├── package.json
└── README.md
```

---

## Getting Started

### 1. Get a free API key

Sign up at [https://openweathermap.org/api](https://openweathermap.org/api) and copy your API key.  
New keys can take **10–30 minutes** to activate.

### 2. Set your API key

Open `src/utils/api.js` and replace the placeholder:

```js
export const API_KEY = 'YOUR_API_KEY_HERE';
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### 5. Build for production

```bash
npm run build
```

---

## Key React Concepts Used

| Concept | Where |
|---|---|
| `useEffect` | `useWeather.js` — triggers API fetch when city changes |
| `useState` | `App.jsx`, `useWeather.js`, `SearchBar.jsx` |
| `useCallback` | `useWeather.js` — stable `search` and `locateMe` references |
| Custom Hook | `useWeather.js` — encapsulates all fetching, loading, and error state |
| Component composition | `App.jsx` orchestrates all sub-components |
| Conditional rendering | Loading spinner, error banner, empty state, weather content |
| `Promise.all` | `api.js` — parallel fetch of current + forecast data |
| Cleanup with `cancelled` flag | `useWeather.js` — prevents stale state on fast re-searches |

---

## API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `GET /data/2.5/weather` | Current weather conditions |
| `GET /data/2.5/forecast` | 5-day / 3-hour forecast |

Both endpoints are available on the **free tier** of OpenWeatherMap.

---

## Customisation

- **Change default city**: edit the `initialCity` argument in `App.jsx` → `useWeather('YourCity')`
- **Change accent colour**: edit `#4a6fa5` / `#6b8fd4` in the CSS files
- **Add more hourly slots**: change `slice(0, 8)` in `HourlyForecast.jsx`
