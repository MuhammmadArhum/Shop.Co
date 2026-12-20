import React from 'react'
import "./project.css"
import versace from "../assets/Versace.svg"
import zara from "../assets/zara-logo-1.svg"
import gucci from "../assets/gucci-logo-1.svg"
import prada from "../assets/prada-logo-1.svg"
import calvin from "../assets/calvin.svg"

const LOGOS = [versace, zara, gucci, prada, calvin]

export default function Brands(){
    return(
        <div className='bg-black w-full py-6 lg:h-[122px] flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-5 px-4 sm:px-8 lg:px-[5%]'>
            {LOGOS.map((src, i) => (
                <img key={i} src={src} alt="" className="h-5 sm:h-7 lg:h-auto w-auto max-w-[110px] sm:max-w-none transition-transform duration-300 hover:scale-110"/>
            ))}
        </div>
    )
}
