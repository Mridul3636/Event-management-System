import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { decorators, premium } from '../services/api';
import { FiStar, FiMapPin, FiPhone } from 'react-icons/fi';
import { useStore } from '../store/useStore';

const DecoratorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [decorator, setDecorator] = useState(null);
  const [error, setError] = useState('');
  const { user } = useStore();

  useEffect(() => {
    decorators.getById(id)
      .then(res => setDecorator(res.data))
      .catch(err => {
        if (err.response?.status === 403) {
          setError(err.response.data.error);
        }
      });
  }, [id]);

  const handlePurchase = async () => {
    try {
      await premium.purchase({ amount: 100 });
      alert('Premium views purchased! You can now view profiles.');
      window.location.reload();
    } catch (err) {
      alert('Purchase failed');
    }
  };

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Premium Access Required</h2>
          <p className="mb-4">{error}</p>
          <button onClick={handlePurchase} className="bg-primary text-white px-6 py-3 rounded-lg">
            Purchase 10 Views for ৳100
          </button>
        </div>
      </div>
    );
  }

  if (!decorator) return <div className="pt-20 text-center">Loading...</div>;

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="h-64 bg-gradient-to-r from-primary to-accent relative">
        {decorator.cover_url && <img src={decorator.cover_url} alt="" className="w-full h-full object-cover" />}
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-start gap-6">
            {decorator.logo_url && (
              <img src={decorator.logo_url} alt="" className="w-32 h-32 rounded-full border-4 border-white shadow" />
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{decorator.company_name}</h1>
              <p className="text-gray-600 mt-2">{decorator.description}</p>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <FiStar className="text-yellow-500" fill="currentColor" />
                  <span className="font-semibold">{decorator.rating}</span>
                  <span className="text-gray-500">({decorator.total_reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMapPin className="text-primary" />
                  <span>{decorator.thana}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiPhone className="text-primary" />
                  <span>{decorator.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {decorator.services?.map(service => (
                <div key={service.id} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-lg">{service.name}</h3>
                  <p className="text-gray-600 text-sm mt-2">{service.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-primary">৳{service.price}</span>
                    {service.discount > 0 && (
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm">{service.discount}% OFF</span>
                    )}
                  </div>
                  <button 
                    onClick={() => navigate('/booking', { state: { decorator, service } })}
                    className="w-full bg-primary text-white py-2 rounded mt-4 hover:bg-opacity-90"
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Portfolio</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {decorator.portfolio?.map(item => (
                <img key={item.id} src={item.image_url} alt={item.title} className="w-full h-48 object-cover rounded-lg" />
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Reviews</h2>
            {decorator.reviews?.map(review => (
              <div key={review.id} className="border-b py-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">{review.name}</span>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <FiStar key={i} className="text-yellow-500" fill="currentColor" size={16} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecoratorProfile;
