import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className='min-h-screen px-6 md:px-16 py-16 text-white'>
      <div className='max-w-4xl mx-auto bg-blue-500/20 backdrop-blur-sm rounded-xl p-8 md:p-12'>
        
        <h1 className='text-4xl md:text-5xl font-bold italic mb-6'>
          About Portfolio Maker
        </h1>

        <p className='text-lg leading-relaxed text-white/90 mb-6'>
          Portfolio Maker is a free tool that helps you build a professional-looking 
          portfolio in minutes — no coding required. Just fill in your details, pick a 
          theme, and generate a shareable, downloadable portfolio you can use anywhere.
        </p>

        <h2 className='text-2xl font-semibold mt-10 mb-4'>How it works</h2>
        <ul className='list-disc list-inside space-y-2 text-white/90 leading-relaxed'>
          <li>Enter your name, role, and a short description about yourself</li>
          <li>Add your skills and any projects you want to showcase</li>
          <li>Choose from multiple color themes to match your style</li>
          <li>Upload a profile photo</li>
          <li>Download your generated portfolio as an image, ready to share</li>
        </ul>

        <h2 className='text-2xl font-semibold mt-10 mb-4'>Why I built this</h2>
        <p className='text-lg leading-relaxed text-white/90 mb-6'>
          Not everyone has the time or coding skills to build a portfolio site from 
          scratch. This tool removes that barrier — just fill a form, and get a 
          polished portfolio instantly.
        </p>

        <Link 
          to='/' 
          className='inline-block mt-6 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-all duration-300'
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default About