import { createContext, useContext, useState } from "react";

export const UserContext=createContext()

export const UserProvider=({children})=>{
  const userName="priti"
  const [theme,setTheme]=useState("light")

  return( 
    <UserContext.Provider value={{userName,theme,setTheme}}>
      {children}
    </UserContext.Provider>
  )
}


//custom hooks 1- start with use Prefix , 2- make sure to import and export it correctly

export const useNameContext=()=>{
  const context =useContext(UserContext)
  if(context ===undefined){
    throw new Error("Component is outSide UserProvider")
  }
  return context
}

// using useNameContext at the place of useContext(UserContext)  in your child component 


