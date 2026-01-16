import React, { useEffect, useState } from 'react'

const Mount = () => {
 const[seconds,setseconds]=useState(0)

 useEffect(()=>{
  console.log("componenet mounted for the first time");
 const interval= setInterval(()=>{ 
  setseconds(prev=>prev+1)
 },1000)

 return ()=>{
  console.log("component will unmount clear");
  // if(seconds ==10){
    clearInterval(interval)
  // }
 }
 },[])

 useEffect(()=>{
  console.log(`updated in ${seconds}s`);
 },[seconds])
 
  return (
    <div>
      <h1>updated in {seconds}</h1>
    </div>
  )
}

export default Mount
