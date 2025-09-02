import React, { useContext, useEffect, useState } from 'react';
import { Authcontext } from './Authcontext';
import { NavLink, useLoaderData } from 'react-router';
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { GiVineFlower } from "react-icons/gi";
import { FaCirclePlus } from "react-icons/fa6";
import Aos from 'aos';
import "aos/dist/aos.css"
import userpic from '../assets/userpic.png'
import Plantcard from './Plantcard';
import Swal from 'sweetalert2';
import Loader from './Loader';
const Myplant = () => {
    Aos.init({
     duration: 900
    });
    const {user,loader,setloader}=useContext(Authcontext)
    const myplant=useLoaderData();
    const [myplants,setmyplants]=useState([]);
    useEffect(()=>{
        const filterdata=myplant.filter((plant)=>plant.email==user?.email)
        setmyplants(filterdata)
   // console.log(filterdata)
    },[])

    const handledelete=(id)=>{
      Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if(result.isConfirmed){
  const remainingplant=myplants.filter(plant=>plant?._id!==id)
  setmyplants(remainingplant);
  fetch(`https://plant-care-tracker-server-brown.vercel.app/plants/${id}`,{
        method:'DELETE',
        headers:{"content-type":"application/json"},
      }
    )
    .then(res=>res.json())
    .then(data=>{
      console.log(data)
      if(data.deletedCount==1){
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
     });
     }  
    })  
    }
   });
    }
    
if(user){
  setloader(false)
}

    return (
        <div>
            <div>
              <div className='mt-14 flex justify-between'>
            <NavLink to={`/`}><FaArrowAltCircleLeft color='green' size={40} className='ml-36'/></NavLink>
            <h1 className='text-white bg-green-500 font-extrabold rounded-2xl px-3 py-1 text-5xl rancho-regular text-center ml-10'>My Plants</h1>
            <div className='flex gap-5'>
            <div className="lg:tooltip" data-tip={user&&user.displayName}>
                  <div   className="btn btn-ghost btn-circle avatar">
                    <div className="w-32 rounded-full">
                      <img
                        alt="Tailwind CSS Navbar component"
                        src={user?user.photoURL:userpic} />
                    </div>
                  </div>
                  </div>
                  <p className='text-green-600 font-bold text-3xl cardo-regular bg-base-300 px-2 py-1 rounded-2xl'>Hi! <span className='text-yellow-600 cardo-regular'>{user&&user.displayName}</span></p>
          </div>
          </div>

           <h1 className='font-bold text-5xl text-yellow-700 cardo-regular mt-20 flex justify-center ml-5'>WELCOME BACK!</h1>
           <div className='flex justify-between mt-10'>
            <h1 className='text-green-600 text-4xl mt-8 flex gap-5 cardo-regular' data-aos="fade-right">Your Blooming Collections <GiVineFlower color='brown'/></h1>
             
             <div className="card w-56 bg-base-100 card-sm shadow-lg" data-aos="zoom-in-up">
           <div className="card-body">
           <h2 className="text-center text-2xl font-bold text-red-600">{myplants.length}</h2>
           <p className='font-bold text-2xl text-green-700'>your total plants</p>
           </div>
           </div>

           <div className="card w-72 bg-base-100 card-sm shadow-lg" data-aos="zoom-in-up">
           <div className="card-body">
           <NavLink to={`/addplant`}><FaCirclePlus  className='ml-28' color='green' size={30}/></NavLink>
           <p className='font-bold text-2xl text-green-700 text-center'>Add more plants</p>
           </div>
           </div>
             </div>
             {
              (loader&&<Loader></Loader>)
             }
             <div className='grid grid-cols-3 mt-10  ml-16'>
              {
               myplants.map((plant)=><Plantcard Plant={plant} key={plant._id}></Plantcard>)
              }
             </div>
             
              {
              myplants.length==0&& 
              <div>
             <h1 className='font-bold text-5xl text-yellow-700 cardo-regular  flex justify-center ml-5 mt-7'>Ready to grow something beautiful?</h1>
              <p className='font-bold text-2xl text-green-700 cardo-regular  flex justify-center ml-5 mt-3' data-aos='fade-up'>Pick a plant to start tracking and we'll remind you when it needs love.</p>
              </div>
              }

             {myplants.length>0 && <div>
             <h1 className='font-bold text-5xl text-yellow-700 cardo-regular  flex justify-center ml-5 mt-10' data-aos='fade-up'>You can Update or Delete any of your plants</h1>
             <div className='flex justify-center mb-32'>
              <div className="dropdown ">
            <h1  tabIndex={0} role="button" className='text-white bg-green-500 font-extrabold rounded-2xl px-3 py-1 text-4xl w-52 cardo-regular text-center ml-10 mt-20'>Update</h1>
           <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm mb-32">
           {
            myplants.map((Plant)=><NavLink to={`/update/${Plant._id}`} key={Plant._id}><button key={Plant._id} className='hover:bg-green-100'><li className='font-bold text-lg text-green-700 '>{Plant.plant}</li></button></NavLink>)
           }
          </ul>
          </div>
          <div className="dropdown">
            <h1  tabIndex={0} role="button" className='text-white bg-green-500 font-extrabold rounded-2xl px-3 py-1 text-4xl w-52 cardo-regular text-center ml-10 mt-20'>Delete</h1>
           <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm mb-32">
           {
            myplants.map((Plant)=><button onClick={()=>handledelete(Plant._id)} className='hover:bg-green-100'><li key={Plant._id} className='font-bold text-lg text-green-700 '>{Plant.plant}</li></button>)
           }
          </ul>
          </div>
          </div>
             </div>
                }
            </div>
        </div>
    );
};

export default Myplant;