import React from 'react'
import { Cloud } from 'lucide-react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Cloud size={32} strokeWidth={2} />
          <h1>Weather Dashboard</h1>
        </div>
        <p className="tagline">Professional weather insights at your fingertips</p>
      </div>
    </header>
  )
}

export default Header
