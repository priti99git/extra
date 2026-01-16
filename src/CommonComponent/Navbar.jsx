import React, { } from 'react'
import { Link } from 'react-router-dom'
import i18next from './i18n'
import LangSelector from './LangSelector'
// import { useTranslation } from 'react-i18next'

const Navbar = () => {
  // const [search,setSearch]=useState("")
  // const { t } = useTranslation();

  // const contentData = [
  //   t('content.contentH1'),
  //   t('content.contentP1'),
  //   t('content.contentP2')
  // ];
    // const fil=contentData.filter((f)=>f.toLowerCase().includes(search.toLowerCase()))
    // // setSearch(fil)
    // console.log(fil,"f");
    // console.log(search,"search");


  const changeLanguage=(lng)=>{
    i18next.changeLanguage(lng)
  }
  return (
    <>
      <nav className=''>
      <div className='flex bg-sky-200 justify-between p-3' >
        {/* logo */}
        <div className='w-[50px] h-[20px] rounded-4xl mx-3 '>
        <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0qCreqkTZL0F0bF9kZctFE1XVFocO__70kw&s' alt='logo' ></img>
        <span className='font-mono text-amber-300 font-bold shadow-2xl bg-amber-50 justify-center'>Limes</span>
        </div>

    {/* <div className='m-5'>
 
      <input className='m-3 border-gray-50 bg-amber-50 text-gray-400 px-2 rounded-2xl' type='text'  placeholder='Search...' name='search' value={search} onChange={(e)=>setSearch(e.target.value)} >
    </input></div> */}

       <div className='mr-4'>
         <ul className='flex justify-between '>
         <li className='mr-2'><Link to="/" className="font-bold text-white hover:text-blue-600">Home</Link></li>
      <li className='mr-2'><Link to="/about" className=" font-bold text-white hover:text-blue-600">About</Link></li>
      <li className='mr-2'><Link to="/contact" className=" font-bold text-white hover:text-blue-600">Contact</Link></li>
      <li className='mr-2'><Link to="/profile" className="font-bold text-white hover:text-blue-600">Profile</Link></li>
        </ul>
        {/* buttons */}
        
        <div className='flex justify-end'>     
             <button className='m-2 border-2 text-amber-300 border-blue-400 rounded-xl px-2 bg-white hover:bg-sky-600' onClick={() => changeLanguage('hi')}>Hindi</button>
        <button className='m-2 border-2  text-amber-300 border-blue-400 rounded-xl px-2  bg-white hover:bg-sky-600' onClick={() => changeLanguage('en')}>English</button>
        </div>
        <LangSelector/>
        </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
