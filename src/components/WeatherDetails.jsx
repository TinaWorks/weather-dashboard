import React from 'react'
import { Droplets, Wind, Gauge, Cloud, Navigation, CloudRain } from 'lucide-react'
import { getWindDirection } from '../services/weatherService'
import './WeatherDetails.css'

function WeatherDetails({ data }) {
  if (!data) return null

  const windDir = getWindDirection(data.windDirection)

  const details = [
    {
      icon: <Droplets size={24} />,
      label: 'Humidity',
      value: `${data.humidity}%`,
      color: 'cyan'
    },
    {
      icon: <Wind size={24} />,
      label: 'Wind Speed',
      value: `${Math.round(data.windSpeed)} mph`,
      color: 'blue'
    },
    {
      icon: <Navigation size={24} />,
      label: 'Wind Direction',
      value: `${windDir} (${Math.round(data.windDirection)}°)`,
      color: 'purple'
    },
    {
      icon: <Gauge size={24} />,
      label: 'Pressure',
      value: `${Math.round(data.pressure)} hPa`,
      color: 'orange'
    },
    {
      icon: <Cloud size={24} />,
      label: 'Cloud Cover',
      value: `${data.cloudCover}%`,
      color: 'gray'
    },
    {
      icon: <CloudRain size={24} />,
      label: 'Precipitation',
      value: `${data.precipitation.toFixed(2)} in`,
      color: 'blue'
    }
  ]

  return (
    <div className="weather-details">
      <h3 className="section-title">Weather Details</h3>
      <div className="details-grid">
        {details.map((detail, index) => (
          <div key={index} className={`detail-card card ${detail.color}`}>
            <div className="detail-icon">
              {detail.icon}
            </div>
            <div className="detail-content">
              <span className="detail-label">{detail.label}</span>
              <span className="detail-value">{detail.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeatherDetails
