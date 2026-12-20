import { useState } from "react";
import "./project.css"
import cross from "../assets/Cross.svg"

export default function Promobar(){
    const [visible, setVisible] = useState(true);
    if (!visible) return null;
    return(
        <>
        <div className="w-full min-h-9.5 py-2 bg-black flex items-center animate-slide-down">
            <div className="mx-auto">
            <p className="text-white text-center font-[Satoshi] text-[12px] lg:text-[14px] px-3">Sign up and get 20% off to your first order. Sign Up Now</p>
            </div>
            <div className="items-center flex justify-end pr-4 sm:pr-10">
            <button type="button" onClick={() => setVisible(false)} aria-label="Close banner" className="hidden sm:block">
                <img className="w-[20px] h-[20px] transition-transform duration-300 hover:rotate-90" src={cross} alt=""/>
            </button>
            </div>
        </div>
        </>
    )
}
