import { useState } from 'react'
import React from 'react'
import Timer from './Timer'
import StopWatch from './StopWatch'
import Ui from './Ui'
import UIPart from './UiPArt'
import TimeCard from './TimeCard'

const App = () => {
const [add,setAdd] = useState([]);


const handleAdd = () => {
  setAdd(prev=>[...prev,Date.now()])
}
 const handledelete = (id) => {
    setAdd(prev => prev.filter(item => item !== id));
  };


return (
    <div>
      {/* <Timer/>
      <StopWatch/> */}
      {/* <Ui/> */}

      {/* <UIPart/> */}
      <button onClick={handleAdd} className='flex flex-col items-center justify-center h-screen'>
         add
      </button>


<div>
  {add.map((id) => (
    <div  key={id} className='flex flex-col items-center justify-center mt-[50px]'>
      <TimeCard ondelete={() => handledelete(id)} />
    </div>
  ))}

</div>

    </div>
  )}



export default App
