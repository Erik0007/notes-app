import React, { useState } from 'react'





const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] =useState('')
  const [task, setTask] = useState([])
  const submitHandler = (e)=> {
    e.preventDefault()
    
  const copyTask =[...task];
  copyTask.push({title,details})
  setTask(copyTask)
  
  
    setTitle('')
    setDetails('')

  } 

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
    
  }

  return (
    <div className='h-screen lg:flex bg-black bg-cover text-white ' >
      <form onSubmit={(e)=>{
       submitHandler(e)} 
      } className='flex items-start p-10 gap-4 flex-col lg:w-1/2 '  >
        <h1 className='text-3xl font-bold'> Add Notes</h1>
        
          <input
         type ="text"
          placeholder ='Enter Notes Heading'
           className='px-5 py-2 w-full outline-none h-15 border-2 rounded'
           value={title}
           onChange={(e)=>{
            setTitle(e.target.value)
           }}
           />
        
        <textarea
         type="text" 
         className='px-5 h-42 py-2 border-2 outline-none flex items-start flex-row  w-full rounded' 
         placeholder='Write Details'
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}/>
       
      
      <button className='bg-white active:bg-gray-300 outline-none w-full text-black border-2 px-5 py-2 rounded'>Add Note</button>
        
      </form>
      <div className='lg:w-1/2  lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap item-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
        {task.map(function(elem,idx){
          return <div key={idx} className="h-52 w-40 flex justify-between flex-col relative items-start  rounded-2xl text-black bg-cover pt-9 py-10 px-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRScg-F0-n7uC3MnEu_TQl_-7bxIAmE54TlBQ&s')]">
            <div>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='mt-4 leading-tight text-xs font-semibold text-gray-700'>{elem.details}</p>
            </div>
            <button onClick={()=> {
              deleteNote(idx)
            }} className ='w-full cursor-pointer active:scale-95 bg-red-400 rounded py-1 text-xs font-bold text-white'>Delete</button>
          </div >

        })}
       
        </div>
        </div>
        </div>
  )
}

export default App
