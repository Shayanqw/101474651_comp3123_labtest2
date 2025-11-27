// src/App.js
import React, { useState, useEffect } from "react";
import "./App.css";
import WeatherCard from "./components/WeatherCard";

const DEFAULT_CITY = "Toronto";

function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [query, setQuery] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = process.env.REACT_APP_OPENWEATHER_KEY;
  // For quick testing you *can* temporarily hardcode it:
  // const API_KEY = "59ee4f31364f2ec6476f2e91434002b4";

  const fetchWeather = async (cityName) => {
    if (!API_KEY) {
      setError("Missing API key. Please set REACT_APP_OPENWEATHER_KEY.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("City not found. Try another name.");
        }
        throw new Error("Failed to fetch weather data.");
      }

      const data = await res.json();
      setWeather(data);
      setCity(cityName);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch for default city on first load
  useEffect(() => {
    fetchWeather(DEFAULT_CITY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchWeather(query.trim());
  };

  return (
    <div className="app-root">
      <div className="app-overlay" />
      <div className="app-shell">
        <header className="app-header">
          <h1 className="app-title">Nebula Weather</h1>
          <p className="app-subtitle">
            Search any city to see real-time conditions from OpenWeatherMap.
          </p>
        </header>

        <form className="search-bar" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search by city (e.g., Toronto, London, Tokyo)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p className="status-text">Loading weather…</p>}
        {error && <p className="status-text error">{error}</p>}

        {!loading && !error && <WeatherCard weather={weather} />}

        <footer className="app-footer">
          <span>Powered by OpenWeatherMap API</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
