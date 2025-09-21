import React from 'react';
import logo from '../../assets/logo.png'
import { Link, NavLink } from 'react-router';

const NavBar = ({ links }) => {

    return (
        <div className="navbar bg-gray-50">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <nav className="flex justify-center gap-6 mb-6">
                            {links}
                        </nav>
                    </ul>
                </div>
                <div className="">
                    <Link to="/">
                        <div className="md:flex lg:flex items-center gap-1 p-1 rounded-md hover:bg-white hover:shadow-2xs cursor-pointer hidden">
                            <img src={logo} className="w-6 h-6 mt-1" />
                            <h1 className='text-2xl font-bold plus-jakarta'>Trust-Law</h1>
                        </div>
                    </Link>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <nav className="flex justify-center gap-6 mb-6">
                        {links}
                    </nav>
                </ul>
            </div>
            <div className="navbar-end">
                <button className="hidden md:block btn btn-outline hover:bg-green-600 text-green-600 text-md px-8 py-2 border border-green-600 rounded-full font-medium hover:text-white transform transition duration-300 hover:scale-105">
                    Log in
                </button>
                <div className="block md:hidden rounded-md mr-2 cursor-pointer">
                    <img src={logo} className="w-6 h-6" />
                </div>
            </div>


        </div>
    );
};

export default NavBar;