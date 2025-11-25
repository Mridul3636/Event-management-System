import React from 'react';
import { Link } from 'react-router-dom';

const CategorySlider = ({ categories }) => {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
      {categories.map((cat) => (
        <Link 
          key={cat.id} 
          to={`/category/${cat.id}`}
          className="bg-white border rounded-sm p-6 text-center hover:border-primary hover:shadow-md transition group"
        >
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition">
            <span className="text-3xl">{cat.icon_url || '🎉'}</span>
          </div>
          <p className="text-sm font-medium text-secondary">{cat.name}</p>
        </Link>
      ))}
    </div>
  );
};

export default CategorySlider;
