import React from "react";
import Home from '../pages/Home/Home'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="py-2 px-4 bg-red-500 shadow-md">
            <div className="flex items-center justify-center space-x-8">
                <Link to="/" 
                        className="text-white px-4 py-2 rounded-md hover:bg-white hover:text-red-600 transition-colors duration-200 font-semibold text-lg tracking-wide"
                        >Home</Link>
                <Link to="/search" 
                        className="text-white px-4 py-2 rounded-md hover:bg-white hover:text-red-600 transition-colors duration-200 font-semibold text-lg tracking-wide"
                        >Search Pokemon</Link>
                <Link to="/favPokemon" 
                        className="text-white px-4 py-2 rounded-md hover:bg-white hover:text-red-600 transition-colors duration-200 font-semibold text-lg tracking-wide"
                        >Super Six</Link>
            </div>
        </nav>
    )
};

export default Navbar