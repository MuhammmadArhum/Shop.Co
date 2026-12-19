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

  const [selectedColor, setSelectedColor] = useState('olive');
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

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading product...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error}</div>;
  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 mb-6 gap-2">
        <span>Home</span> <ChevronRight size={16}/> <span>Shop</span> <ChevronRight size={16}/> <span>Men</span> <ChevronRight size={16}/> <span className="text-black">T-shirts</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex-1 bg-[#F0F0F0] rounded-3xl overflow-hidden">
            <img src={product.imageUrl || PLACEHOLDER_IMAGE} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Product Details Info */}
        <div>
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
                <button key={i} onClick={() => setSelectedColor(i)} className={`w-10 h-10 rounded-full ${c} border-2 border-transparent ${selectedColor === i ? 'ring-2 ring-black ring-offset-2' : ''}`} />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8 pb-8 border-b">
            <span className="text-gray-500 text-sm">Choose Size</span>
            <div className="flex gap-3 mt-2">
              {['Small', 'Medium', 'Large', 'X-Large'].map(size => (
                <button key={size} onClick={() => setSelectedSize(size)} className={`px-6 py-2 rounded-full ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0F0F0]'}`}>{size}</button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <div className="flex items-center bg-[#F0F0F0] rounded-full px-6 py-3 font-bold gap-4">
              <button onClick={() => setQuantity(Math.max(1, quantity-1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity+1)}>+</button>
            </div>
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`flex-1 ${isAdding ? 'bg-gray-400' : 'bg-black'} text-white rounded-full font-medium hover:bg-gray-800 transition-colors`}
            >
              {isAdding ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Placeholder */}
      <div className="flex border-b text-gray-500 mb-10">
        {['Product Details', 'Rating & Reviews', 'FAQs'].map((tab, i) => (
          <button key={tab} className={`px-10 py-4 ${i === 1 ? 'border-b-2 border-black text-black font-bold' : ''}`}>{tab}</button>
        ))}
      </div>

      {/* Reviews Header */}
      <div className="mb-20">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">All Reviews <span className="text-gray-400 font-normal">(451)</span></h2>
          <button className="bg-black text-white px-6 py-2 rounded-full font-medium">Write a Review</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map(review => (
            <div key={review.id} className="border p-6 rounded-2xl">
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
    </div>
  );
};

export default ProductPage;