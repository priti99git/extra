import React from 'react'
import Navbar from './Navbar';
import SideBar from './SideBar';
import Footer from './Footer';

const Childrenn = ({ children }) => {
  return (
    <>
      <div className='flex-1'>
        <Navbar/>
        <div className='flex justify-baseline '>
        <SideBar/>
      <div className='flex-2'>{children}</div>
      </div>
      <Footer/>
      </div>
    </>
  );
};
export default Childrenn
