import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Card'
import Component from './component'


function App() {
  const [count, setCount] = useState(9)
  function  funk( ) {
    setCount(count+2)
  }
  useEffect(()=>{
    console.log("bhai kaam ok ha ")
    
  })

   

  return (
    <>
    <div className='grid grid-cols-4 gap-5 p-2 max-[1000px]:grid-cols-3 max-[789px]:grid-cols-2'> 

       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
        
       </div>
        
       <h1>{count}</h1>
       <button onClick={funk} className='bg-red-800 h-20 pl-40'>button</button>
    </>
  )
}

export default App 
