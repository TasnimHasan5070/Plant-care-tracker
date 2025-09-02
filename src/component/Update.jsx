import React, { useState } from 'react';
import { NavLink, useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
const Update = () => {
  const navigat=useNavigate()
  const handleupdateplant=(e)=>{
    e.preventDefault()
    const form=e.target
     const formdata=Object.fromEntries(new FormData(form).entries())
     fetch(`https://plant-care-tracker-server-brown.vercel.app/update/${_id}`,{
      method:'PATCH',
      headers:{"content-type":"application/json"},
      body:JSON.stringify(formdata)
     })
     .then(res=>res.json())
     .then(data=>{
      console.log(data)
      if(data.modifiedCount==1){
        Swal.fire({
                       title: "Update Successfully!",
                       icon: "success",
                       draggable: true
                       });
      }
       navigat('/allplant')
    })
}
const [inputvalue,setinputvalue]=useState('')
const [inputcare,setinputcare]=useState('')
  const handlevalue=(value)=>{
        setinputvalue(value);
  }
  const handlecare=(value)=>{
    setinputcare(value);
  }

  const {plant,catagory,name,email,description,frequency,photo,_id,["last date"]:lastdate,["new date"]:newdate,health,care}=useLoaderData();
    return (
        <div>
            <div className='mt-10'>
           <NavLink to={`/`}><button className='border-yellow-500 text-yellow-600 btn-outline font-bold text-lg btn font-bold hover:text-white hover:bg-green-500 rancho-regular'>Back to Home</button></NavLink>
        <div className='border-2 border-[#d2fa09]  max-w-[1000px] ml-40'>
            <div>
                <div className='flex items-center justify-center'>
                <h1 className='text-5xl font-bold text-green-600 mt-10 cardo-regular'>Update Plant</h1>
            </div>
            <form  onSubmit={handleupdateplant}>
        <div  className='grid grid-cols-2 gap-7 pl-20 pb-10 pr-20 mt-12'>
     <fieldset className="fieldset bg-green-100 border rounded-box w-full  p-4 border-[#d2fa09]">
     <input type="email" defaultValue={email} className="input w-full border-0 hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="your email" name='email' required/>
     </fieldset>
     <fieldset className="fieldset bg-green-100  rounded-box w-full border border-[#d2fa09] p-4">
  <input type="text" defaultValue={name} className="input w-full border-0 hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Username" name='name' required/>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <input type="text" defaultValue={plant} className="input w-full  border-0 hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Plant Name" name='plant' required/>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <input type="text" defaultValue={description} className="input w-full border-0 hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Description" name='description' required/>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <input type="text" defaultValue={frequency} className="input  w-full border-0 hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Watering frequency" name='frequency' required/>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4" >
  <input  type="date" defaultValue={lastdate} className="input border-0 w-full hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Last water date" name='last date' required/>
  <label htmlFor="late watering date" className=' text-gray-600'>Last watering date</label>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <input type="date" defaultValue={newdate} className="input border-0 w-full hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Next water date" name='new date' required/>
  <label htmlFor="late watering date" className=' text-gray-600'>Next watering date</label>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <div className="dropdown dropdown-hover">
    <div tabIndex={0} role="input" >
  <input type="text" value={inputvalue} defaultValue={catagory} readOnly className="input border-0 w-full hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" name='catagory' placeholder="Catagory" required/>
   </div>
   <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><div onClick={()=>handlevalue('Succulent')}><button type='button'>Succulent</button></div></li>
    <li><div onClick={()=>handlevalue('Fern')}><button type='button'>Fern</button></div></li>
    <li><div onClick={()=>handlevalue('Flowring')}><button type='button'>Flowring</button></div></li>
  </ul>
   </div>
  </fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <input type="text" defaultValue={health} className="input border-0 w-full hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Health Status" name='health' required/>
</fieldset>
<fieldset className="fieldset bg-green-100 rounded-box w-full border border-[#d2fa09] p-4">
  <div className="dropdown dropdown-hover">
    <div tabIndex={0} role="input" >
  <input type="text" value={inputcare} defaultValue={care} readOnly className="input border-0 w-full hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Care Level" name='care' required/>
</div>
<ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><div onClick={()=>handlecare('Hard')}><button type='button'>Hard</button></div></li>
    <li><div onClick={()=>handlecare('Medium')}><button type='button'>Medium</button></div></li>
    <li><div onClick={()=>handlecare('Easy')}><button type='button'>Easy</button></div></li>
  </ul>
</div>
</fieldset>
      </div>
      <div className='w-full px-20 -mt-5 pb-2'>
  <fieldset className="fieldset bg-green-100 rounded-box  border border-[#d2fa09] p-4 ">
  <input type="text" defaultValue={photo} className="input border-0 w-full hover:outline-green-300 focus:outline-green-300 hover:bg-green-50 hover:text-black" placeholder="Photo Url" name='photo' required/>
</fieldset>
</div>
<div className=' flex justify-center mt-5 px-20 pb-8'>
  <button className='text-green-700 w-full  bg-green-200 border-1 font-bold rounded-xl py-2 hover:text-white hover:bg-green-400 border-[#d2fa09]' type='submit'>SUBMIT</button>
</div>
     </form>
            </div>
            
        </div>
        </div>
        </div>
    );
};

export default Update;