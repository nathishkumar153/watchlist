import React from 'react'
import logo from "./Movielogo.png"; 
import {Link} from "react-router-dom"

function Navbar() {
    return (
        <div className='flex items-center space-x-20 border-b border-gray-300 pl-4 py-4 bg-white shadow-sm'>
            <img src={logo} alt="Logo" className='w-[50px] h-auto' />

            <Link to="/" className='text-gray-800 font-medium hover:text-blue-600 transition duration-200'>
                Movie
            </Link>

            <Link to="/watchlist" className='text-gray-800 font-medium hover:text-blue-600 transition duration-200'>
                Watchlist
            </Link>
        </div>

    );
}

export default Navbar