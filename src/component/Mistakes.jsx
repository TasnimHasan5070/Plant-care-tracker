import React from 'react';
import { MdDangerous } from "react-icons/md";
import { MdWaterDrop } from "react-icons/md";
import { PiCactusFill } from "react-icons/pi";
import { MdSunny } from "react-icons/md";
import { IoBugSharp } from "react-icons/io5";
const Mistakes = () => {
    return (
        <div>
            <div className='border-2 border-red-400 rounded-2xl mt-48 pb-5 w-[1000px] ml-40'>
            <h1 className='flex justify-center mt-10 text-4xl items-center text-red-700 '>
                <MdDangerous size={30} color='red'/>Top Plant Care Mistakes Beginners Make
            </h1>
            <div>
                <h1 className='flex justify-center items-center text-2xl mt-5 text-blue-500'><MdWaterDrop color='skyblue'/>Roots can rot if you water too often;</h1>
                <h1 className='flex justify-center items-center text-2xl mt-5 text-green-600'><PiCactusFill color='green'/>Plants wilt and stop growing if they don't get enough water.</h1>
                <h1 className='flex justify-center items-center text-2xl mt-5 text-yellow-500'><MdSunny color='yellow'/>Too much or too little light can stunt growth or burn leaves.</h1>
                <h1 className='flex justify-center items-center text-2xl mt-5 text-red-400'><IoBugSharp color='brown'/>Bugs can quickly damage plants if not spotted early</h1>
            </div>
            </div>
        </div>
    );
};

export default Mistakes;