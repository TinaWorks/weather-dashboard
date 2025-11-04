import React, { useState, useEffect, useRef } from 'react'
import { Search, MapPin, Loader } from 'lucide-react'
import { fetchLocationSuggestions } from '../services/weatherService'
import './SearchBar.css'

function SearchBar({ onLocationSelect, onCurrentLocation }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const searchLocations = async () => {
      if (query.length < 2) {
        setSuggestions([])
        return
      }

      setLoading(true)
      try {
        const results = await fetchLocationSuggestions(query)
        setSuggestions(results)
        setShowSuggestions(true)
      } catch (error) {
        console.error('Error fetching suggestions:', error)
        setSuggestions([])
      } finally {
        setLoading(false)
      }
    }

    const debounceTimer = setTimeout(searchLocations, 300)
    return () => clearTimeout(debounceTimer)
  }, [query])

  const handleSelectLocation = (location) => {
    setQuery(location.displayName)
    setShowSuggestions(false)
    onLocationSelect(location)
  }

  return (
    <div className="search-bar-container" ref={searchRef}>
      <div className="search-bar">
        <div className="search-input-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search for a city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          />
          {loading && <Loader size={20} className="loading-icon" />}
        </div>
        <button className="btn btn-primary" onClick={onCurrentLocation}>
          <MapPin size={18} />
          Use My Location
        </button>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-dropdown fade-in">
          {suggestions.map((location, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => handleSelectLocation(location)}
            >
              <MapPin size={16} />
              <span>{location.displayName}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar
