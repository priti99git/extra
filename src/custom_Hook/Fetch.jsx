import React,{useState,useEffect} from "react"

export const useFetch=(url)=>{
 
    const [data,setData]= useState(null)
    const [loading,setLoading]= useState(true)
    const [error,setError]= useState(null)

    useEffect(()=>{
      async function fetchData() {
        try{
        const res=await fetch(url);
        const jsonData=await res.json();
        setData(jsonData);
        setLoading(false);
      }catch(error){
        setError(error,"err")
        setLoading(false)
      }
    }
    fetchData()
    },[url])

return {data,loading,error}

}
export default useFetch