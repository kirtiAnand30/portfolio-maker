import React from 'react'

import { Link } from 'react-router-dom'
const Content = () => {
 
  return (
    <div className='px-6 md:px-16 py-12 md:py-20'>
        <div className='bg-blue-500/20 backdrop-blur-sm px-10 py-5 md:p-12 rounded-xl flex-1'>
          <h1 className='font-bold text-white leading-tight'>
            <span className='block text-6xl md:text-5xl font-bold italic lg:text-6xl'>
              Build a Portfolio
            </span>
            <span className='block text-5xl md:text-4xl lg:text-5xl italic text-blue-300 mt-3  ml-7 [text-shadow:0_0_10px_rgba(59,130,246,0.7)]'>
              That Speaks for You
            </span>
          </h1>

          <p className='mt-6 text-white/90 text-base md:text-lg leading-relaxed max-w-xl font-semibold '>
              Your portfolio is your digital identity. It highlights your skills, projects, and
            creativity, helping you stand out in today's competitive world. Our website makes
            it easy to build a stunning portfolio with customizable templates, so you can focus
            on showcasing your work instead of writing code.
          </p>



        <button onClick={()=>
          document.getElementById("builder")?.scrollIntoView({
            behavior:"smooth",
          })
        }
        className="mt-6 rounded-2xl border border-blue-400/30 bg-blue-600/10 px-8 py-4 text-2xl font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-blue-600/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]" >
  Start Building
</button>
          

        </div>

      
    </div>
  )
}

export default Content
