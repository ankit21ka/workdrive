// import React from "react";
import React, { useEffect, useState } from 'react';
import { Link, useLocation} from "react-router-dom"
import "./Navbar.scss"

const Navbar = () => {


    // all helping to changing colour of navbar when we scroll
    const [active, setActive] = useState(false);
    const [open, setOpen] = React.useState(false);

    const {pathname} = useLocation();
    

    const isActive = () =>{
        window.scrollY > 0 ? setActive(true) : setActive(false);
    };

    useEffect(()=>{
        window.addEventListener("scroll", isActive);

        return ()=>{
            window.removeEventListener("scroll", isActive);
        };

    }, []);

    // ending all helping to changing colour of navbar


    // when user login then we get the current user

    const currentUser={
        id:1,
        username:"Ankit kumar",
        isSeller:true
    }

    // end of when user login then we get the current user


    



    return(

        <div className={active || pathname !=="/"? "navbar active" : "navbar"}>
            <div className="container">
                <div className="logo">

                    <Link to="/" className='link'> 
                    <span className="text">workdrive</span>
                    </Link>

                    <span className="dot">.</span>
                </div>

                <div className="links"> 
                    <span>workdrive bussiness</span>
                    <span>Explore</span>
                    <span>English</span>
                    <span>Sign in</span>
                    {!currentUser?.isSeller && <span>Become a Seller</span>}
                    {! currentUser && <button>Join</button>}
                    {currentUser && (
                        <div className="user" onClick={()=>setOpen(!open)}>
                            <img src="https://i.pinimg.com/1200x/54/72/d1/5472d1b09d3d724228109d381d617326.jpg" alt="" />
                            <span>{currentUser?.username}</span>
                            {open && <div className="option">
                                {
                                    currentUser?.isSeller && (
                                        <>
                                        <Link to="/mygigs">Gigs</Link>
                                        <Link to="/add">Add New Gig</Link>
                                        </>
                                    )}
                                    <Link to="/orders">Orders</Link>
                                    <Link to="/messages">Messages</Link>
                                    <Link to="/">Logout</Link>
                            </div>}
                        </div>
                    )}
                </div>

            </div>
            {(active || pathname !=="/") &&(
                <>

                    <hr />
                    <div className="menu">
                    <Link className='link menuLink' to="/">Graphics & Design</Link>
                    <Link className='link' to="/">Video & Animation</Link>
                    <Link className='link' to="/">Writing & Translation</Link>
                    <Link className='link' to="/">AI Services</Link>
                    <Link className='link' to="/">Digital Marketing</Link>
                    <Link className='link' to="/">Music & Audio</Link>
                    <Link className='link' to="/">Programming & Tech</Link>
                    <Link className='link' to="/">Business</Link>
                    <Link className='link' to="/">Lifestyle</Link>
                    <Link className='link' to="/">Sitemap</Link>
                    </div>
                </>
            )}

        </div>
    );
};

export default Navbar;