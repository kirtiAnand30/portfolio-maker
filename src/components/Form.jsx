import React from 'react'
import { useState } from 'react'
const Form = ({onGenerate}) => {

  const[name,setName]=useState('');
  const[role,setRole]=useState('');
  const[skills,setSkills]=useState('');
  const[aboutskills,setAboutskills]=useState('');
  const[aboutCard1,setaboutCard1]=useState('');
  const[aboutCard2,setaboutCard2]=useState('');
  const[aboutCard3,setaboutCard3]=useState('');
  const[projects,setProjects]=useState([]);
  const[projectName,setProjectName]=useState('');
  const[projectDesc,setProjectDesc]=useState('');
  const [open, setOpen] = useState(false);
  const[profile,setProfile]=useState()

  const[theme,setTheme]=useState('');
 
  const themeColors={
    "": "bg-gray-500",
  "1": "bg-purple-600",
  "2": "bg-blue-600",
  "3": "bg-pink-600",
  "4": "bg-orange-500",
  }

  const handleSubmit=(e)=>{
    e.preventDefault();

  onGenerate({name,role,aboutCard1,aboutCard2,aboutCard3,skills,aboutskills,theme,projects,profile})
    
  }
  const AddProject=(e)=>{
    e.preventDefault();
    if(projectName.trim()===''){
      return;
    }
    const newProject={name :projectName,desc:projectDesc};
    setProjects([...projects,newProject]);
    setProjectName('');
    setProjectDesc('');
     
  }

  
  


  return (
   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black flex justify-center items-center p-8 rounded-4xl">
    <div className="w-full max-w-3xl bg-white backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
            <form className='flex flex-col gap-5 p-6' onSubmit={handleSubmit}>





            <label className=' text-sm font-medium text-gray-800'>Name</label>
           
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}
            className='flex flex-col gap-1 border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all duration-300 p-3
focus:scale-[1.02]' placeholder='enter name'/>





            <label className=' gap-1 text-sm font-medium text-gray-800'>Role</label>
            <input value={role}  onChange={(e)=>setRole(e.target.value)}
            type="text" className=' flex flex-col gap-1   p-3 border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all duration-300
focus:scale-[1.02]' placeholder='write about your role'/>

            <label className=' text-sm font-medium text-gray-800'>About u</label>
            <textarea    value={aboutCard1}  onChange={(e)=>setaboutCard1(e.target.value)}  type='text' className='border border-blue-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white  resize-none transition-all duration-300
focus:scale-[1.02]' rows={4}  placeholder='desribe your self'/>
            <textarea    value={aboutCard2}  onChange={(e)=>setaboutCard2(e.target.value)}  type='text' className='border border-blue-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white  resize-none transition-all duration-300
focus:scale-[1.02]' rows={4}  placeholder='describe your passion'/>
            <textarea    value={aboutCard3}  onChange={(e)=>setaboutCard3(e.target.value)}  type='text' className='border border-blue-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white  resize-none transition-all duration-300
focus:scale-[1.02]' rows={4}  placeholder='describe your goal'/>

            <label className='  text-sm font-medium text-gray-800'>Skills</label>
            <input type="text" value={skills}  onChange={(e)=>setSkills(e.target.value)}  className=' flex flex-col gap-1  p-3 border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all duration-300
focus:scale-[1.02]' placeholder='enter skills '/>
              <textarea    value={aboutskills}  onChange={(e)=>setAboutskills(e.target.value)}  type='text' className='border border-blue-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white  resize-none transition-all duration-300
focus:scale-[1.02]' rows={4}  placeholder='describe your skills '/>
          
          <label className=' text-sm font-medium text-gray-800'>name of your porjects:</label>

            <input type="text"  value={projectName}  onChange={(e)=>setProjectName(e.target.value)}  className=' flex flex-col gap-1   p-3 border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all duration-300
focus:scale-[1.02]' placeholder='projects'/>
<textarea    value={projectDesc}  onChange={(e)=>setProjectDesc(e.target.value)}  type='text' className='border border-blue-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white  resize-none transition-all duration-300
focus:scale-[1.02]' rows={4}  placeholder='describe your project '/>
      <button
  type="button"
  className="mt-8 w-full bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600
  text-white font-semibold py-3 rounded-xl
  shadow-lg hover:scale-105 hover:shadow-pink-500/40
  transition-all duration-300"
  onClick={AddProject}
>
  Add project
</button>
   
           
    <div className="relative w-full">

  {/* Select Button */}
  <label className=' text-sm font-medium text-gray-800' >Select theme</label>
  <div
    onClick={() => setOpen(!open)}
    className="
      w-full
      px-4
      py-3
      rounded-xl
      bg-white/10
      backdrop-blur-md
      border
      border-blue-400/40
      text-white
      shadow-lg
      cursor-pointer
      outline-none
      transition-all
      duration-300
      hover:border-cyan-400
      hover:bg-white/20
      flex
      justify-between
      items-center
    "
  >
    <span className='flex items-center gap-5'>
      <span className={`w-4 h-4  px-7 py-4 rounded-4xl ${themeColors[theme] || "bg-pink-500"}`}></span>
  {{
    "": "Choose Theme",
    "1": "Dark Purple",
    "2": "Blue",
    "3": "Pink",
    "4": "Orange",
  }[theme] || "Choose Theme"}
</span>

    <span
      className={`transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
    >
      ▼
    </span>
  </div>

  {/* Dropdown */}
  {open && (
    <div
      className="
        absolute
        mt-2
        w-full
        bg-[#111827]
        border
        border-gray-700
        rounded-xl
        p-4
        shadow-2xl
        z-50
      "
    >
      <div className="flex gap-4 flex-wrap justify-center">

        <button
          onClick={() => {
            setTheme("1");
            setOpen(false);
          }}
          className="
            w-14
            h-8
            rounded-full
            bg-purple-600
            border
            border-purple-400
            transition-all
            duration-300
            hover:scale-110
            hover:shadow-lg
            hover:shadow-purple-500/50
          "
        />

        <button
          onClick={() => {
            setTheme("2");
            setOpen(false);
          }}
          className="
            w-14
            h-8
            rounded-full
            bg-blue-600
            border
            border-blue-400
            transition-all
            duration-300
            hover:scale-110
            hover:shadow-lg
            hover:shadow-blue-500/50
          "
        />

        <button
          onClick={() => {
            setTheme("3");
            setOpen(false);
          }}
          className="
            w-14
            h-8
            rounded-full
            bg-pink-600
            border
            border-pink-400
            transition-all
            duration-300
            hover:scale-110
            hover:shadow-lg
            hover:shadow-pink-500/50
          "
        />
        <button
  onClick={() => {
    setTheme("4");
    setOpen(false);
  }}
  className="
    w-14
    h-8
    rounded-full
    bg-orange-500
    border
    border-orange-400
    transition-all
    duration-300
    hover:scale-110
    hover:shadow-lg
    hover:shadow-orange-500/50
  "
/>

      </div>
    </div>
  )}

</div>

<label  htmlFor='photoUpload' className=' flex
    items-center
    justify-center
    w-full
    h-10
    rounded-2xl
    border-2
    border-dashed
    border-blue-400
    bg-gradient-to-br
    from-blue-50
    to-cyan-50
    cursor-pointer
    transition-all
    duration-300
    hover:border-cyan-500
    hover:bg-cyan-50
    hover:scale-[1.02]
    hover:shadow-lg
  "'>
  Upload your profile
</label>
<input type="file" accept="image/*" id="photoUpload" className='hidden'   onChange={(e)=>setProfile(URL.createObjectURL(e.target.files[0]))}/>

{
  profile && 
  <div className='flex justify-center mt-6'>
    <img 
  src={profile}
  alt="preview"
 
className='w-20 h-20 rounded-full object-cover border-4 border-blue-400 mt-4  shadow-xl shadow-cyan-500/30 transition-all duration-300 hover:scale-105'/>
</div>
}
<button
  type="submit"
  className="mt-8 w-full bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600
  text-white font-semibold py-3 rounded-xl
  shadow-lg hover:scale-105 hover:shadow-pink-500/40
  transition-all duration-300"
>
  Generate Portfolio 🚀
</button>

            
        </form>
        </div>
      
    </div>
  )
}

export default Form
