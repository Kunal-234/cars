import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import WhyChoose from './Pages/WhyChoose'
import Store from './Pages/Store'
import Booking from './Pages/Booking'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Footer from './Components/Footer'
import Register from './Pages/Register'

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/whychooseus' element={<WhyChoose />} />
          <Route path='/store' element={<Store />} />
          <Route path='/booking' element={<Booking />} />
          <Route path='/about-us' element={<About />} />
          <Route path='/contact-us' element={<Contact />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </main>

      {/* Footer always visible */}
      {/* <Footer /> */}
    </div>
  )
}

export default App
