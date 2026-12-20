import "./project.css"
import axios from 'axios';
import { PLACEHOLDER_IMAGE } from "../utils/placeholder";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { Reveal } from "../utils/Motion";

export default function newArrivals() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getProducts = async () => {
            try {
                // Vite proxy use karte hue aapki apni API se products fetch honge
                const response = await axios.get('/api/products'); 
                
                // Aapke database ke mutabik top 4 items nikalne ke liye slice kiya hai
                const bestSellers = response.data.slice(0, 4);

                setProducts(bestSellers);
            } catch (error) {
                console.error('Failed to load products', error);
            } finally {
                setLoading(false); 
            }
        };

        getProducts();
    }, []); 

    if (loading) return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-8 lg:px-[8%] max-w-[1440px] mx-auto mt-16" aria-label="Loading products">
            {[0, 1, 2, 3].map(i => (
                <div key={i}>
                    <div className="animate-shimmer aspect-square w-full rounded-3xl" />
                    <div className="animate-shimmer h-5 w-3/4 rounded-md mt-3" />
                    <div className="animate-shimmer h-4 w-1/2 rounded-md mt-2" />
                </div>
            ))}
        </div>
    );

    return (
        <>
            <Reveal className="mt-14 lg:mt-20 mb-8 lg:mb-14 px-4">
                <p className="font-black font-[integral CF] text-[32px] sm:text-[40px] lg:text-[48px] text-center">NEW ARRIVALS</p>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-8 lg:px-[8%] max-w-[1440px] mx-auto">
                {products.map((product, idx) => (
                    <Reveal key={product.id} delay={idx * 90} className="group min-w-0">
                        <Link to={`/Products/${product.id}`}>
                            <div className="aspect-square w-full rounded-3xl flex justify-center items-center bg-[#F0F0F0] overflow-hidden">
                                <img className="object-contain w-[80%] h-[80%] transition-transform duration-500 ease-out group-hover:scale-105" src={product.imageUrl || PLACEHOLDER_IMAGE} alt={product.name} loading="lazy" />
                            </div>
                            <div className="font-[Satoshi] font-black truncate mt-2">
                                <p>{product.name}</p>
                            </div>
                        </Link>
                        <div className="font-[Satoshi] flex items-center gap-2 text-sm sm:text-base">
                            <span className="text-amber-500">{"★".repeat(Math.round(product.rating || 0))}</span>
                            <span>({product.rating?.toFixed(1) || '0.0'})</span>
                        </div>
                        <div className="font-[Satoshi] font-black">${product.price}</div>
                    </Reveal>
                ))}
            </div>

            <Reveal delay={200} direction="scale" className="mt-8 mb-4 flex justify-center px-4">
                <button className="w-full sm:w-[218px] h-[52px] border border-gray-300 rounded-full transition-all duration-200 hover:bg-black hover:text-white active:scale-95">View All</button>
            </Reveal>
        </>
    )
}
