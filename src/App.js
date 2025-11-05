import React, { useState, useEffect } from "react";
import './App.css';

const conditionIcons = {
  rain: "🌧️",
  haze: "🌫️",
  fog: "🌫️",
  sun: "☀️",
  default: "☀️",
};

function App() {
  const [cards, setCards] = useState(() => {
    const stored = localStorage.getItem("weatherCards");
    return stored ? JSON.parse(stored) : [];
  });

  const [form, setForm] = useState({
    city: "",
    country: "",
    unit: "°C",
    temperature: "",
    feelsLike: "",
    condition: "",
    humidity: "",
    wind: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem("weatherCards", JSON.stringify(cards));
  }, [cards]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: null }));
  }

  function validate() {
    const errs = {};
    if (!form.city.trim()) errs.city = "City is required";
    if (form.temperature && isNaN(Number(form.temperature)))
      errs.temperature = "Temperature must be a number";
    if (form.feelsLike && isNaN(Number(form.feelsLike)))
      errs.feelsLike = "Feels like must be a number";
    if (
      form.humidity &&
      (isNaN(Number(form.humidity)) ||
        Number(form.humidity) < 0 ||
        Number(form.humidity) > 100)
    )
      errs.humidity = "Humidity must be a number 0-100";
    if (form.wind && isNaN(Number(form.wind))) errs.wind = "Wind speed must be a number";
    return errs;
  }

  function minutesAgo(date) {
    const diffMs = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "just now";
    if (mins === 1) return "1 min ago";
    return `${mins} mins ago`;
  }

  function handleAdd(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const newCard = {
      id: Date.now(),
      city: form.city.trim(),
      country: form.country.trim(),
      unit: form.unit,
      temperature: form.temperature ? Math.round(Number(form.temperature)) : null,
      feelsLike: form.feelsLike ? Math.round(Number(form.feelsLike)) : null,
      condition: form.condition.trim() || "sun",
      humidity: form.humidity ? Number(form.humidity) : null,
      wind: form.wind ? Number(Number(form.wind).toFixed(1)) : null,
      updatedAt: new Date().toISOString(),
    };
    setCards((c) => [newCard, ...c]);
    setForm({
      city: "",
      country: "",
      unit: "°C",
      temperature: "",
      feelsLike: "",
      condition: "",
      humidity: "",
      wind: "",
    });
    setErrors({});
  }

  function removeCard(id) {
    setCards((c) => c.filter((card) => card.id !== id));
  }

  function clearAll() {
    if (window.confirm("Are you sure you want to clear all weather cards?")) {
      setCards([]);
      setErrors({});
    }
  }

  function getIcon(condition) {
    const key = condition.toLowerCase();
    return conditionIcons[key] || conditionIcons.default;
  }

  return (
    <div className="app-container">
      <h1>Weather Cards</h1>

      <form onSubmit={handleAdd} className="weather-form" noValidate>
        <div className="input-group">
          <label htmlFor="city">City *</label>
          <input
            id="city"
            name="city"
            type="text"
            value={form.city}
            onChange={handleChange}
            aria-describedby="city-error"
            aria-invalid={errors.city ? "true" : undefined}
            required
          />
          {errors.city && <div id="city-error" className="error-text">{errors.city}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="country">Country</label>
          <input id="country" name="country" type="text" value={form.country} onChange={handleChange} />
        </div>

        <div className="row">
          <div className="input-group">
            <label htmlFor="temperature">Temperature</label>
            <input
              id="temperature"
              name="temperature"
              type="number"
              value={form.temperature}
              onChange={handleChange}
              aria-describedby="temperature-error"
              aria-invalid={errors.temperature ? "true" : undefined}
            />
            {errors.temperature && <div id="temperature-error" className="error-text">{errors.temperature}</div>}
          </div>

          <div className="input-group">
            <label htmlFor="unit">Unit</label>
            <select id="unit" name="unit" value={form.unit} onChange={handleChange}>
              <option>°C</option>
              <option>°F</option>
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="feelsLike">Feels like</label>
            <input
              id="feelsLike"
              name="feelsLike"
              type="number"
              value={form.feelsLike}
              onChange={handleChange}
              aria-describedby="feelsLike-error"
              aria-invalid={errors.feelsLike ? "true" : undefined}
            />
            {errors.feelsLike && <div id="feelsLike-error" className="error-text">{errors.feelsLike}</div>}
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <label htmlFor="condition">Condition</label>
            <input id="condition" name="condition" type="text" value={form.condition} onChange={handleChange} />
          </div>

          <div className="input-group">
            <label htmlFor="humidity">Humidity (%)</label>
            <input
              id="humidity"
              name="humidity"
              type="number"
              min="0"
              max="100"
              step="1"
              value={form.humidity}
              onChange={handleChange}
              aria-describedby="humidity-error"
              aria-invalid={errors.humidity ? "true" : undefined}
            />
            {errors.humidity && <div id="humidity-error" className="error-text">{errors.humidity}</div>}
          </div>

          <div className="input-group">
            <label htmlFor="wind">Wind Speed</label>
            <input
              id="wind"
              name="wind"
              type="number"
              step="0.1"
              value={form.wind}
              onChange={handleChange}
              aria-describedby="wind-error"
              aria-invalid={errors.wind ? "true" : undefined}
            />
          </div>
        </div>

        <div className="form-buttons">
          <button type="submit">Add</button>
          {cards.length > 0 && (
            <button type="button" onClick={clearAll} className="clear-all">
              Clear All
            </button>
          )}
        </div>
      </form>

      {cards.length === 0 ? (
        <div className="empty-state">
          <p>No weather cards yet.</p>
          <p>Fill the form above and press Add to create cards.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {cards.map((card) => (
            <article key={card.id} className="weather-card" tabIndex="0">
              <button
                className="remove-btn"
                aria-label={`Remove weather card for ${card.city}`}
                onClick={() => removeCard(card.id)}
              >
                &times;
              </button>
              <div className="card-header">
                <h2>
                  {card.city} {card.country && <span className="country-code">({card.country})</span>}
                </h2>
                <div className="condition-icon">{getIcon(card.condition)}</div>
              </div>
              <div className="temperature">
                {card.temperature !== null ? `${card.temperature}${card.unit}` : "-"}
              </div>
              <div className="feels-like">
                Feels like: {card.feelsLike !== null ? `${card.feelsLike}${card.unit}` : "-"}
              </div>
              <div className="metadata-row">
                <span>Humidity: {card.humidity !== null ? `${card.humidity}%` : "-"}</span>
                <span>Wind: {card.wind !== null ? `${card.wind} ${card.unit === "°C" ? "km/h" : "mph"}` : "-"}</span>
              </div>
              <div className="updated-time" aria-label={`Updated ${minutesAgo(card.updatedAt)}`}>
                Updated {minutesAgo(card.updatedAt)}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
