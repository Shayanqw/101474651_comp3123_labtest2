// src/components/WeatherCard.js
import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const {
    name,
    sys,
    main,
    weather: weatherArray,
    wind,
    coord,
    visibility,
    clouds,
  } = weather;

  const condition = weatherArray?.[0];
  const iconUrl = condition
    ? `https://openweathermap.org/img/wn/${condition.icon}@2x.png`
    : null;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div>
          <p className="weather-day">Current Weather</p>
          <p className="weather-location">
            {name}, {sys?.country}
          </p>
        </div>
        {iconUrl && (
          <img
            className="weather-icon"
            src={iconUrl}
            alt={condition.description}
          />
        )}
      </div>

      <div className="weather-main">
        <p className="weather-temp">{Math.round(main.temp)}°C</p>
        <p className="weather-desc">
          {condition?.main} · {condition?.description}
        </p>
      </div>

      <div className="weather-grid">
        {/* Existing items */}
        <div className="weather-grid-item">
          <p className="label">Feels like</p>
          <p className="value">{Math.round(main.feels_like)}°C</p>
        </div>

        <div className="weather-grid-item">
          <p className="label">Min / Max</p>
          <p className="value">
            {Math.round(main.temp_min)}°C / {Math.round(main.temp_max)}°C
          </p>
        </div>

        <div className="weather-grid-item">
          <p className="label">Humidity</p>
          <p className="value">{main.humidity}%</p>
        </div>

        <div className="weather-grid-item">
          <p className="label">Pressure</p>
          <p className="value">{main.pressure} hPa</p>
        </div>

        <div className="weather-grid-item">
          <p className="label">Wind</p>
          <p className="value">
            {wind.speed} m/s @ {wind.deg}°
          </p>
        </div>

        {/* ------------------------------------------------------- */}
        {/* New fields from JSON (visibility, clouds, coordinates) */}
        {/* ------------------------------------------------------- */}

        <div className="weather-grid-item">
          <p className="label">Visibility</p>
          <p className="value">
            {visibility != null ? `${visibility} m` : "—"}
          </p>
        </div>

        <div className="weather-grid-item">
          <p className="label">Clouds</p>
          <p className="value">
            {clouds?.all != null ? `${clouds.all}%` : "—"}
          </p>
        </div>

        <div className="weather-grid-item">
          <p className="label">Coords</p>
          <p className="value">
            {coord ? `${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}` : "—"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
