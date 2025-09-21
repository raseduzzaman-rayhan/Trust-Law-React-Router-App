import React from 'react';
import { BsTwitterX } from 'react-icons/bs';
import { FaFacebook, FaGithubSquare, FaLinkedin } from 'react-icons/fa';
import logo from '../../assets/logo-footer.png';

const Footer = ({ links }) => {
    return (
        <footer className="bg-black text-white p-10">
            {/* Logo and Name */}
            <div className="flex items-center justify-center gap-2 mb-4">
                <img src={logo} className="w-8 h-8" alt="logo" />
                <h1 className="text-2xl font-bold plus-jakarta">Trust-Law</h1>
            </div>

            {/* Navigation Links */}
            <nav className="flex justify-center gap-6 mb-6">
                {links}
            </nav>

            {/* Divider - Full Width */}
            <div className="border-t-[1.5px] border-dashed border-gray-400 w-full my-6"></div>

            {/* Social Icons */}
            <div className="flex justify-center gap-8">
                <FaFacebook className="text-blue-600 hover:scale-125 duration-500 cursor-pointer" size={30} />
                <BsTwitterX className="text-white hover:scale-125 duration-500 cursor-pointer" size={30} />
                <FaLinkedin className="text-blue-500 hover:scale-125 duration-500 cursor-pointer" size={30} />
                <FaGithubSquare className="text-white hover:scale-125 duration-500 cursor-pointer" size={30} />
            </div>
        </footer>
    );
};

export default Footer;
