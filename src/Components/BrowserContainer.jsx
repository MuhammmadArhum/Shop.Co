import React from 'react'
import "./project.css"
import casual from "../assets/casual.svg"
import formal from "../assets/formal.svg"
import party from "../assets/party.svg"
import gym from "../assets/gym.svg"

const CARDS = [
  { src: casual, alt: "Casual", span: "md:col-span-1" },
  { src: formal, alt: "Formal", span: "md:col-span-2" },
  { src: party, alt: "Party", span: "md:col-span-2" },
  { src: gym, alt: "Gym", span: "md:col-span-1" },
]

export default function Bigcontainer(){
    return(
        <div className='w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] max-w-[1239px] bg-[#F0F0F0] mx-auto my-12 lg:my-22 rounded-4xl px-4 sm:px-8 lg:px-15 py-10 lg:py-14'>
            <p className='font-[integral CF] font-black text-center text-[32px] sm:text-[40px] lg:text-[48px] mb-8 lg:mb-14'>BROWSE BY DRESS STYLE</p>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5'>
              {CARDS.map(c => (
                <div key={c.alt} className={`${c.span} h-[190px] sm:h-[240px] lg:h-[289px] rounded-4xl bg-white transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl overflow-hidden cursor-pointer`}>
                  <img className='h-full w-full object-cover' src={c.src} alt={c.alt}/>
                </div>
              ))}
            </div>
        </div>
    )
}
