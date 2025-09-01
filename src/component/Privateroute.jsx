import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Authcontext } from './Authcontext';
const Privateroute = () => {
     const {user}=useContext(Authcontext)
    const location=useLocation()
    console.log(location)
    if(!user){
        <Navigate to={`/login`} ></Navigate>
    }
    return (
        <div>
            
        </div>
    );
};

export default Privateroute;