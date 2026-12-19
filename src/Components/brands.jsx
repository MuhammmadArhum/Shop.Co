import React from 'react'
import "./project.css"
import versace from "../assets/Versace.svg"
import zara from "../assets/zara-logo-1.svg"
import gucci from "../assets/gucci-logo-1.svg"
import prada from "../assets/prada-logo-1.svg"
import calvin from "../assets/calvin.svg"

export default function Brands(){
    return(
        <div className='bg-black w-full h-[122px] justify-between flex items-center '>
            <div className='mx-15'>
                <img src={versace}/>
            </div>
            <div className='mx-15'>
                <img src={zara}/>
            </div>
            <div className='mx-15'>
                <img src={gucci}/>
            </div>
            <div className='mx-15'>
                <img src={prada}/>
            </div>
            <div className='mx-15'>
                <img src={calvin}/>
            </div>

        </div>
    )
}