import React, { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import WeatherDetails from './components/WeatherDetails'
import { fetchWeatherData, fetchLocationSuggestions } from './services/weatherService'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentLocation, setCurrentLocation] = useState({ name: 'New York', lat: 40.7128, lon: -74.0060 })

  useEffect(() => {
    loadWeatherData(currentLocation.lat, currentLocation.lon)
  }, [])

  const loadWeatherData = async (lat, lon) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeatherData(lat, lon)
      setWeatherData(data)
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleLocationSelect = (location) => {
    setCurrentLocation(location)
    loadWeatherData(location.lat, location.lon)
  }

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setCurrentLocation({ name: 'Current Location', lat: latitude, lon: longitude })
          await loadWeatherData(latitude, longitude)
        },
        (error) => {
          setError('Unable to get your location. Please search manually.')
          setLoading(false)
        }
      )
    } else {
      setError('Geolocation is not supported by your browser.')
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <SearchBar 
          onLocationSelect={handleLocationSelect}
          onCurrentLocation={handleCurrentLocation}
        />
        
        {error && (
          <div className="error-message fade-in">
            <p>{error}</p>
          </div>
        )}

        {loading && (
          <div className="loading-container fade-in">
            <div className="loading-spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {!loading && weatherData && (
          <div className="weather-container fade-in">
            <CurrentWeather 
              data={weatherData.current}
              location={currentLocation.name}
            />
            <WeatherDetails data={weatherData.current} />
            <Forecast data={weatherData.daily} />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
