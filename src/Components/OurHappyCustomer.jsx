import { useState } from "react";
import "./project.css"
import leftarrow from "../assets/left-arrow.svg"
import rightarrow from "../assets/right-arrow.svg"
import tick from "../assets/Tick.svg"
import { Reveal } from "../utils/Motion"

const TESTIMONIALS = [
    { name: "Sarah M.", text: "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\u201D" },
    { name: "Alex K.", text: "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.\u201D" },
    { name: "James L.", text: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.\u201D" },
]

export default function Feedback(){
    const [items, setItems] = useState(TESTIMONIALS)
    const [direction, setDirection] = useState("next")
    const [tick_, setTick] = useState(0)

    // Arrow dabane par cards rotate hote hain aur slide-in animation chalti hai
    const go = (dir) => {
        setItems((prev) => dir === "next" ? [...prev.slice(1), prev[0]] : [prev[prev.length - 1], ...prev.slice(0, -1)])
        setDirection(dir)
        setTick((t) => t + 1)
    }

    return(
        <section className="px-4 sm:px-8 lg:px-[8%] max-w-[1440px] mx-auto my-12">
            <div className="flex items-end justify-between mb-6 lg:mb-10 gap-4">
                <Reveal>
                    <p className="font-black font-[integral CF] text-[32px] sm:text-[40px] lg:text-[48px] leading-tight">OUR HAPPY CUSTOMERS</p>
                </Reveal>
                <div className="flex shrink-0 gap-4">
                    <button type="button" aria-label="Previous testimonial" onClick={() => go("prev")} className="transition-transform duration-200 hover:scale-110 active:scale-90">
                        <img src={leftarrow} alt=""/>
                    </button>
                    <button type="button" aria-label="Next testimonial" onClick={() => go("next")} className="transition-transform duration-200 hover:scale-110 active:scale-90">
                        <img src={rightarrow} alt=""/>
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {items.map((item, idx) => (
                    <Reveal key={item.name} delay={idx * 120}>
                        <div
                            key={`${item.name}-${tick_}`}
                            className={`h-full border border-gray-300 rounded-3xl bg-white px-6 sm:px-8 py-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${tick_ > 0 ? (direction === "next" ? "animate-testimonial-next" : "animate-testimonial-prev") : ""}`}
                        >
                            <span className="text-[#FFC633] text-3xl">{"\u2605".repeat(5)}</span>
                            <div className="flex gap-1 mt-3">
                                <p className="font-[Satoshi] font-bold">{item.name}</p>
                                <img src={tick} alt=""/>
                            </div>
                            <p className="mt-3 font-[Satoshi] text-black/60">{item.text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}
