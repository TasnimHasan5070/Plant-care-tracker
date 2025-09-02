import React from 'react';
import planting from '../assets/planting.png'
import { Navigate, NavLink, useLocation, useNavigate} from 'react-router';
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { useContext } from 'react';
import { Authcontext } from './Authcontext';
import Swal from 'sweetalert2';
import swal from 'sweetalert';
const Login = () => {
      const {signin,signingoogle}=useContext(Authcontext)
      const location=useLocation()
      console.log(location);
      const navigate=useNavigate()
      const handlelogin=(e)=>{
          e.preventDefault()
         const email=e.target.email.value
         const pass=e.target.password.value 
        // console.log(email,pass)
         e.target.reset()
         signin(email,pass)
         .then(res=>{
         //navigate(`${location?.state?.from?.pathname}`||`/`)
         navigate(`${location.state?location.state?.from?.pathname:'/'}`)
          console.log(res.user)
        })
        .catch((error)=>{
         swal(`${error.message}`, "you have to provide correct info!", "error");   
       });
       
      }

     const handlegooglelogin=()=>{
        signingoogle()
        .then(res=>console.log(res.currentuser))
      }
    return (
        <div>
             <div className='mt-20 ml-20'>
            <NavLink to={`/`}><FaArrowAltCircleLeft color='green' size={50}/></NavLink>
          </div>
            <div className='flex justify-center -mt-28'><img src={planting}></img></div>
            <h1 className='font-bold justify-center flex rancho-regular text-5xl text-green-600'>Welcome Back</h1>
        <div className='flex justify-center'>
            <form onSubmit={handlelogin}>
            <fieldset className="fieldset  border-0 rounded-box w-lg h-lg  p-4">
  
  <label className="label text-xl text-green-700 rancho-regular">Email</label>
  <input type="email" className="input w-3xl h-16 rounded-2xl border border-green-400 placeholder:text-lg hover:bg-green-200 focus:border-green-400 focus:outline-0" placeholder="Email" name='email' required/>

  <label className="label text-xl text-green-700 rancho-regular">Password</label>
  <input type="password" className="input w-3xl h-16 rounded-2xl border border-green-400 placeholder:text-lg hover:bg-green-200 focus:border-green-400 focus:outline-0" placeholder="Password" name='password' required/>

  <div className='mt-10'><button type='submit' className="btn bg-green-400 text-xl font-extrabold rancho-regular text-white w-full mt-4 rounded-2xl hover:bg-green-600">Login</button></div>
</fieldset>
</form>
    </div>
    <div className='text-center' onClick={handlegooglelogin}>
      <button className="btn bg-white text-black border-[#e5e5e5] text-lg w-3xl rounded-2xl">
  <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
  Login with Google
</button>
    </div>
        <h1 className='font-bold text-center'>Don't have any account?<NavLink to={`/registration`}><span className='font-bold text-green-700'>Registration</span></NavLink></h1>
        </div>
    );
};

export default Login;