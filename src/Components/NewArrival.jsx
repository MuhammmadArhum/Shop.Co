import "./project.css"
import axios from 'axios';
import { PLACEHOLDER_IMAGE } from "../utils/placeholder";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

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

    if (loading) return <p>Loading products...</p>;

    return (
        <>
            <div className="">
                <div className="justify-center items-center w-[403px] h-[158px] mx-auto mt-20">
                    <p className="font-black font-[integral CF] text-[48px]">NEW ARRIVALS</p>
                </div>
            </div>

            <div className="w-[295px] h-[444px] flex ml-38 gap-4 ">

                
                    {products.map(product => (
                        <div key={product.id}>
                           <Link to={`/Products/${product.id}`}>
                            <div className=" w-[295px] h-[298px] rounded-3xl flex justify-center items-center bg-[#F0F0F0]">
                                <img className=" object-contain w-[240px] h-[250px]" src={product.imageUrl || PLACEHOLDER_IMAGE} alt={product.name} loading="lazy" />
                            </div>
                            <div className="font-[Satoshi] font-black truncate w-[250px] ">
                                <p>{product.name}</p>
                            </div>
                            </Link>
                            <div className="font-[Satoshi] flex items-center gap-2">
                             <span className="text-amber-500">
                              {"★".repeat(Math.round(product.rating || 0))}
                             </span>
                             <span>
                              ({product.rating?.toFixed(1) || '0.0'})
                             </span>
                            </div>
                            <div className="font-[Satoshi] font-black">
                                ${product.price}
                            </div>
                        </div>
                    ))}
                
            </div>
           <div className="border border-gray-300  rounded-4xl  justify-center items-center w-[218px] h-[52px] mx-auto">
                        <button className="mx-20 mt-3">View All</button>

                    </div>

        </>

    )
}
