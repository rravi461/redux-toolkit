import React from "react";

const Navbar = () => {
    return (
        <>
            <div className="mini__project-title">Welcome to Mini Project of Redux Toolkit</div>
            <h1 className="page-title">Admin Table</h1>
            <nav className="navbar">
                <ul className="nav-menu">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Portfolio</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
        </>
        
        
    )
};

export default Navbar;