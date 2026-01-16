import React, { lazy, useState } from 'react'
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Childrenn from './Childrenn'
import Navbar from './Navbar'
import SideBar from './SideBar'
import Content from './Content'
import Content2 from './Content2'
import About from './About';
import Profile from './Profile';
import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';

const Main = () => {
  
  const Content=lazy(()=> import ("./Content"))
  const Content2=lazy(()=>import ("./Content2"))

  const [search,setSearch]=useState("")
    const { t } = useTranslation();
  
    const contentData = [
      t('content.contentH1'),
      t('content.contentP1'),
      t('content.contentP2')
    ];
      const fil=contentData.filter((f)=>f.toLowerCase().includes(search.toLowerCase()))
      console.log(fil,"fillll");
      
      console.log(contentData,"content");
      
  return (
    <>
<div className='bg-sky-200'>
      <label className=''>Search</label>
      <input className='m-3 border-gray-50 bg-amber-50 text-gray-400 px-2 rounded-2xl' type='text'  placeholder='Search...' name='search' value={search} onChange={(e)=>setSearch(e.target.value)} >
    </input>
    </div>
      <BrowserRouter>
      <Suspense fallback={<div> Loading .....</div>}>
        <Childrenn >
            <Routes>
              <Route path="/" element={<Content fil={fil}/>} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Content2 />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Childrenn>
          </Suspense>
    </BrowserRouter>
  
    </>
  )
}

export default Main
