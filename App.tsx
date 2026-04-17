import React from 'react'
import { ThemeProvider } from './ThemeContext'
import Header from './components/Header'
import Sobre from './components/Sobre'
import Hobbies from './components/Hobbies'
import Projetos from './components/Projetos'
import Footer from './components/Footer'

function App() {
  return (
    <ThemeProvider>
      <div>
        <Header />
        <Sobre />
        <Hobbies />
        <Projetos />
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
