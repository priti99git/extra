// import UserContext from "./Parent"
import React  from 'react'

import { useNameContext } from './Parent'
import { UserContext } from './Parent'

const Child = () => {
const {userName,theme,setTheme}=useNameContext()

console.log(theme,"theme");

const toggle=()=>{

  setTheme(theme==="light"?"dark":"light")
}
  return (
   <>
   <h1>name:- {userName}</h1>
   {theme}
   <button 
   style={{
    backgroundColor: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
  }} onClick={toggle} > Click me
  </button>
   </>
  )
}

export default Child
