import React from 'react';
import { NavLink, useLoaderData } from 'react-router';
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { IoIosFlower } from "react-icons/io";
const Allplant = () => {
    const fetchdata=useLoaderData();
    //const {plant,photo,description,frequency,["last date"]:lastdate,["new date"]:newdate,catagory,health}=fetchdata||{}
    return (
        <div>
          <div className='mt-5'>
            <NavLink to={`/`}><FaArrowAltCircleLeft color='green' size={50}/></NavLink>
          </div>
          <div className='flex justify-center'><div className='bg-green-600 rancho-regular text-white px-5 rounded-2xl font-bold  py-1 text-2xl  w-32 -mt-10'>All Plants</div></div>
          <div className='flex justify-center items-center gap-3'>
            <IoIosFlower size={30} color='red'/>
            <p className='text-[#f14962] font-bold rancho-regular text-center text-4xl mt-2'> The Garden At a Glance</p>
            <IoIosFlower size={30} color='red'/>
          </div>
         <div className="overflow-x-auto h-[700px] mt-8">
  <table className="table table-pin-rows bg-base-200">
    {/* head */}
    <thead>
      <tr className='font-bold text-2xl rancho-regular text-green-700 mt-5 bg-green-100'>
       {/* <th>
          <label>
            <input type="checkbox" className="checkbox" />
          </label>
        </th>*/}
        <th>Name</th>
        <th>Plants</th>
        <th>Catagory</th>
        <th>Watering Frequency</th>
        <th>Next Watering Date</th>
        <th>Details</th>
      </tr>
    </thead>
    
    {
      fetchdata.map(eachplant=>
      <tbody className='cardo-regular text-xl'>
      {/* row 1 */}
      <tr className='text-[16px] font-semibold hover:bg-green-100'>
        <th>
         <td className='text-yellow-700 text-[20px]'>{eachplant.plant}</td>
        </th>
        <td>
          
            <div className="avatar">
              <div className="mask mask-squircle h-20 w-20">
                <img
                  src={eachplant.photo}
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
        
        </td>
        <td className='text-green-600'>
         {eachplant.catagory}
        </td>
        <td className='text-yellow-700'>{eachplant.frequency}</td>
        <td className='text-green-600'>{eachplant["new date"]}</td>
        <th>
         <NavLink to={`/plants/${eachplant._id}`}><button className="btn btn-outline border-green-700 border-1 text-green-700 font-bold btn-sm hover:text-white hover:bg-green-600">View Details</button></NavLink>
        </th>
      </tr>
    </tbody>)
    }

    {/* foot */}
    <tfoot>
      
    </tfoot>
  </table>
</div>   
        </div>
    );
};

export default Allplant;