import "./project.css"
import cross from "../assets/Cross.svg"

export default function Promobar(){
    return(
        <>
        <div className="w-97.5 h-9.5 lg:w-full bg-black flex">
            <div className="mx-auto">
            <p className="text-white text-center font-[Satoshi] text-[12px] lg:text-[14px]  pt-2">Sign up and get 20% off to your first order. Sign Up Now</p>
            </div>
            <div className="items-center flex justify-end pr-10">
            <img className="hidden lg:block w-[20px] h-[20px] " src={cross}/>
            </div>
        </div>
        </>
    )
}
