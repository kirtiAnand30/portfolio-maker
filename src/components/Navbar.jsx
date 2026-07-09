import React from 'react'
import { FaHome } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Navbar = () => {
  
  return (
    <div className='flex  justify-between items-center px-10 py-6 '>
        <h3 className=' flex font-italic text-white p-8  font-bold  text-3xl  [text-shadow:0_0_8px_rgba(59,130,246,0.6)]'>𝒫𝑜𝓇𝓉𝒻𝑜𝓁𝒾𝑜 𝑀𝒶𝓀𝑒𝓇 </h3>
        
        <div className='hidden md:flex gap-12 text-white/80 text-2xl font-bold  '>
        <Link to='/'
        onClick={()=>{
          document.getElementById("builder")?.scrollIntoView({
            behavior:"smooth",
          },100);
        }} className='  px-5 py-2
    rounded-xl
    transition-all duration-300
    hover:bg-blue-500/20
    hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]
    hover:text-white
    hover:scale-105'> <FaHome /></Link>
        <Link 
         onClick={()=>{
          document.getElementById("builder")?.scrollIntoView({
            behavior:"smooth",
          },100);
        }}  to='/about' className='  px-5 py-2
    rounded-xl
    transition-all duration-300
    hover:bg-blue-500/20
    hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]
    hover:text-white
    hover:scale-105'>About us</Link>
       
        <Link   onClick={()=>{
          document.getElementById("builder")?.scrollIntoView({
            behavior:"smooth",
          },100);
        }}  href='/build' className='  px-5 py-2
    rounded-xl
    transition-all duration-300
    hover:bg-blue-500/20
    hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]
    hover:text-white
    hover:scale-105'>Build</Link>

      </div>
      
    </div>
    
  )
}

export default Navbar
