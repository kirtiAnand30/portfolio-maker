import React ,{useRef} from 'react'
import html2canvas from 'html2canvas-pro';
import images1 from '../assets/images.jpg';
import images2 from '../assets/images5.jpg';
import images3 from '../assets/images4.jpg';
import images4 from '../assets/images3.jpg';




const themes = {
  '1': {
    bgGradient: 'linear-gradient(to bottom right, #030712, #ec4899, #9333ea)',
    sectionBg: '#0a0a0f',
    cardBg: 'rgba(255, 255, 255, 0.05)',
    accent: '#c084fc',
    glow: '0 0 25px rgba(168, 85, 247, 0.5)',
    heroTagline: 'Crafting dark, bold digital experiences',
    aboutHeading: 'Who I Am',
    skillsHeading: 'My Arsenal',
    projectsHeading: "Things I've Built",
    image:images1
  },
  '2': {
    bgGradient: 'linear-gradient(to bottom right, #030712, #111827, #14b8a6, #030712)',
    sectionBg: '#0a0f14',
    cardBg: 'rgba(255, 255, 255, 0.05)',
    accent: '#60a5fa',
    glow: '0 0 25px rgba(59, 130, 246, 0.5)',
    heroTagline: 'Building clean, modern digital solutions',
    aboutHeading: 'My Story',
    skillsHeading: 'Tech Stack',
    projectsHeading: 'Selected Work',
     image:images2
  },
  '3': {
    bgGradient: 'linear-gradient(to bottom right, #000000, #4ade80, #000000)',
    sectionBg: '#0a0f0a',
    cardBg: 'rgba(255, 255, 255, 0.05)',
    accent: '#4ade80',
    glow: '0 0 25px rgba(34, 197, 94, 0.5)',
    heroTagline: 'Growing ideas into digital reality',
    aboutHeading: 'My Roots',
    skillsHeading: 'What I Cultivate',
    projectsHeading: 'My Growth',
     image:images3
  },
  '4': {
  bgGradient: 'linear-gradient(to bottom right, #000000, #ea580c, #facc15)',
  sectionBg: '#0f0a05',
  cardBg: 'rgba(255, 255, 255, 0.05)',
  accent: '#fb923c',
  glow: '0 0 25px rgba(251, 146, 60, 0.5)',
  heroTagline: 'Bringing bold energy to every project',
  aboutHeading: 'My Spark',
  skillsHeading: 'My Toolkit',
  projectsHeading: 'What I\'ve Made',
   image:images4
},
}

const Createdportfolio = ({ data }) => {
  const currentTheme = themes[data.theme] || themes['1'];

  const fallbackProjects = [
    { name: 'Sip and Blossom Website', desc: 'Lorem ipsum...' },
    { name: 'Dreamy Portfolio', desc: 'Lorem ipsum...' },
    { name: 'Nature Blog UI', desc: 'Lorem ipsum...' }
  ];

  const projectsToShow = data.projects && data.projects.length > 0 ? data.projects : fallbackProjects;

  const skillsToShow = data.skills
    ? data.skills.trim().split(/\s+/)
    : ['Html', 'css', 'nodejs', 'react', 'java'];


    const portfolioRef=useRef(null);

const handleDownload = async () => {
  try {
    const element = portfolioRef.current;
    console.log('element:', element);
    const canvas = await html2canvas(element);
    const imageData = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = imageData;
    link.download = 'portfolio.png';
    link.click();
  } catch (error) {
    console.error('Download failed:', error);
  }
};
  return (
    
    <>
   
   
    <div ref={portfolioRef}> 
    
      {/* HERO */}
      <div
        className='flex flex-col justify-center items-center min-h-screen w-full p-8 mb-8'
        style={{ background: currentTheme.bgGradient }}
      >
        <div className='max-w-7xl w-full flex items-center justify-between'>
          {/* left */}
          <div className='w-1/2'>
            <h1 className='text-4xl font-bold text-white italic'>
              Hi there, I'm {data.name || 'Alexa'}
            </h1>
            <p className='mt-3 p-4 font-semibold text-white text-xl italic'>
              {data.role || currentTheme.heroTagline}
            </p>
            <button
              className='text-white font-bold px-6 py-2 rounded-2xl border border-white/20 transition-all duration-300 hover:scale-105'
              style={{ backgroundColor: currentTheme.accent, boxShadow: currentTheme.glow }}
            >
              Discover me
            </button>
          </div>

          {/* right */}
          <div className='w-1/2 flex justify-center'>
            <img
              src={data.profile || currentTheme.image}
              alt='Profile'
              className='w-96 h-96 rounded-full object-cover border-4'
              style={{ borderColor: currentTheme.accent, boxShadow: currentTheme.glow }}
            />
          </div>
        </div>

        {/* ABOUT */}
        <div
          className='py-20 px-10 rounded-2xl mt-10 w-full max-w-7xl'
          style={{ backgroundColor: currentTheme.sectionBg }}
        >
          <h2 className='text-4xl font-bold text-center text-white'>
            {currentTheme.aboutHeading}
          </h2>

          <div
            className='w-24 h-1 rounded-full mx-auto mt-3 mb-12'
            style={{ backgroundColor: currentTheme.accent }}
          ></div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div
              className='backdrop-blur-md border rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300'
              style={{
                backgroundColor: currentTheme.cardBg,
                borderColor: currentTheme.accent + '33'
              }}
            >
              <h3 className='font-semibold text-lg mb-3' style={{ color: currentTheme.accent }}>
                👤 Who I Am
              </h3>
              <p className='text-gray-200 leading-7'>
                {data.aboutCard1 || 'Passionate Frontend Developer who enjoys building beautiful and responsive websites.'}
              </p>
            </div>

            <div
              className='backdrop-blur-md border rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300'
              style={{
                backgroundColor: currentTheme.cardBg,
                borderColor: currentTheme.accent + '33'
              }}
            >
              <h3 className='font-semibold text-lg mb-3' style={{ color: currentTheme.accent }}>
                💜 What I Love
              </h3>
              <p className='text-gray-200 leading-7'>
                {data.aboutCard2 || 'I enjoy designing modern interfaces and creating elegant user experiences.'}
              </p>
            </div>

            <div
              className='backdrop-blur-md border rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300'
              style={{
                backgroundColor: currentTheme.cardBg,
                borderColor: currentTheme.accent + '33'
              }}
            >
              <h3 className='font-semibold text-lg mb-3' style={{ color: currentTheme.accent }}>
                ✨ My Goal
              </h3>
              <p className='text-gray-200 leading-7'>
                {data.aboutCard3 || 'My goal is to become a skilled Full Stack Developer and build impactful applications.'}
              </p>
            </div>
          </div>
        </div>

        <div className='h-2 w-full mt-4' style={{ backgroundColor: currentTheme.sectionBg }}></div>

        {/* SKILLS */}
        <div
          className='py-20 px-10 rounded-2xl mt-10 w-full max-w-7xl'
          style={{ backgroundColor: currentTheme.sectionBg }}
        >
          <h2 className='text-4xl font-bold text-center text-white'>
            {currentTheme.skillsHeading}
          </h2>

          <div
            className='w-24 h-1 rounded-full mx-auto mt-3 mb-12'
            style={{ backgroundColor: currentTheme.accent }}
          ></div>

          <p className='mt-5 text-md font-semibold' style={{ color: currentTheme.accent }}>
            {data.aboutskills || 'A quick look at the tools and technologies I work with every day.'}
          </p>

          <div className='flex flex-wrap gap-4 mt-4'>
            {skillsToShow.map((skill, index) => (
              <button
                key={index}
                className='bg-black mt-4 font-semibold px-8 py-2 rounded-2xl border transition duration-300 hover:scale-105'
                style={{ color: currentTheme.accent, borderColor: currentTheme.accent }}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div
          className='py-20 px-10 rounded-2xl mt-10 w-full max-w-7xl'
          style={{ backgroundColor: currentTheme.sectionBg }}
        >
          <h2 className='text-4xl font-bold text-center text-white'>
            {currentTheme.projectsHeading}
          </h2>

          <div
            className='w-24 h-1 rounded-full mx-auto mt-3 mb-12'
            style={{ backgroundColor: currentTheme.accent }}
          ></div>

          <div className='rounded-2xl p-8 mt-10' style={{ backgroundColor: currentTheme.cardBg }}>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {projectsToShow.map((project, index) => (
                <div
                  key={index}
                  className='backdrop-blur-md border rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300'
                  style={{
                    backgroundColor: currentTheme.cardBg,
                    borderColor: currentTheme.accent + '33'
                  }}
                >
                  <h3 className='font-semibold text-lg mb-3' style={{ color: currentTheme.accent }}>
                    {project.name}
                  </h3>
                  <p className='text-gray-200 leading-7'>
                    {project.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
     <button 
  onClick={handleDownload} 
  className=' static fixed top-6 left-6 z-50 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-purple-500/40 transition-all duration-300'
>
  Download Portfolio
</button>
    </>
  )
}

export default Createdportfolio;