import "./project.css"
import leftarrow from "../assets/left-arrow.svg"
import rightarrow from "../assets/right-arrow.svg"
import tick from "../assets/Tick.svg"

export default function Feedback(){
    return(
        <>
        <div className=" mx-34 ">
            <p className="font-black text-[integral CF] text-[48px] flex">OUR HAPPY CUSTOMERS</p>
             <div className="flex ml-290 mb-5 ">
          <div className="mx-4"> 
            <img src={leftarrow}/>
          </div>
          <div>
            <img src={rightarrow}/>
          </div>
         </div>
        </div>
        <div className="flex">
         <div className="border border-gray-300 w-[400px] h-[240px] rounded-3xl mx-auto">
          <div className="px-[32px] py-[28px] gap-y-[15px]">
               <span className="text-[#FFC633] w-[138px] h-[22px] text-4xl ">
                 {"★".repeat(5)}
                </span>
                <div className="flex gap-[4px] w-[336px] mt-[15px]"> 
                 <p className="font-[Satoshi] font-bold">Sarah M.</p>
                 <img src={tick}/>
                 </div>
                  <div className="mt-[12px] font-[Satoshi] text-black/60 items-center my-auto">
                    <p className="">"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.”</p>
                  </div>
          </div>
         </div>
         <div className="border border-gray-300 w-[400px] h-[240px] rounded-3xl mx-auto">
          <div className="px-[32px] py-[28px] gap-y-[15px]">
               <span className="text-[#FFC633] w-[138px] h-[22px] text-4xl ">
                 {"★".repeat(5)}
                </span>
                <div className="flex gap-[4px] w-[336px] mt-[15px]"> 
                 <p className="font-[Satoshi] font-bold">Alex K.</p>
                 <img src={tick}/>
                 </div>
                  <div className="mt-[12px] font-[Satoshi] text-black/60 items-center  ">
                    <p className="">"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.”</p>
                  </div>
          </div>
         </div>
         <div className="border border-gray-300 w-[400px] h-[240px] rounded-3xl mx-auto">
          <div className="px-[32px] py-[28px] gap-y-[15px]">
               <span className="text-[#FFC633] w-[138px] h-[22px] text-4xl ">
                 {"★".repeat(5)}
                </span>
                <div className="flex gap-[4px] w-[336px] mt-[15px]"> 
                 <p className="font-[Satoshi] font-bold">James L.</p>
                 <img src={tick}/>
                 </div>
                  <div className="mt-[12px] font-[Satoshi] text-black/60 items-center">
                    <p className="">"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”</p>
                  </div>
          </div>
         </div>
         
        </div>
       
        </>
    )
}