import React from 'react'
import "./project.css"
import mainimage from "../assets/MainBodyImage.svg"
import bigStar from "../assets/Bigstar.svg"
import smallstar from "../assets/smallstar.svg"

export const  Body = () => {
  return (
    <div className='w-full  overflow-hidden relative' >
      
      <img className=" w-full " src={mainimage}></img>
        <div className='absolute inset-0  p-6 flex ml-[1255px] mt-[54px] '>
        <img className='w-[104px] h-[104px]' src={bigStar}/>
      </div>
      <div className='absolute inset-0  p-6 flex ml-[750px] mt-[280px] '>
      <img className='w-[56px] h-[56px]' src={smallstar}/>
      </div>
     
      <div className="absolute inset-0  p-6 flex w-[577px] h-[173px] mx-[74px] absolute my-16">
       <p className='  font-black text-[64px] leading-none tracking-tight font-[integral CF]'>FIND CLOTHES<br/>THAT MATCHES<br/>YOUR STYLE</p>
      </div>
      <div  className="absolute inset-0  p-6 flex my-67 font-[Satoshi] mx-[75px] text-black/60" >
        <p>Browse through our diverse range of meticulously crafted garments, design<br/>to bring out your individuality and cater to sense of style</p>
      </div>
      <div className='absolute inset-0  p-6 flex w-fit bg-black rounded-4xl my-90 mx-24 justify-center items-center '>
        <button className='text-white px-[40px] py-[16px] text-center'>Shop Now</button>
      </div>
      <div className='absolute inset-0  p-6 flex w-[596px] h-[74px] mt-115 ml-19 gap-[32px]'>
        <div className='w-[169px] h-[74px] '>
          <p className='font-sans  text-[40px]'>200+</p>
          <div className='w-[144px]  text-black/60'>
            <p>International Brands</p>
          </div>
        </div>
         <div className='w-[169px] h-[74px] '>
          <p className='font-sans  text-[40px]'>2,000+</p>
          <div className='w-[156px]  text-black/60'>
            <p>High Quality Products</p>
          </div>
        </div>
         <div className='w-[169px] h-[74px] '>
          <p className='font-sans  text-[40px]'>30,000+</p>
          <div className='w-[144px]  text-black/60'>
            <p>Happy Customers</p>
          </div>
        </div>
        
      </div>
    
    
    </div>
  )
}

