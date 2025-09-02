import React, { useEffect, useState } from 'react';
import Plantcard from './Plantcard';
import Aos from 'aos';
import "aos/dist/aos.css"
const Newplant = () => {
    Aos.init({
 duration: 900
});
    const [newplant,setnewplant]=useState([])
     useEffect(()=>{
        fetch('https://plant-care-tracker-server-brown.vercel.app/plants')
        .then(res=>res.json())
        .then(data=>{
            setnewplant(data)
           // console.log(data)
        })
       // console.log(newplant)
     },[newplant])
    return (
        <div>
            <h1 className='text-green-600 text-4xl cardo-regular mt-10 text-center'>New<span className='text-green-600 text-4xl cardo-regular font-bold'>Plants</span></h1>
           <div className='grid grid-cols-3 gap-8 mt-16 '>
            {
                newplant.slice(0,6).map((Plant,index)=><div data-aos={index<3?'fade-left':'fade-right'} key={Plant._id}><Plantcard key={Plant._id} Plant={Plant} ></Plantcard></div>)
            }
            </div> 
            
        </div>
    );
};

export default Newplant;