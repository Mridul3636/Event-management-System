import React, { useEffect, useState } from 'react';
import { decorators as decAPI } from '../services/api';
import DecoratorCard from '../components/DecoratorCard';
import { useStore } from '../store/useStore';

const Decorators = () => {
  const [decs, setDecs] = useState([]);
  const [filters, setFilters] = useState({ minRating: '', sort: '' });
  const { location } = useStore();

  useEffect(() => {
    decAPI.getAll({ thana: location.thana, ...filters }).then(res => setDecs(res.data));
  }, [location, filters]);

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Decorators in {location.thana}</h1>
          
          <div className="flex gap-4">
            <select 
              className="border rounded px-4 py-2"
              onChange={(e) => setFilters({...filters, minRating: e.target.value})}
            >
              <option value="">All Ratings</option>
              <option value="4">4+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
            </select>

            <select 
              className="border rounded px-4 py-2"
              onChange={(e) => setFilters({...filters, sort: e.target.value})}
            >
              <option value="">Shuffle</option>
              <option value="rating">Top Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {decs.map(dec => (
            <DecoratorCard key={dec.id} decorator={dec} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Decorators;
