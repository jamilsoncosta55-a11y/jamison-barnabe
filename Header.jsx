import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeContext'

function Header() {
  const { isDark, toggleTheme } = useContext(ThemeContext)

  return (
    <header>
      <div className="header-top">
        <h1>Meu Portfólio</h1>
        <button className="theme-toggle" onClick={toggleTheme} title="Alternar tema">
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
      <h2>Jamison Da Costa Barnabé</h2>
      <img src="/jamilson.jpeg" alt="jamilson" className="perfil" />
    </header>
  )
}

export default Header
