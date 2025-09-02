import React, { useContext } from 'react';
import planting from '../assets/planting.png'
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router';
import { Authcontext } from './Authcontext';
import Swal from 'sweetalert2';
import swal from 'sweetalert';
const Register = () => {
    const navigate=useNavigate()
    const {signup,updateprofile}=useContext(Authcontext)
    const handleregister=(e)=>{
                e.preventDefault();
                const name=e.target.name.value 
                const photo=e.target.photo.value 
                 const email=e.target.email.value 
                 const pass=e.target.pass.value 
                // console.log(name,email,pass,photo)
                 e.target.reset()
                 signup(email,pass)
                 .then((res)=>{
                    //console.log(res.user)
                    //const userinfo=res.user
                    updateprofile({   
                        displayName:name,photoURL:photo
                    })
                    console.log(res.user)
                    Swal.fire({
                      title: "Successfully Created Your Account",
                      icon: "success",
                      draggable: true
                       });
                      navigate('/')
                 })
                 .catch((error)=>{
                  swal(`${error.message}`,"Already you have an account,please LogIn", "error");
                 })
                 
               }
    return (
        <div>
            <div>
             <div className='mt-20 ml-20'>
            <NavLink to={`/`}><FaArrowAltCircleLeft color='green' size={50}/></NavLink>
          </div>
            <div className='flex justify-center -mt-32'><img src={planting}></img></div>
            <h1 className='font-bold justify-center flex rancho-regular text-5xl text-green-600'>Create Account</h1>
        <div className='flex justify-center'>
            <form onSubmit={handleregister}>
            <fieldset className="fieldset  border-0 rounded-box w-lg h-lg  p-4">
  
  <label className="label text-xl text-green-700 rancho-regular">UserName</label>
  <input type="text" className="input w-3xl h-16 rounded-2xl border border-green-400 placeholder:text-lg hover:bg-green-200 focus:border-green-400 focus:outline-0" placeholder="Name" name='name' required/>

  <label className="label text-xl text-green-700 rancho-regular">PhotoUrl</label>
  <input type="text" className="input w-3xl h-16 rounded-2xl border border-green-400 placeholder:text-lg hover:bg-green-200 focus:border-green-400 focus:outline-0" placeholder="Photo" name='photo' required/>

  <label className="label text-xl text-green-700 rancho-regular">Email</label>
  <input type="email" className="input w-3xl h-16 rounded-2xl border border-green-400 placeholder:text-lg hover:bg-green-200 focus:border-green-400 focus:outline-0" placeholder="Email" name='email' required/>

  <label className="label text-xl text-green-700 rancho-regular">Password</label>
  <input type="password" className="input w-3xl h-16 rounded-2xl border border-green-400 placeholder:text-lg hover:bg-green-200 focus:border-green-400 focus:outline-0" placeholder="Password" name='pass' required minlength="6"
    pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
    title="Must be more than 6 characters,lowercase letter, uppercase letter"/>

  <div className='mt-6'><button type='submit' className="btn bg-green-400 text-xl font-extrabold rancho-regular text-white w-full mt-4 rounded-2xl hover:bg-green-600">Registration</button></div>
</fieldset>
</form>
        </div>
        <h1 className='font-bold text-center'>Already have an account?<NavLink to={`/login`}><span className='font-bold text-green-700'>LogIn</span></NavLink></h1>
        </div>
        </div>
    );
};

export default Register;