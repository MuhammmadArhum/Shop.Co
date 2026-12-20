import "./project.css"
import mail from "../assets/mail.svg"
import twitter from "../assets/Twitter.svg"
import instagram from "../assets/Instagram.svg"
import facebook from "../assets/Facebook.svg"
import Github from "../assets/Github.svg"
import Visa from "../assets/Visa.svg"
import Master from "../assets/Master.svg"
import PayPal from "../assets/PayPal.svg"
import ApplePay from "../assets/ApplePay.svg"
import GooglePay from "../assets/GooglePay.svg"
export default function footer() {
    return (
        <footer className="mt-12">
            <div className="relative z-10 mx-4 sm:mx-8 xl:mx-auto max-w-[1240px] -mb-24 lg:-mb-[90px] rounded-3xl bg-black px-6 py-8 sm:px-10 lg:px-16 lg:py-0 lg:h-[180px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <p className="text-white font-[integral CF] font-bold text-[28px] sm:text-[34px] lg:text-[40px] leading-tight lg:max-w-[551px]">STAY UPTO DATE ABOUT OUR LATEST OFFERS</p>
                <div className="w-full lg:w-[349px] flex flex-col gap-3">
                    <div className="bg-white px-4 py-3 rounded-4xl flex items-center gap-3">
                        <img src={mail} alt="" />
                        <input type="email" placeholder="Enter your email address" className="w-full bg-white outline-none" />
                    </div>
                    <button className="bg-white px-4 py-3 rounded-4xl transition-transform duration-200 active:scale-95 hover:bg-gray-100">Subscribe to Newsletter</button>
                </div>
            </div>

            <div className="bg-[#F0F0F0] w-full pt-32 lg:pt-36 pb-8 px-4 sm:px-8 xl:px-[8%]">
                <div className="mx-auto max-w-[1240px] grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <p className="font-[integral CF] font-black text-[33px]">SHOP.CO</p>
                        <p className="my-6 max-w-[300px] font-[Satoshi] text-black/60">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
                        <div className="flex gap-3">
                            <img src={twitter} className="cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-110" alt="" />
                            <img src={instagram} className="cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-110" alt="" />
                            <img src={facebook} className="cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-110" alt="" />
                            <img src={Github} className="cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-110" alt="" />
                        </div>
                    </div>
                        <div>
                            <p className="font-[Satoshi] font-semibold">COMPANY</p>
                            <div className="mt-5 flex flex-col gap-3.5">
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">About</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Feature</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Works</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Career</p>
                            </div>
                        </div>
                        <div>
                            <p className="font-[Satoshi] font-semibold">HELP</p>
                            <div className="mt-5 flex flex-col gap-3.5">
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Customer Support</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Delivery Detail</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Terms &amp; Conditions</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Private Policy</p>
                            </div>
                        </div>
                        <div>
                            <p className="font-[Satoshi] font-semibold">FAQ</p>
                            <div className="mt-5 flex flex-col gap-3.5">
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Account</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Manage Deliveries</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Orders</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Payments</p>
                            </div>
                        </div>
                        <div>
                            <p className="font-[Satoshi] font-semibold">RESOURCES</p>
                            <div className="mt-5 flex flex-col gap-3.5">
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Free eBooks</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Development Tutorial</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">How to - Blog</p>
                                <p className="text-black/60 cursor-pointer transition-all duration-200 hover:translate-x-1 hover:text-black">Youtube Playlist</p>
                            </div>
                        </div>
                </div>

                <div className="mx-auto max-w-[1240px] mt-10 pt-6 border-t border-black/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 font-[Satoshi] text-black/60">
                    <p className="text-center">Shop.co © 2000-2021, All Rights Reserved</p>
                    <div className="flex gap-3">
                        <img className="transition-transform duration-200 hover:-translate-y-0.5" src={Visa} alt=""/>
                        <img className="transition-transform duration-200 hover:-translate-y-0.5" src={Master} alt=""/>
                        <img className="transition-transform duration-200 hover:-translate-y-0.5" src={PayPal} alt=""/>
                        <img className="transition-transform duration-200 hover:-translate-y-0.5" src={ApplePay} alt=""/>
                        <img className="transition-transform duration-200 hover:-translate-y-0.5" src={GooglePay} alt=""/>
                    </div>
                </div>
            </div>
        </footer>
    )
}
