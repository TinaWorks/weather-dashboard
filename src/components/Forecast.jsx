import React from 'react'
import { TrendingUp, TrendingDown, Droplets, Wind } from 'lucide-react'
import { getWeatherDescription } from '../services/weatherService'
import './Forecast.css'

function Forecast({ data }) {
  if (!data || data.length === 0) return null

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    }
  }

  return (
    <div className="forecast">
      <h3 className="section-title">7-Day Forecast</h3>
      <div className="forecast-grid">
        {data.map((day, index) => {
          const weather = getWeatherDescription(day.weatherCode, true)
          return (
            <div key={index} className="forecast-card card">
              <div className="forecast-header">
                <h4>{formatDate(day.date)}</h4>
                <span className="weather-icon">{weather.icon}</span>
              </div>
              
              <p className="forecast-description">{weather.description}</p>
              
              <div className="temperature-range">
                <div className="temp-item high">
                  <TrendingUp size={16} />
                  <span>{Math.round(day.tempMax)}°F</span>
                </div>
                <div className="temp-divider"></div>
                <div className="temp-item low">
                  <TrendingDown size={16} />
                  <span>{Math.round(day.tempMin)}°F</span>
                </div>
              </div>

              <div className="forecast-details">
                <div className="forecast-detail-item">
                  <Droplets size={14} />
                  <span>{day.precipitationProbability || 0}%</span>
                </div>
                <div className="forecast-detail-item">
                  <Wind size={14} />
                  <span>{Math.round(day.windSpeedMax)} mph</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Forecast
