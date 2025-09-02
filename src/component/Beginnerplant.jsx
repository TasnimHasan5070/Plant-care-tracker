import React, { useEffect, useState } from 'react';
import Aos from 'aos';
import "aos/dist/aos.css"
const Beginnerplant = () => {
    Aos.init({
     duration:2000
    });
    const [plants,setplants]=useState([])
         useEffect(()=>{
            fetch('https://plant-care-tracker-server-brown.vercel.app/plants')
            .then(res=>res.json())
            .then(data=>{
                setplants(data)
               // console.log(data)
            })
           // console.log(newplant)
         },[plants])
         const filtereasy=plants.filter((plant)=>plant.care=='Easy')
        // console.log(filtereasy)
    return (
        <div>
            <div className='flex justify-between items-center'>
            <div className='grid grid-cols-3 w-[550px] gap-8 border-1 border-green-600 mt-24 px-2 pt-2 pb-2 rounded-2xl' data-aos='fade-up'>
                {
                    filtereasy.map((plant)=><img key={plant._id} src={plant.photo} className='w-40 rounded-2xl'></img>)
                }
            </div>
            <div className='fade-right'>
                <h1 className='text-5xl text-green-700 cardo-regular'>Green made easy!</h1>
                <p className='text-3xl mt-8 text-yellow-600 cardo-regular font-semibold'>Discover <span className='font-bold'>beginner-friendly plants</span>, track your <span className='font-bold'>growth</span>,<br></br> and make every leaf count for a <span className='font-bold'>greener</span> planet.</p>
            </div>
            </div>
        </div>
    );
};

export default Beginnerplant;