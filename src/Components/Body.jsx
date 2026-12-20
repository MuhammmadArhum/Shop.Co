import React from 'react'
import "./project.css"
import { CountUp } from "../utils/Motion"
import mainimage from "../assets/MainBodyImage.svg"
import bigStar from "../assets/Bigstar.svg"
import smallstar from "../assets/smallstar.svg"

const STATS = [
  { end: 200, label: "International Brands" },
  { end: 2000, label: "High Quality Products" },
  { end: 30000, label: "Happy Customers" },
]

export const Body = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#F2F0F1] lg:min-h-[clamp(470px,46vw,663px)]">
      {/* Desktop: image fills the section, text overlays it */}
      <img
        className="hidden lg:block absolute inset-0 h-full w-full object-cover object-right animate-hero-image"
        src={mainimage}
        alt="Hero"
      />

      <div className="relative z-10 flex flex-col px-4 pt-8 sm:px-8 lg:px-[5%] lg:pt-[clamp(40px,5vw,72px)] lg:max-w-[62%]">
        <h1 className="font-black leading-none tracking-tight font-[integral CF] text-[36px] sm:text-[48px] lg:text-[clamp(40px,4.5vw,64px)] animate-fade-in-up [animation-delay:150ms]">
          FIND CLOTHES<br />THAT MATCHES<br />YOUR STYLE
        </h1>
        <p className="mt-5 max-w-[560px] font-[Satoshi] text-sm sm:text-base text-black/60 animate-fade-in-up [animation-delay:300ms]">
          Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
        </p>
        <button className="group mt-6 w-full sm:w-fit rounded-full bg-black px-12 py-4 text-white transition-transform duration-200 active:scale-95 animate-fade-in-up [animation-delay:450ms]">
          Shop Now <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
        </button>

        <div className="mt-8 mb-6 lg:mb-0 grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-4 lg:mt-10 animate-fade-in-up [animation-delay:600ms]">
          {STATS.map((s, i) => (
            <div key={s.label} className={i === 2 ? "col-span-2 sm:col-span-1" : ""}>
              <p className="font-sans text-[28px] sm:text-[32px] lg:text-[clamp(28px,3vw,40px)] leading-tight">
                <CountUp end={s.end} suffix="+" />
              </p>
              <p className="text-xs sm:text-sm lg:text-base text-black/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile / tablet image */}
      <div className="relative lg:hidden">
        <img
          className="h-[360px] sm:h-[460px] w-full object-cover object-right animate-hero-image"
          src={mainimage}
          alt="Hero"
        />
        <img className="absolute right-4 top-4 h-14 w-14 sm:h-20 sm:w-20 animate-star-float" src={bigStar} alt="" />
        <img className="absolute left-6 bottom-16 h-8 w-8 sm:h-10 sm:w-10 animate-star-float-delayed" src={smallstar} alt="" />
      </div>

      {/* Desktop stars */}
      <img className="hidden lg:block absolute right-[6%] top-[8%] h-[clamp(70px,7.2vw,104px)] w-[clamp(70px,7.2vw,104px)] animate-star-float" src={bigStar} alt="" />
      <img className="hidden lg:block absolute left-[52%] top-[42%] h-[clamp(40px,3.9vw,56px)] w-[clamp(40px,3.9vw,56px)] animate-star-float-delayed" src={smallstar} alt="" />
    </section>
  )
}
