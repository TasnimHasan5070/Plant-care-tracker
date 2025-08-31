import React from 'react';

const Theme = () => {
    const toggleTheme = (event) => {
        // Check if the checkbox is checked
        if (event.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    };
    return (
        <div>
            <div className='mt-5'>
            <p className='text-4xl cardo-regular'>PROPER CARE<br /><span className='font-bold'>OF PLANTS</span></p>
            <label className="swap swap-rotate">
                <input type="checkbox" className="theme-controller" onChange={toggleTheme} />

                <div className="swap-on">🌙</div>
                <div className="swap-off">☀️</div>
            </label>
        </div>
        </div>
    );
};

export default Theme;