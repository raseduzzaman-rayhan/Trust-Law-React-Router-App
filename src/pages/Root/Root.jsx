import React from 'react';
import NavBar from '../../components/NavBar/NavBar';
import { NavLink, Outlet } from 'react-router';
import Footer from '../../components/Footer/Footer';

const Root = () => {
    const links = <>
        <NavLink to="/" className="mr-1">Home</NavLink>
        <NavLink to="/mybookings" className="mr-1">My-Bookings</NavLink>
        <NavLink to="/blogs" className="mr-1">Blogs</NavLink>
        <NavLink to="/*" className="mr-1">Contact Us</NavLink>
    </>
    return (
        <div>
            <NavBar links={links}></NavBar> 
            <Outlet></Outlet>
            <Footer links={links}></Footer>
        </div>
    );
};

export default Root;