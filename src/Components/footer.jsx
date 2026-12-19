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
        <>
            <div className="">
                <div className="w-[1240px] h-[180px] bg-black mt-25 rounded-3xl mx-auto flex  items-center gap-65 top-22 relative">
                    <div className="w-[551px] h-[94px]">
                        <p className="text-white font-[integral CF] font-bold text-[40px] pl-[64px]">STAY UPTO DATE ABOUT OUR LATEST OFFERS</p>
                    </div>
                    <div className="w-[349px] h-[108px]">
                        <div className="bg-white px-[16px] py-[12px] rounded-4xl flex">
                            <img src={mail} className="mx-3" />
                            <input type="text" placeholder="Enter your email address" className="bg-white" />
                        </div>
                        <div className="bg-white px-[16px] py-[12px] rounded-4xl my-4">
                            <button className="ml-18">Subscribe to Newsletter</button>
                        </div>
                    </div>
                </div>
                <div className="bg-[#F0F0F0] w-full h-[499px]">
                    <div className="w-[1240px] h-[177px] pt-35 mx-37 flex">
                        <div className="w-[248px] h-[177px] ">
                            <div className="w-[167px] h-[23px] ">
                                <p className="font-[integral CF] font-black text-[33.45px]">SHOP.CO</p>
                            </div>
                            <div className="my-9 mx-auto w-[248px] ">
                                <p className="font-[Satoshi] text-black/60">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
                            </div>
                            <div className="w-[148px] h-[28px] flex ">
                                <img src={twitter} className="mr-3" />
                                <img src={instagram} className="mr-3" />
                                <img src={facebook} className="mr-3" />
                                <img src={Github} />
                            </div>
                        </div>
                          <div className="w-[104px] h-[177px]  ml-20 mt-3">
                        <div className="w-[98px] h-[18px] ">
                            <p className="font-[Satoshi] font-semibold">COMPANY</p>
                        </div>
                        <div className="mt-6 ">
                            <p className="text-black/60">About</p>
                            <p className="mt-3.5 text-black/60">Feature</p>
                            <p className="mt-3.5 text-black/60">Works</p>
                            <p className="mt-3.5 text-black/60">Career</p>
                        </div>

                     </div>
                      <div className="w-[120px] h-[177px]  ml-22 mt-3">
                        <div className="w-[98px] h-[18px] ">
                            <p className="font-[Satoshi] font-semibold">HELP</p>
                        </div>
                        <div className="mt-6 w-[146px] h-[133px]">
                            <p className="text-black/60">Customer Support</p>
                            <p className="mt-3.5 text-black/60">Delivery Detail</p>
                            <p className="mt-3.5 text-black/60">Terms & Conditions</p>
                            <p className="mt-3.5 text-black/60">Private Policy</p>
                        </div>

                     </div>
                      <div className="w-[104px] h-[177px]  ml-42 mt-3">
                        <div className="w-[98px] h-[18px] ">
                            <p className="font-[Satoshi] font-semibold ">FAQ</p>
                        </div>
                        <div className="mt-6 w-[146px] h-[133px]">
                            <p className="text-black/60">Account</p>
                            <p className="mt-3.5 text-black/60">Manage Deliveries</p>
                            <p className="mt-3.5 text-black/60">Orders</p>
                            <p className="mt-3.5 text-black/60">Payments</p>
                        </div>

                     </div>
                      <div className="w-[104px] h-[177px]  ml-42 mt-3">
                        <div className="w-[98px] h-[18px] ">
                            <p className="font-[Satoshi] font-semibold">RESOURCES</p>
                        </div>
                        <div className="mt-6 w-[156px] h-[133px]">
                            <p className="text-black/60">Free eBooks</p>
                            <p className="mt-3.5 text-black/60">Development Tutorial</p>
                            <p className="mt-3.5 text-black/60">How to - Blog</p>
                            <p className="mt-3.5 text-black/60">Youtube Playlist</p>
                        </div>

                     </div>
                     
                    </div>
                    <div className="w-[1204px] h-[19px]">
                    <div className="w-[1350px] h-[19px] font-[Satoshi] text-black/60 mx-35 my-60 flex gap-155">
                        <p>Shop.co © 2000-2021, All Rights Reserved</p>
                         <div className="w-[281.07px] h-[42px] gap-[12px] flex">
                        <img className="" src={Visa}/>
                        <img src={Master}/>
                        <img src={PayPal}/>
                        <img src={ApplePay}/>
                        <img src={GooglePay}/>
                    </div>
                    </div>
                    </div>
                   
                    
                    
                </div>
            
            </div>

        </>
    )
}