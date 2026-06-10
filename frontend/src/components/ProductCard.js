import React, { useState } from 'react';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart, loading } = useCart();
  const { user } = useUser();

  const handleAddToCart = async () => {
    if (!user) {
      alert('Login required');
      return;
    }
    await addToCart(product.id, quantity);
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <div className="relative bg-gray-200 h-48 flex items-center justify-center">
        <img
          src={product.imageUrl || 'https://via.placeholder.com/300x200?text=Product'}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-2 right-2 bg-white p-2 rounded-full hover:bg-gray-100"
        >
          <FiHeart size={18} fill={isWishlisted ? 'red' : 'none'} color={isWishlisted ? 'red' : 'gray'} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-2">{product.description}</p>

        {product.rating && (
          <div className="flex items-center mb-2">
            <span className="text-yellow-400 text-sm">★ {product.rating}</span>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-bold text-blue-600">${product.price}</span>
          <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} stock` : 'Out of stock'}
          </span>
        </div>

        {product.stock > 0 && (
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
              className="w-16 px-2 py-2 border border-gray-300 rounded text-center"
            />
            <button
              onClick={handleAddToCart}
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 flex items-center justify-center gap-2"
            >
              <FiShoppingCart size={18} />
              <span>Add</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
