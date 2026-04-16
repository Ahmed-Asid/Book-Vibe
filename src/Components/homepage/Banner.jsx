import React from 'react';
import Hero from '../../assets/hero_img.jpg'

const Banner = () => {
    return (
        <div className="hero bg-base-200 lg:min-h-[70vh] my-5 rounded-3xl text-center lg:text-left container px-10">
            <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
                <img
                    src={Hero} className='rounded-lg shadow-2xl max-w-xs sm:max-w-md'
                />
                <div>
                    <h1 className="text-3xl sm:text-5xl font-bold mb-10">Books to freshen up <br /> your bookshelf.</h1>
                    <button className="btn btn-success text-white">View The List</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;