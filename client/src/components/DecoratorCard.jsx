import React from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiHeart, FiEye, FiShoppingCart } from 'react-icons/fi';

const DecoratorCard = ({ decorator }) => {
  return (
    <div className="bg-white border rounded-sm hover:shadow-lg transition group relative">
      <div className="relative overflow-hidden">
        <img 
          src={decorator.cover_url || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400'} 
          alt={decorator.company_name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
          <button className="bg-white p-2 rounded-full shadow hover:bg-primary hover:text-white">
            <FiHeart size={16} />
          </button>
          <button className="bg-white p-2 rounded-full shadow hover:bg-primary hover:text-white">
            <FiShoppingCart size={16} />
          </button>
          <Link to={`/decorator/${decorator.id}`} className="bg-white p-2 rounded-full shadow hover:bg-primary hover:text-white">
            <FiEye size={16} />
          </Link>
        </div>
        {decorator.discount && (
          <span className="absolute top-3 left-3 bg-warning text-secondary px-2 py-1 rounded-sm text-xs font-bold">
            {decorator.discount}% OFF
          </span>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} size={12} className={i < (decorator.rating || 4) ? 'fill-warning text-warning' : 'text-gray-300'} />
          ))}
          <span className="text-xs text-gray-500">({decorator.total_reviews || 0})</span>
        </div>
        <Link to={`/decorator/${decorator.id}`} className="hover:text-primary">
          <h3 className="font-medium text-sm mb-2 line-clamp-2 text-secondary">{decorator.company_name}</h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-primary font-bold">৳{decorator.price || '5000'}</span>
          {decorator.discount && (
            <span className="text-gray-400 line-through text-sm">৳{decorator.oldPrice || '8000'}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default DecoratorCard;
