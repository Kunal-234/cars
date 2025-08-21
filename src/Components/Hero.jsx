import React from 'react'
import Navbar from './Navbar'
import car1 from '../images/car1.png'
import car2 from '../images/car2.png'
import car3 from '../images/car3.png'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='w-screen hero h-screen '>
      <Navbar />
      <div className='upper h-[50vh] pt-1'>
        <h1 className='luxury-heading text-8xl max-md:text-7xl max-sm:text-7xl'>LUXURY THRILLS</h1>
      </div>

      <div className='bottom flex'>
        <div className='left flex gap-4 mt-12 p-4 ml-4'>
          <img className='z-10 h-[170px] hidden md:block hover:scale-105 duration-300 ' src={car1} alt="" />
          <img className='z-10 h-[170px] hidden md:block hover:scale-105 duration-300' src={car2} alt="" />
          <img className='z-10 h-[185px] hidden md:block hover:scale-105 duration-300' src={car3} alt="" />
        </div>
        <div className="right h-[230px] w-[550px] max-sm:h-[200px] max-sm:mt-16  max-sm:text-sm  backdrop-blur-sm  shadow-2xl shadow-black text-white ml-24 mt-8 rounded-4xl">
          <div className='left  gap-4 mt-12 max-sm:mt-8 max-sm:ml-10 ml-12 pe-2 '>
            <p className='text-gray-100 uppercase max-sm:text-xs'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate distinctio libero pariatur nam quia hsysysg hwhh deserunt provident?</p>
         <Link to='/store'>   <button className='mt-4 p-2 bg-[#FF465F] max-sm:text-xs rounded px-4 cursor-pointer hover:bg-[#FF465F]/80'>EXPLORE</button></Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
