// OpenMeteo API service - No API key required!

const WEATHER_API_BASE = 'https://api.open-meteo.com/v1'
const GEOCODING_API_BASE = 'https://geocoding-api.open-meteo.com/v1'

/**
 * Fetch weather data for given coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data
 */
export async function fetchWeatherData(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,precipitation_sum,rain_sum,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant',
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
    timezone: 'auto',
    forecast_days: 7
  })

  const response = await fetch(`${WEATHER_API_BASE}/forecast?${params}`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch weather data')
  }

  const data = await response.json()
  
  return {
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      precipitation: data.current.precipitation,
      rain: data.current.rain,
      weatherCode: data.current.weather_code,
      cloudCover: data.current.cloud_cover,
      pressure: data.current.pressure_msl,
      surfacePressure: data.current.surface_pressure,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      windGusts: data.current.wind_gusts_10m,
      isDay: data.current.is_day,
      time: data.current.time
    },
    daily: data.daily.time.map((date, index) => ({
      date: date,
      weatherCode: data.daily.weather_code[index],
      tempMax: data.daily.temperature_2m_max[index],
      tempMin: data.daily.temperature_2m_min[index],
      feelsLikeMax: data.daily.apparent_temperature_max[index],
      feelsLikeMin: data.daily.apparent_temperature_min[index],
      sunrise: data.daily.sunrise[index],
      sunset: data.daily.sunset[index],
      precipitationSum: data.daily.precipitation_sum[index],
      rainSum: data.daily.rain_sum[index],
      precipitationProbability: data.daily.precipitation_probability_max[index],
      windSpeedMax: data.daily.wind_speed_10m_max[index],
      windGustsMax: data.daily.wind_gusts_10m_max[index],
      windDirection: data.daily.wind_direction_10m_dominant[index]
    }))
  }
}

/**
 * Search for locations by name
 * @param {string} query - Search query
 * @returns {Promise<Array>} Array of location suggestions
 */
export async function fetchLocationSuggestions(query) {
  if (!query || query.length < 2) {
    return []
  }

  const params = new URLSearchParams({
    name: query,
    count: 5,
    language: 'en',
    format: 'json'
  })

  const response = await fetch(`${GEOCODING_API_BASE}/search?${params}`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch location suggestions')
  }

  const data = await response.json()
  
  if (!data.results) {
    return []
  }

  return data.results.map(location => ({
    name: location.name,
    country: location.country,
    admin1: location.admin1,
    lat: location.latitude,
    lon: location.longitude,
    displayName: `${location.name}${location.admin1 ? ', ' + location.admin1 : ''}, ${location.country}`
  }))
}

/**
 * Get weather description from WMO weather code
 * @param {number} code - WMO weather code
 * @param {boolean} isDay - Whether it's daytime
 * @returns {Object} Weather description and icon
 */
export function getWeatherDescription(code, isDay = true) {
  const weatherCodes = {
    0: { description: 'Clear sky', icon: isDay ? '☀️' : '🌙' },
    1: { description: 'Mainly clear', icon: isDay ? '🌤️' : '🌙' },
    2: { description: 'Partly cloudy', icon: isDay ? '⛅' : '☁️' },
    3: { description: 'Overcast', icon: '☁️' },
    45: { description: 'Foggy', icon: '🌫️' },
    48: { description: 'Depositing rime fog', icon: '🌫️' },
    51: { description: 'Light drizzle', icon: '🌦️' },
    53: { description: 'Moderate drizzle', icon: '🌦️' },
    55: { description: 'Dense drizzle', icon: '🌧️' },
    56: { description: 'Light freezing drizzle', icon: '🌧️' },
    57: { description: 'Dense freezing drizzle', icon: '🌧️' },
    61: { description: 'Slight rain', icon: '🌧️' },
    63: { description: 'Moderate rain', icon: '🌧️' },
    65: { description: 'Heavy rain', icon: '⛈️' },
    66: { description: 'Light freezing rain', icon: '🌧️' },
    67: { description: 'Heavy freezing rain', icon: '🌧️' },
    71: { description: 'Slight snow', icon: '🌨️' },
    73: { description: 'Moderate snow', icon: '❄️' },
    75: { description: 'Heavy snow', icon: '❄️' },
    77: { description: 'Snow grains', icon: '❄️' },
    80: { description: 'Slight rain showers', icon: '🌦️' },
    81: { description: 'Moderate rain showers', icon: '🌧️' },
    82: { description: 'Violent rain showers', icon: '⛈️' },
    85: { description: 'Slight snow showers', icon: '🌨️' },
    86: { description: 'Heavy snow showers', icon: '❄️' },
    95: { description: 'Thunderstorm', icon: '⛈️' },
    96: { description: 'Thunderstorm with slight hail', icon: '⛈️' },
    99: { description: 'Thunderstorm with heavy hail', icon: '⛈️' }
  }

  return weatherCodes[code] || { description: 'Unknown', icon: '❓' }
}

/**
 * Get wind direction from degrees
 * @param {number} degrees - Wind direction in degrees
 * @returns {string} Cardinal direction
 */
export function getWindDirection(degrees) {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const index = Math.round(degrees / 22.5) % 16
  return directions[index]
}
