import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Datatable from './components/Datatable'
import DataCard from './components/DataCard'
import Profile from './components/Profile'
import Navigation from './components/Navigation'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/*<Navigation/><br/>
      <h1>Maximux Decimus Meridius </h1> 
      <Datatable/><br /><br /><br /><br /><br />
      <Login/><br /><br /><br /><br />
      <DataCard/><br /><br /><br /><br /><br />
      <Profile name="Albin"/><br /> */}
      <BrowserRouter>
      <Navigation/>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/d" element={<Datatable />} />
          <Route path="/c" element={<DataCard />} />
          <Route path="/p" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
