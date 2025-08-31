import React from 'react';
import flower2 from '../assets/flower2.png'
import { NavLink } from 'react-router';
import { FaFacebookF } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
const Footer = () => {
    return (
        <div className='mt-40 bg-black pt-16 pb-10 flex justify-between px-20 -ml-24 -mr-24'>
          <div className=" flex gap-3 items-center">
              <img src={flower2} alt="logo" className='w-32'/>
              <a className="text-4xl font-bold text-[#8BA75E]">Plant<span className='font-extrabold text-[#758B04]'>Care</span></a>
            </div> 
            <div className='text-white'>
              <h1 className='text-2xl'>Terms and Conditions</h1>  
              <h1>Contact with us-tasnimhasan5070@gmail.com</h1>
              <h1> <p>Copyright © {new Date().getFullYear()} - All right reserved</p></h1>  
            </div> 
            <div className='flex gap-3'>
                <NavLink><FaFacebookF color='blue' size={40}/></NavLink>
                <NavLink><FaGithub color='skyblue' size={40}/></NavLink>
            </div>
        </div>
    );
};

export default Footer;