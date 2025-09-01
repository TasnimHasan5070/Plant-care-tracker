import React, { useContext } from 'react';
import flower2 from '../assets/flower2.png'
import userpic from '../assets/userpic.png'
import { IoHomeOutline } from "react-icons/io5";
import { PiPlantFill } from "react-icons/pi";
import { GiPlantSeed } from "react-icons/gi";
import { PiPottedPlantDuotone } from "react-icons/pi";
import { NavLink } from 'react-router';
import { Authcontext } from './Authcontext';
/*<ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>*/
const Navbar = () => {
  const {user,logout}=useContext(Authcontext)
  const handlelogout=()=>{
    logout()
    .then(console.log('logout successfully'))
  }
    return (
       <div>
        <div className="navbar bg-base-100 w-[1320px] mx-auto mt-4 shadow-sm border-[#d2fa09] border-2 rounded-3xl px-7 flex justify-between gap-3">
  <div className=" flex gap-3 items-center">
    <img src={flower2} alt="logo" className='w-24'/>
    <a className="text-3xl font-bold text-[#8BA75E]">Plant<span className='font-extrabold text-[#758B04]'>Care</span></a>
  </div>
  
      <div className="flex gap-4">
      <div>
        <div className="lg:tooltip" data-tip="home">
      <NavLink to={`/`}><IoHomeOutline size={40} color='green' /></NavLink>
      </div>
      </div>
      <div>
        <div className="lg:tooltip" data-tip="All plant">
       <NavLink to={`allplant`}><PiPlantFill size={40} color='green'/></NavLink>
      </div>
      </div>
      <div>
        <div className="lg:tooltip" data-tip="Add plant">
       <NavLink to={`addplant`}><GiPlantSeed size={40} color='green'/></NavLink>
      </div>
      </div>
      <div>
        <div className="lg:tooltip" data-tip="My plant">
        <NavLink to={`myplant`}><PiPottedPlantDuotone size={40} color='green'/></NavLink>
      </div>
      </div>
      </div>
      

      <div className='flex gap-4'>
        <div className="lg:tooltip" data-tip={user?user.displayName:null}>
      <div   className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src={user?user.photoURL:userpic} />
        </div>
      </div>
      </div>
      {

       user?<div><NavLink onClick={handlelogout}><button className="btn btn-outline btn-success border-green-600 border-2 w-28 hover:bg-green-500 hover:text-white font-bold text-lg">LogOut</button></NavLink></div>:<div><div  className='gap-4 flex'>
      <NavLink to={`/login`}><button className="btn btn-outline btn-success border-green-600 border-2 w-28 hover:bg-green-500 hover:text-white font-bold text-lg">Login</button></NavLink>
     <NavLink to={`/registration`}><button className="btn btn-outline btn-success border-green-600 border-2 w-28 hover:bg-green-500 hover:text-white font-bold text-lg">Registration</button></NavLink>
      </div></div>

      }
      {/*<div  className='gap-4 flex'>
        <NavLink to={`/login`}><button className="btn btn-outline btn-success border-green-600 border-2 w-28 hover:bg-green-500 hover:text-white font-bold text-lg">Login</button></NavLink>
     <NavLink to={`/registration`}><button className="btn btn-outline btn-success border-green-600 border-2 w-28 hover:bg-green-500 hover:text-white font-bold text-lg">Registration</button></NavLink>
      </div>*/}
    </div>
  </div>
</div>
       

    )
};

export default Navbar;