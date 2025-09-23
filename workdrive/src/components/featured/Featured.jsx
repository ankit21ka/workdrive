import React from "react";
import "./Featured.scss"

const Featured = () => {
    return (
        <div className="feactured">
            <div className="container">
                <div className="left">
                    <h1>Find the perfect freelance services for your business</h1>
                    <div className="search">
                        <div className="searchInput">
                            <img src="" alt="" />
                            <input type="text" placeholder='Try "building mobile application" '/>
                        </div>
                        <button>Search</button>
                    </div>
                    <div className="popular">
                        <span>Popular:</span>
                        <button>Web Design</button>
                        <button>WordPress</button>
                        <button>Logo Design</button>
                        <button>AI Services</button>
                        {/* <button>Video Explainer</button> */}
                    </div>
                </div>


                <div className="right">
                    <img src="" alt="" />
                </div>

            </div>
        </div>
    )
}

export default Featured;