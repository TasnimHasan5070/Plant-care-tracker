import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
    return (
        <div className='min-h-screen'>
            <div className='max-w-[1320px] mx-auto flex-grow'>
                 <Outlet></Outlet> 
                </div> 
        </div>
    );
};

export default Layout;