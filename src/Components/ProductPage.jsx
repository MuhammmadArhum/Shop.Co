import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { PLACEHOLDER_IMAGE } from '../utils/placeholder';
import { Star, Check, ChevronRight, ChevronDown, SlidersHorizontal , MoreHorizontal} from 'lucide-react';

const ProductPage = () => {
    const reviews = [
    { id: 1, name: "Samantha D.", text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable.", date: "August 14, 2023", rating: 5 },
    { id: 2, name: "Alex M.", text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch.", date: "August 15, 2023", rating: 5 },
    { id: 3, name: "Ethan R.", text: "This t-shirt is a must-have for anyone who appreciates good design.", date: "August 16, 2023", rating: 4 },
    { id: 4, name: "Olivia P.", text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt is great.", date: "August 17, 2023", rating: 5 },
    { id: 5, name: "Liam K.", text: "Comfortable and stylish. Perfect for everyday wear.", date: "August 18, 2023", rating: 5 },
    { id: 6, name: "Ava H.", text: "High quality fabric, definitely buying another one.", date: "August 19, 2023", rating: 5 }
  ];
  const { id: productId } = useParams();
  
  // --- Your Logic Start ---
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const [selectedColor, setSelectedColor] = useState(0);
  const [activeTab, setActiveTab] = useState('reviews');
  const [selectedSize, setSelectedSize] = useState('Large');
  const [quantity, setQuantity] = useState(1);

  const getUserIdFromToken = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.sub || payload.nameid || 1; 
    } catch (e) {
      return 1;
    }
  };

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/Products/${productId}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        
        const data = await response.json();
        setProduct({ ...data, originalPrice: data.price + 40, discount: 15, rating: 4.5 });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      alert("Please log in to add items.");
      return;
    }

    setIsAdding(true);
    const userId = getUserIdFromToken(token);

    try {
      const response = await fetch(`/api/Cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ userId, productId: parseInt(productId), quantity })
      });

      const result = await response.json();
      if (response.ok) {
        alert("Added to cart!");
      } else {
        alert(result.message || "Failed to add to cart.");
      }
    } catch (error) {
      alert("Network error.");
    } finally {
      setIsAdding(false);
    }
  };
  // --- Your Logic End ---

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8" aria-label="Loading product">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="animate-shimmer rounded-3xl h-[420px]" />
        <div className="space-y-4">
          <div className="animate-shimmer rounded-xl h-10 w-3/4" />
          <div className="animate-shimmer rounded-xl h-6 w-1/3" />
          <div className="animate-shimmer rounded-xl h-8 w-1/2" />
          <div className="animate-shimmer rounded-xl h-24 w-full" />
          <div className="animate-shimmer rounded-full h-12 w-full" />
        </div>
      </div>
    </div>
  );
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error}</div>;
  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans animate-fade-in-up">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 mb-6 gap-2">
        <span>Home</span> <ChevronRight size={16}/> <span>Shop</span> <ChevronRight size={16}/> <span>Men</span> <ChevronRight size={16}/> <span className="text-black">T-shirts</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="group flex-1 bg-[#F0F0F0] rounded-3xl overflow-hidden">
            <img src={product.imageUrl || PLACEHOLDER_IMAGE} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
        </div>

        {/* Product Details Info */}
        <div className="animate-fade-in-up [animation-delay:150ms]">
          <h1 className="text-4xl font-extrabold uppercase mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} fill={i < 4 ? "currentColor" : "none"} size={20}/>)}
            </div>
            <span className="text-sm">{product.rating}/5</span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold">${product.price}</span>
            <span className="text-3xl font-bold text-gray-400 line-through">${product.originalPrice}</span>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">-{product.discount}%</span>
          </div>
          <p className="text-gray-500 mb-6 border-b pb-6">{product.description}</p>
          
          {/* Colors Selection */}
          <div className="mb-6">
            <span className="text-gray-500 text-sm">Select Colors</span>
            <div className="flex gap-3 mt-2">
              {['bg-[#4F5631]', 'bg-[#314F4A]', 'bg-[#31344F]'].map((c, i) => (
                <button key={i} onClick={() => setSelectedColor(i)} aria-label={`Color ${i + 1}`} className={`w-10 h-10 rounded-full ${c} border-2 border-transparent flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95 ${selectedColor === i ? 'ring-2 ring-black ring-offset-2' : ''}`}>
                  {selectedColor === i && <Check size={16} className="text-white animate-fade-in" />}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8 pb-8 border-b">
            <span className="text-gray-500 text-sm">Choose Size</span>
            <div className="flex gap-3 mt-2">
              {['Small', 'Medium', 'Large', 'X-Large'].map(size => (
                <button key={size} onClick={() => setSelectedSize(size)} className={`px-6 py-2 rounded-full transition-all duration-200 active:scale-95 ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0F0F0] hover:bg-gray-200'}`}>{size}</button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <div className="flex items-center bg-[#F0F0F0] rounded-full px-6 py-3 font-bold gap-4">
              <button className="transition-transform active:scale-90" onClick={() => setQuantity(Math.max(1, quantity-1))}>-</button>
              <span>{quantity}</span>
              <button className="transition-transform active:scale-90" onClick={() => setQuantity(quantity+1)}>+</button>
            </div>
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`flex-1 ${isAdding ? 'bg-gray-400' : 'bg-black'} text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-200 active:scale-[0.98]`}
            >
              {isAdding ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b text-gray-500 mb-10 overflow-x-auto" role="tablist">
        {[['details', 'Product Details'], ['reviews', 'Rating & Reviews'], ['faqs', 'FAQs']].map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`px-10 py-4 whitespace-nowrap transition-colors duration-200 hover:text-black ${activeTab === id ? 'border-b-2 border-black text-black font-bold' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* key={activeTab}: tab badalne par panel dobara fade-in hota hai */}
      <div key={activeTab} className="mb-20 animate-fade-in">
        {activeTab === 'details' && (
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">Product Details</h2>
            <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>
            <ul className="text-gray-600 space-y-2 list-disc pl-5">
              <li>Price: ${product.price}</li>
              <li>In stock: {product.stock} pcs</li>
              <li>Easy returns within 14 days</li>
            </ul>
          </div>
        )}

        {activeTab === 'faqs' && (
          <div className="max-w-3xl space-y-4">
            {[
              ['How long does delivery take?', 'Orders usually arrive within 3-7 working days.'],
              ['Can I return this item?', 'Yes, unworn items can be returned within 14 days.'],
              ['Which size should I choose?', 'Use the size selector above; if you are between sizes, go one size up.'],
            ].map(([q, a]) => (
              <div key={q} className="border p-5 rounded-2xl transition-shadow duration-200 hover:shadow-md">
                <p className="font-bold mb-1">{q}</p>
                <p className="text-gray-500 text-sm">{a}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">All Reviews <span className="text-gray-400 font-normal">(451)</span></h2>
              <button className="bg-black text-white px-6 py-2 rounded-full font-medium transition-transform active:scale-95">Write a Review</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review, idx) => (
                <div key={review.id} style={{ animationDelay: `${idx * 60}ms` }} className="border p-6 rounded-2xl animate-fade-in-up transition-shadow duration-200 hover:shadow-md">
                  <div className="flex justify-between mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} fill="currentColor" size={16}/>)}
                    </div>
                    <MoreHorizontal className="text-gray-400" />
                  </div>
                  <div className="flex items-center gap-2 font-bold mb-2">{review.name} <Check size={16} className="bg-green-500 text-white rounded-full p-0.5" /></div>
                  <p className="text-gray-500 text-sm">{review.text}</p>
                  <span className="text-gray-400 text-sm mt-4 block">Posted on {review.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;