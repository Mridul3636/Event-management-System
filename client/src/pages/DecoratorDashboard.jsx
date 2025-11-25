import React, { useState, useEffect } from 'react';
import { decorators, services, orders } from '../services/api';
import { useStore } from '../store/useStore';

const DecoratorDashboard = () => {
  const [profile, setProfile] = useState({ company_name: '', description: '', logo_url: '', cover_url: '', thana: '' });
  const [service, setService] = useState({ name: '', category: '', price: '', discount: '', description: '', image_url: '' });
  const [myOrders, setMyOrders] = useState([]);
  const { user } = useStore();

  useEffect(() => {
    orders.getDecoratorOrders().then(res => setMyOrders(res.data));
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await decorators.update(profile);
      alert('Profile updated');
    } catch (err) {
      alert('Update failed');
    }
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      await services.add(service);
      alert('Service added');
      setService({ name: '', category: '', price: '', discount: '', description: '', image_url: '' });
    } catch (err) {
      alert('Failed to add service');
    }
  };

  const handleNIDVerify = async () => {
    const nid_url = prompt('Enter NID image URL:');
    if (nid_url) {
      try {
        await decorators.verifyNID({ nid_url });
        alert('NID submitted for verification');
      } catch (err) {
        alert('Verification failed');
      }
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Decorator Dashboard</h1>

        {/* NID Verification */}
        <div className="bg-yellow-100 p-4 rounded-lg mb-6">
          <p className="font-semibold">⚠️ Verify your NID to activate your profile</p>
          <button onClick={handleNIDVerify} className="bg-primary text-white px-4 py-2 rounded mt-2">
            Upload NID
          </button>
        </div>

        {/* Profile Update */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-bold mb-4">Update Profile</h2>
          <form onSubmit={handleProfileUpdate} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Company Name"
              className="border rounded px-4 py-2"
              value={profile.company_name}
              onChange={(e) => setProfile({...profile, company_name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Thana"
              className="border rounded px-4 py-2"
              value={profile.thana}
              onChange={(e) => setProfile({...profile, thana: e.target.value})}
            />
            <input
              type="text"
              placeholder="Logo URL"
              className="border rounded px-4 py-2"
              value={profile.logo_url}
              onChange={(e) => setProfile({...profile, logo_url: e.target.value})}
            />
            <input
              type="text"
              placeholder="Cover URL"
              className="border rounded px-4 py-2"
              value={profile.cover_url}
              onChange={(e) => setProfile({...profile, cover_url: e.target.value})}
            />
            <textarea
              placeholder="Description"
              className="border rounded px-4 py-2 col-span-2"
              value={profile.description}
              onChange={(e) => setProfile({...profile, description: e.target.value})}
            />
            <button type="submit" className="bg-primary text-white py-2 rounded col-span-2">
              Update Profile
            </button>
          </form>
        </div>

        {/* Add Service */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-bold mb-4">Add Service</h2>
          <form onSubmit={handleAddService} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Service Name"
              className="border rounded px-4 py-2"
              value={service.name}
              onChange={(e) => setService({...service, name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Category"
              className="border rounded px-4 py-2"
              value={service.category}
              onChange={(e) => setService({...service, category: e.target.value})}
            />
            <input
              type="number"
              placeholder="Price"
              className="border rounded px-4 py-2"
              value={service.price}
              onChange={(e) => setService({...service, price: e.target.value})}
            />
            <input
              type="number"
              placeholder="Discount %"
              className="border rounded px-4 py-2"
              value={service.discount}
              onChange={(e) => setService({...service, discount: e.target.value})}
            />
            <input
              type="text"
              placeholder="Image URL"
              className="border rounded px-4 py-2"
              value={service.image_url}
              onChange={(e) => setService({...service, image_url: e.target.value})}
            />
            <textarea
              placeholder="Description"
              className="border rounded px-4 py-2"
              value={service.description}
              onChange={(e) => setService({...service, description: e.target.value})}
            />
            <button type="submit" className="bg-primary text-white py-2 rounded col-span-2">
              Add Service
            </button>
          </form>
        </div>

        {/* Orders */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Orders</h2>
          <div className="space-y-4">
            {myOrders.map(order => (
              <div key={order.id} className="border p-4 rounded">
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold">{order.customer_name}</p>
                    <p className="text-sm text-gray-600">{order.service_name}</p>
                    <p className="text-sm">Event Date: {order.event_date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">৳{order.total_amount}</p>
                    <span className={`text-sm px-2 py-1 rounded ${order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecoratorDashboard;
