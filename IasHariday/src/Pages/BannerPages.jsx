import React from 'react'
import banner from '../assets/Images/Ias5.png'

const BannerPages = () => {
    return (
        <>
            <div className=''>
                <div className="w-full h-[400px] md:h-[850px] bg-[#f5f5f5] flex items-center justify-center overflow-hidden">
                    <img
                        src={banner}
                        alt="Banner"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </>
    )
}

export default BannerPages
