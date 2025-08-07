import React, { useEffect } from 'react'
import { useState } from 'react';
const TimeCard = ({ ondelete }) => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [lap,setLap] = useState([]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10); // 
    } else if (!isRunning ) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

const formateTime = (time) => {
  const minutes = Math.floor((time / 60000) % 60);
  const seconds = Math.floor((time / 1000) % 60);
  const milliseconds = Math.floor((time / 10) % 100);
  return `${("0" + minutes).slice(-2)}:${("0" + seconds).slice(-2)}:${("0" + milliseconds).slice(-2)}`;
}

  const handleLap = () => {
    setLap(prev => [...prev, formateTime(time)]);
  }
  return (
    <>  
      <div className='h-[260px] w-[480px] rounded-2xl  flex justify-center bg-amber-200'>
        <span className='absolute mt-[5px] text-3xl font-bold'>{formateTime(time)}</span>

        <button  onClick={() => setIsRunning(true)} className='ml-4 mt-[50px] h-[30px] rounded-[5px] w-[80px] bg-[black] text-white'>start</button>
        <button onClick={() => setIsRunning(false)} className='ml-4 h-[30px] mt-[50px] rounded-[5px] w-[80px] bg-[black] text-white'>stop</button>
        <button onClick={() => setTime(0)} disabled={isRunning} className={`ml-4 mt-[50px] h-[30px] rounded-[5px] w-[80px] bg-[black] text-white ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}>reset</button>
        <button onClick={ondelete} className='ml-4 h-[30px] mt-[50px] rounded-[5px] w-[80px] bg-[black] text-white'>delete</button>
        <button onClick={handleLap} className='ml-4 h-[30px] mt-[50px] rounded-[5px] w-[80px] bg-[black] text-white'>lap</button>
            <div className='flex flex-col  absolute mt-[100px] items-center justify-center'>
              {lap.map((l, index) => (
                <div key={index}>{l}</div>
              ))}
            </div>
      </div>
      
    </>
  )
}

export default TimeCard
