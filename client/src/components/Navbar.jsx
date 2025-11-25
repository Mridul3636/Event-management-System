import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiShoppingCart, FiUser, FiSearch, FiHeart, FiPhone } from 'react-icons/fi';
import { useStore } from '../store/useStore';

const Navbar = () => {
  const { user, cart } = useStore();

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between">
          <span>Welcome to Decorator Lagbe eCommerce Marketplace!</span>
          <div className="flex gap-4">
            <span>Follow us: Facebook Instagram</span>
          </div>
        </div>
      </div>

      {/* Middle Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-8">
            <Link to="/" className="text-2xl font-bold text-secondary">
              DECORATOR<span className="text-primary">LAGBE</span>
            </Link>

            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for anything..."
                  className="w-full border-2 border-primary rounded-sm px-4 py-2.5 pr-12 focus:outline-none"
                />
                <button className="absolute right-0 top-0 h-full bg-primary text-white px-6 rounded-r-sm">
                  <FiSearch size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <Link to="/cart" className="relative">
                <FiShoppingCart size={24} className="text-secondary" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
                <span className="text-xs block mt-1">Shopping Cart</span>
              </Link>
              <Link to="/wishlist">
                <FiHeart size={24} className="text-secondary" />
                <span className="text-xs block mt-1">Wishlist</span>
              </Link>
              <Link to={user ? '/account' : '/login'}>
                <FiUser size={24} className="text-secondary" />
                <span className="text-xs block mt-1">Account</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-8">
              <button className="bg-primary px-6 py-2 rounded-sm flex items-center gap-2">
                All Category
              </button>
              <Link to="/" className="hover:text-primary">Home</Link>
              <Link to="/decorators" className="hover:text-primary">Decorators</Link>
              <Link to="/shop" className="hover:text-primary">Shop</Link>
              <Link to="/about" className="hover:text-primary">About Us</Link>
              <Link to="/contact" className="hover:text-primary">Contact Us</Link>
            </div>
            <div className="flex items-center gap-2">
              <FiPhone />
              <span>+880 1234-567890</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
