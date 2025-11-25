import React, { useEffect, useState } from 'react';
import { shop } from '../services/api';
import { useStore } from '../store/useStore';

const Shop = () => {
  const [items, setItems] = useState([]);
  const { addToCart } = useStore();

  useEffect(() => {
    shop.getItems().then(res => setItems(res.data));
  }, []);

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Decorator Shop</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow overflow-hidden">
              <img src={item.image_url} alt={item.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{item.category}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold text-primary">৳{item.price}</span>
                  <button 
                    onClick={() => addToCart(item)}
                    className="bg-primary text-white px-4 py-2 rounded hover:bg-opacity-90"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
