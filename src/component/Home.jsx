import React from 'react';
import '../App.css'
import Theme from './Theme';
import Slider from './Slider';
import Newplant from './Newplant';
import Navbar from './Navbar';
import Beginnerplant from './Beginnerplant';
import Mistakes from './Mistakes';
import Footer from './Footer';
const Home = () => {
  const togglethem=(e)=>{
    if(e.target.checked){
      document.documentElement.setAttribute('data-theme','dark')
    }
    else{
      document.documentElement.setAttribute('data-theme','light')
    }
  }
    return (
      <div>
        <Navbar></Navbar>
        <div className='mt-5 flex justify-between'>
          <p className='text-3xl cardo-regular text-green-600'>PROPER CARE <span className='font-bold text-green-600'>OF PLANTS</span></p>
           <input
  type="checkbox"
  value="synthwave"
  className="toggle theme-controller col-span-2 col-start-1 row-start-1 border-sky-400 bg-amber-300 [--tglbg:var(--color-sky-500)] checked:border-blue-800 checked:bg-blue-300 checked:[--tglbg:var(--color-blue-900)]" onChange={togglethem}/>
        </div>
      
        <Slider></Slider>
        
        <Newplant></Newplant>

      <Beginnerplant></Beginnerplant>

      <Mistakes></Mistakes>
    
         <Footer></Footer>
         
        </div>
    );
};

export default Home;