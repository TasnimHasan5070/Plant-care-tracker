import React from 'react';
import { NavLink } from 'react-router';

const Plantcard = ({Plant}) => {
    const {plant,catagory,photo,_id}=Plant||{}
   // console.log(plant,catagory,photo)
    return (
        <div>
            <div className="card bg-base-200 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={photo}
      alt="Shoes"
      className="rounded-xl " />
  </figure>
  <div className="card-body items-center text-center">
    <div className='flex justify-between gap-7'>
        <h2 className="card-title text-white bg-green-500 rounded-xl px-3 py-1 cardo-regular font-bold"><span className='text-bold rancho-regular'>Plant:</span>{plant}</h2>
        <h2 className="card-title text-white bg-green-500 rounded-xl px-3 py-1 cardo-regular font-bold"><span className='text-bold rancho-regular'>Catagory:</span>{catagory}</h2>
    </div>
    <div className="card-actions">
    <NavLink to={`/plants/${_id}`}><button className="btn btn-outline text-green-700 text-2xl border-green-600 w-full mt-4 px-10 hover:bg-green-500 hover:text-white font-bold rancho-regular">View Details</button></NavLink>
    </div>
  </div>
</div>
        </div>
    );
};

export default Plantcard;