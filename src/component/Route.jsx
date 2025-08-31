import React from 'react';
import { createBrowserRouter } from 'react-router';
import Layout from './Layout';
import Home from './Home'
import Addplant from './Addplant'
import Myplant from './Myplant'
import Allplant from './Allplant';
import Details from './Details';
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
                     element:<Allplant></Allplant>
                },
                {
                    path:'addplant',
                    element:<Addplant></Addplant>
                },
                {
                    path:'myplant',
                    element:<Myplant></Myplant>
                },
                {
                    path:'/plants/:id',
                    element:<Details></Details>,
                    loader:({params})=>fetch(`http://localhost:3000/plants/${params.id}`)
                }
            ]
        }
    ])


export default route;