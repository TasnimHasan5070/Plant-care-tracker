import React from 'react';
import { NavLink, useLoaderData } from 'react-router';
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { parseISO } from "date-fns";
import { differenceInDays } from "date-fns";
import { SlCalender } from "react-icons/sl";
import { GiWaterDrop } from "react-icons/gi";
import { GiPlantWatering } from "react-icons/gi";
import Aos from 'aos';
import "aos/dist/aos.css"
const Details = () => {
    Aos.init({
     duration: 900
    });
    const  fetchdata=useLoaderData();
    const {plant,photo,description,frequency,["last date"]:lastdate,["new date"]:newdate,catagory,health}=fetchdata||{}
    console.log(fetchdata)
    const today=new Date();
const last_date=parseISO(lastdate)
const next_date=parseISO(newdate)
const lastdatefromtoday=differenceInDays(today,last_date)
const nextdatefromtoday=differenceInDays(next_date,today)
console.log(lastdatefromtoday,nextdatefromtoday)
    return (
        <div>
            <div>
                <h1 className='text-green-500 font-extrabold mt-10 text-5xl rancho-regular text-center'>Plant Details</h1>
                <div className='flex justify-center gap-64 mt-10'>
                    <NavLink to={`/`}><FaArrowAltCircleLeft color='green' size={50}/></NavLink>
                   <NavLink to={`/allplant`}><button className='bg-green-600 rancho-regular text-white px-5 rounded-2xl font-bold  py-1 text-2xl'>Show All Plants</button></NavLink>
                   <NavLink to={`/myplant`}><button className='bg-green-600 rancho-regular text-white px-5 rounded-2xl font-bold  py-1 text-2xl'>My Plants</button></NavLink>
                </div>
               <div className='ml-64 flex justify-center gap-12 bg-base-200 pl-20  pb-8 mt-10 rounded-3xl w-[900px]'>
                    <div data-aos='fade-right'>
 
               <div className="card w-96 bg-base-100 card-sm shadow-lg mt-20">
            <div className="card-body">
            <p className='text-3xl  text-yellow-700 cardo-regular flex items-center gap-1 font-extrabold'><span className='text-green-600'>{plant}</span> ({catagory})</p>
            <p className='text-2xl font-bold text-green-600 cardo-regular flex items-center gap-1'>It is easy to care for</p>
             <p className='text-2xl font-bold text-green-600 cardo-regular flex items-center gap-1'>The {plant} is in {health} health</p>
            </div>
              </div>

             <div className="card w-96 bg-base-100 card-sm shadow-lg mt-24">
            <div className="card-body">
            <p className='text-xl  text-yellow-600 cardo-regular flex items-center gap-1 font-bold'><SlCalender color='blue' size={24}/><span className='text-green-600'>Last Watering day:</span> {lastdatefromtoday} days before</p>
            <p className='text-xl font-bold text-yellow-600 cardo-regular flex items-center gap-1'><GiWaterDrop color='skyblue' size={24}/><span className='text-green-600'>New Watering day:</span> {nextdatefromtoday==0?`today`:`${nextdatefromtoday } days after`}</p>
             <p className='text-xl font-bold text-yellow-600 cardo-regular flex items-center gap-1'><GiPlantWatering color='green' size={24}/><span className='text-green-600'>Watering need</span> {frequency}</p>
            </div>
              </div>

                    </div>
                    <div>
                        <img src={photo} alt="loading" className='w-80 rounded-2xl mt-20'/>
                        <p className='text-2xl rancho-regular text-green-500 w-3/4 font-extrabold mt-5'>{description}</p>
                    </div>
                </div> 
            </div>
        </div>
    );
};

export default Details; 