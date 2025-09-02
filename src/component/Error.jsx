import React from 'react';
import { NavLink } from 'react-router';
const Error = () => {
    return (
        <div>
            <div>
                <h1 className='text-center cardo-regular text-green-700 text-5xl mt-10'>Page Not Found</h1>
                <div className='flex justify-center mt-5'><div className='bg-green-600 rancho-regular text-white px-5 rounded-2xl font-bold  py-1 text-2xl'>404</div></div>
                <div className='flex justify-center'><img src="https://i.postimg.cc/g27NRBrX/error.png" alt="loading" /></div>
               <NavLink to={`/`}><div className='mt-4 flex justify-center'><button className='btn-outline btn border-green-600 font-bold border-1 text-green-600 hover:bg-green-700 hover:text-white'>Back to Home</button></div></NavLink>
            </div>
        </div>
    );
};

export default Error;