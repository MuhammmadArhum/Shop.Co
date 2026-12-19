import React from 'react'
import "./project.css"
import casual from "../assets/casual.svg"
import formal from "../assets/formal.svg"
import party from "../assets/party.svg"
import gym from "../assets/gym.svg"

export default function Bigcontainer(){
    return(
        <>
        <div className='w-[1239px] h-[866px] bg-[#F0F0F0] mx-auto my-22 rounded-4xl '>
            <p className='font-[integral CF] font-black mx-[300px] pt-[58px] text-[48px]  '>BROWSE BY DRESS STYLE</p>
            <div className='flex'>
              <div className='w-[407px] h-[289px]  ml-15 rounded-4xl mt-14'>
               <img className='object-cover ' src={casual}/>
              </div>
             <div className='w-[684px] h-[289px]  ml-6 rounded-4xl mt-14'>
               <img className='object-cover ' src={formal}/>
             </div>
            </div>
            <div className='flex'>
                <div  className='w-[684px] h-[289px]  ml-15 rounded-4xl mt-8'>
                    <img className='object-cover' src={party} />
                </div>
                <div className='w-[407px] h-[289px]  ml-6 rounded-4xl mt-8'>
                     <img src={gym}/>
                </div>
            </div>
          
        </div>
        </>
    )
}