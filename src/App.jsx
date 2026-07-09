import React ,{useState} from 'react'
import {Routes,Route} from 'react-router-dom';
import bg from './assets/bg.jpg';
import Navbar from './components/Navbar';
import Content from './components/Content'
import Form from './components/Form';
import About from './components/About';
import Createdportfolio from './components/Createdportfolio';
const App = () => {

  const[portfoliodata,setPortfoliodata]=useState({
    name:'',
    role:'',
    about:'',
    skills:'',
    projects:[ ],
    theme:''
  });
  const handelGenerate=(data)=>{
    setPortfoliodata(data);
  }
  return (
    <div className='min-h-screen bg-cover bg-center' style={{backgroundImage:`url(${bg})`}}>
  <Navbar/>
  <Routes>
   
    <Route path='/' element={
     <>
     <Content/>
  <div  id="builder"
  className='flex flex-col lg:flex-row gap-6 p-6'>
    <div className=' '>
      <Form onGenerate={handelGenerate}/>
    </div>
    <div className='lg:w-2/3'>
      <Createdportfolio data={portfoliodata}/>
    </div>
  </div>
  </>}/>
  <Route path='/about' element={<About/>}/>
    
  </Routes>
 
</div>
  )
}

export default App
