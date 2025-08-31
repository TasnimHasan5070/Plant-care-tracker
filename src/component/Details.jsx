import React from 'react';
import { NavLink, useLoaderData } from 'react-router';
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { parseISO } from "date-fns";
import { differenceInDays } from "date-fns";
import { SlCalender } from "react-icons/sl";
import { GiWaterDrop } from "react-icons/gi";
import { GiPlantWatering } from "react-icons/gi";
const Details = () => {
    const  fetchdata=useLoaderData();
    const {plant,photo,description,frequency,["last date"]:lastdate,["new date"]:newdate,catagory}=fetchdata||{}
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
                <h1 className='text-green-500 font-bold mt-10 text-3xl cardo-regular text-center'>Plant Details</h1>
                <div className='flex justify-center gap-60 mt-10'>
                    <NavLink to={`/`}><FaArrowAltCircleLeft color='green' size={30}/></NavLink>
                    <button className='bg-green-600 rancho-regular text-white px-3 rounded-2xl font-bold  py-1 text-2xl'>My Plants</button>
                </div>
               <div className='ml-80 flex justify-center gap-12'>
                    <div>
             <div className="card w-96 bg-base-100 card-sm shadow-lg mt-20">
            <div className="card-body">
            <p className='text-xl font-semibold text-green-600 cardo-regular flex items-center gap-1'><SlCalender color='blue' size={24}/>Last Watering day:{lastdatefromtoday} days before</p>
            <p className='text-xl font-semibold text-green-600 cardo-regular flex items-center gap-1'><GiWaterDrop color='skyblue' size={24}/>New Watering day:{nextdatefromtoday==0?`today`:`${nextdatefromtoday } days after`}</p>
             <p className='text-xl font-semibold text-green-600 cardo-regular flex items-center gap-1'><GiPlantWatering color='green' size={24}/>Watering need {frequency}</p>
            </div>
              </div>
                    </div>
                    <div>
                        <img src={photo} alt="loading" className='w-72 rounded-2xl mt-20'/>
                        <p className='text-2xl rancho-regular text-green-500 w-2/3 font-bold'>{description}</p>
                    </div>
                </div> 
            </div>
        </div>
    );
};

export default Details;