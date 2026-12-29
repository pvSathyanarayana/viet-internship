import { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function searchWeather(event) {
    event.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setWeather(null);

      // Find the city coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error('Unable to find the city.');
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found. Try another city.');
      }

      const place = geoData.results[0];

      // Get weather using city coordinates
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
      );

      if (!weatherResponse.ok) {
        throw new Error('Unable to get weather information.');
      }

      const weatherData = await weatherResponse.json();

      setWeather({
        city: place.name,
        country: place.country,
        temperature: weatherData.current.temperature_2m,
        feelsLike: weatherData.current.apparent_temperature,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        code: weatherData.current.weather_code
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function getCondition(code) {
    if (code === 0) return 'Clear Sky';
    if (code <= 3) return 'Partly Cloudy';
    if (code <= 48) return 'Foggy';
    if (code <= 57) return 'Drizzle';
    if (code <= 67) return 'Rainy';
    if (code <= 77) return 'Snowy';
    if (code <= 82) return 'Rain Showers';
    if (code <= 86) return 'Snow Showers';
    if (code <= 99) return 'Thunderstorm';
    return 'Unknown';
  }

  return (
    <div className="app">
      <header>
        <h1>Weather App</h1>
        <p>Check the weather anywhere in the world</p>
      </header>

      <main>
        <section className="search-box">
          <h2>Search City</h2>

          <form onSubmit={searchWeather}>
            <input
              type="text"
              placeholder="Enter city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Searching...' : 'Get Weather'}
            </button>
          </form>
        </section>

        {loading && (
          <p className="loading">Loading weather information...</p>
        )}

        {error && <p className="error">{error}</p>}

        {weather && !loading && (
          <section className="weather-card">
            <h2>{weather.city}, {weather.country}</h2>

            <div className="temperature">
              {weather.temperature}°C
            </div>

            <h3>{getCondition(weather.code)}</h3>

            <div className="weather-details">
              <div>
                <span>Feels Like</span>
                <strong>{weather.feelsLike}°C</strong>
              </div>

              <div>
                <span>Humidity</span>
                <strong>{weather.humidity}%</strong>
              </div>

              <div>
                <span>Wind Speed</span>
                <strong>{weather.wind} km/h</strong>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>Day-14 Internship Task | Powered by Open-Meteo</p>
      </footer>
    </div>
  );
}

export default App;