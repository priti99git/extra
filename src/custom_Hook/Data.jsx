// import React from 'react'
// import useFetch from './Fetch';
// const Data = () => {
//   const {data,loading,error}=useFetch("https://fakestoreapi.com/products");

// import { useEffect, useState } from "react"

// console.log(data,"data");


//   if (loading){
//     return <p>Loading..</p>
//   }
//   if (error){
//     return <p>Error :{error.message}..</p>
//   }

//   return (
//     <>
//     {/* {data && <pre>{JSON.stringify(data,null,2)}</pre>} */}
//     {data &&
//         data.map((item) => {
//           return <p key={item.id}>{item.title}</p>;
//         })}
//     </>
//   )
// }

// export default Data



// export const useFetch=(url)=>{

//   const [data,setData]=useState(null)
//   const [loading,setLoading]=useState(true)


//   useEffect(()=>{
//   const apiData=async()=>{
//     try{

//     const res=await fetch(url)
//     const result=await res.json()
//     setData(result)
//     setLoading(false)
//     }catch(err){
//       console.log(err);
//       setLoading(true)
//     }
//   }
//   apiData(url)
// },[url])
// return {data,loading}
// }
// export default useFetch



import React from "react"
import useFetch from "./Fetch"

const Data=()=>{
 const {data,loading}=useFetch('https://fakestoreapi.com/products')


 if (loading){
  <h1>Loading.....</h1>
 }
  return (
    <>
    {data && data.map((d)=>{
    return <div key={d.id}>
    <h1>{d.id}</h1>
    {d.price}
    </div>
    
    }
    )}
    </>
  )
}
export default Data