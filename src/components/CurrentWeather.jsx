import React from 'react'
import { MapPin, Calendar } from 'lucide-react'
import { getWeatherDescription } from '../services/weatherService'
import './CurrentWeather.css'

function CurrentWeather({ data, location }) {
  if (!data) return null

  const weather = getWeatherDescription(data.weatherCode, data.isDay)
  const date = new Date(data.time)
  const formattedDate = date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
  const formattedTime = date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })

  return (
    <div className="current-weather card">
      <div className="location-info">
        <div className="location-header">
          <MapPin size={20} />
          <h2>{location}</h2>
        </div>
        <div className="date-time">
          <Calendar size={16} />
          <span>{formattedDate} • {formattedTime}</span>
        </div>
      </div>

      <div className="weather-main">
        <div className="weather-icon-large">
          {weather.icon}
        </div>
        <div className="temperature-main">
          <h1>{Math.round(data.temperature)}°F</h1>
          <p className="weather-description">{weather.description}</p>
        </div>
      </div>

      <div className="weather-quick-stats">
        <div className="stat-item">
          <span className="stat-label">Feels Like</span>
          <span className="stat-value">{Math.round(data.feelsLike)}°F</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-label">Humidity</span>
          <span className="stat-value">{data.humidity}%</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-label">Wind</span>
          <span className="stat-value">{Math.round(data.windSpeed)} mph</span>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather
