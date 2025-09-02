import React from 'react';
import { createBrowserRouter } from 'react-router';
import Layout from './Layout';
import Home from './Home'
import Addplant from './Addplant'
import Myplant from './Myplant'
import Allplant from './Allplant';
import Details from './Details';
import Login from './Login';
import Register from './Register';
import Update from './Update';
import Privateroute from './Privateroute';
import Error from './Error';
    const route=createBrowserRouter([
        {
            path:'/',
            element:<Layout></Layout>,
            children:[
                {
                    index:true,
                    element:<Home></Home>
                },
                {
                     path:'allplant',
                     element:<Allplant></Allplant>,
                     loader:()=>fetch('https://plant-care-tracker-server-brown.vercel.app/plants')
                },
                {
                    path:'addplant',
                    element:<Privateroute><Addplant></Addplant></Privateroute>,
                },
                {
                    path:'myplant',
                    element:<Privateroute><Myplant></Myplant></Privateroute>,
                    loader:()=>fetch('https://plant-care-tracker-server-brown.vercel.app/plants')
                },
                {
                    path:'/plants/:id',
                    element:<Privateroute><Details></Details></Privateroute>,
                    loader:({params})=>fetch(`https://plant-care-tracker-server-brown.vercel.app/plants/${params.id}`)
                },
               {
                path:'/login',
                element:<Login></Login>
               },
               {
                path:'/registration',
                element:<Register></Register>
               },
               {
                path:'/update/:id',
                 element:<Update></Update>,
                 loader:({params})=>fetch(`https://plant-care-tracker-server-brown.vercel.app/plants/${params.id}`)
               }
            ]
        },
        {
            path:'*',
            element:<Error></Error>
        }
    ])


export default route;