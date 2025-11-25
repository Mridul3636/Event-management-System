import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTruck, FiDollarSign, FiHeadphones, FiCreditCard, FiPackage, FiAward } from 'react-icons/fi';
import { decorators, categories as catAPI } from '../services/api';
import CategorySlider from '../components/CategorySlider';
import DecoratorCard from '../components/DecoratorCard';

const Home = () => {
  const [cats, setCats] = useState([]);
  const [allDecorators, setAllDecorators] = useState([]);

  useEffect(() => {
    catAPI.getAll().then(res => setCats(res.data)).catch(() => {});
    decorators.getAll().then(res => setAllDecorators(res.data)).catch(() => {});
  }, []);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-100 rounded-lg p-12 flex flex-col justify-center">
              <p className="text-sm text-primary font-semibold mb-2">THE BEST PLACE TO FIND</p>
              <h1 className="text-5xl font-bold text-secondary mb-4">
                Perfect Decorators<br/>For Your Events
              </h1>
              <p className="text-gray-600 mb-6">
                Starting at <span className="text-primary font-bold text-2xl">৳5000</span>
              </p>
              <Link to="/decorators" className="bg-primary text-white px-8 py-3 rounded-sm inline-flex items-center gap-2 w-fit hover:bg-orange-600">
                SHOP NOW <FiArrowRight />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 rounded-lg p-6">
                <img src="https://images.unsplash.com/photo-1519167758481-83f29da8c2b6?w=300" alt="" className="w-full h-32 object-cover rounded mb-3" />
                <h3 className="font-bold mb-1">Wedding Decoration</h3>
                <p className="text-sm text-gray-600">From ৳15000</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-6">
                <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300" alt="" className="w-full h-32 object-cover rounded mb-3" />
                <h3 className="font-bold mb-1">Birthday Party</h3>
                <p className="text-sm text-gray-600">From ৳5000</p>
              </div>
              <div className="bg-primary rounded-lg p-6 text-white col-span-2">
                <h3 className="text-2xl font-bold mb-2">SUMMER SALE</h3>
                <p className="text-3xl font-bold mb-2">37% OFF</p>
                <p className="text-sm mb-3">Free on all your order, we deliver, you enjoy</p>
                <button className="bg-white text-primary px-6 py-2 rounded-sm font-semibold">SHOP NOW</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white border-y my-8">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <FiPackage className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm">Fasted Delivery</h3>
                <p className="text-xs text-gray-500">Delivery in 24/H</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <FiAward className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm">24 Hours Return</h3>
                <p className="text-xs text-gray-500">100% money-back guarantee</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <FiCreditCard className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm">Secure Payment</h3>
                <p className="text-xs text-gray-500">Your money is safe</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <FiHeadphones className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm">Support 24/7</h3>
                <p className="text-xs text-gray-500">Live contact/message</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-secondary">Shop by Categories</h2>
            <Link to="/categories" className="text-primary flex items-center gap-1 hover:underline">
              Browse All Category <FiArrowRight />
            </Link>
          </div>
          <CategorySlider categories={cats} />
        </section>

        {/* Featured Products */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-secondary">Featured Decorators</h2>
            <Link to="/decorators" className="text-primary flex items-center gap-1 hover:underline">
              Browse All Decorators <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {allDecorators.slice(0, 10).map(dec => (
              <DecoratorCard key={dec.id} decorator={dec} />
            ))}
          </div>
        </section>

        {/* Promo Banners */}
        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-secondary rounded-lg p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm mb-2">COMPUTER & ACCESSORIES</p>
              <h3 className="text-3xl font-bold mb-4">32% Discount</h3>
              <p className="text-sm mb-4">For all electronics products</p>
              <button className="bg-primary text-white px-6 py-2 rounded-sm font-semibold flex items-center gap-2">
                Shop Now <FiArrowRight />
              </button>
            </div>
          </div>
          <div className="bg-danger rounded-lg p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm mb-2">SUMMER SALES</p>
              <h3 className="text-3xl font-bold mb-4">37% Discount</h3>
              <p className="text-sm mb-4">Only for limited time</p>
              <button className="bg-warning text-secondary px-6 py-2 rounded-sm font-semibold flex items-center gap-2">
                Shop Now <FiArrowRight />
              </button>
            </div>
          </div>
        </section>

        {/* Best Deals */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-secondary">Best Deals</h2>
            <Link to="/deals" className="text-primary flex items-center gap-1 hover:underline">
              Browse All Product <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {allDecorators.slice(0, 5).map(dec => (
              <DecoratorCard key={dec.id} decorator={dec} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
