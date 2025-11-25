import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../services/api';
import { useStore } from '../store/useStore';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'customer' });
  const navigate = useNavigate();
  const { setUser } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await auth.register(form);
      setUser(res.data.user, res.data.token);
      navigate(form.role === 'decorator' ? '/decorator-dashboard' : '/');
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="w-full border rounded px-4 py-2 mb-4"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded px-4 py-2 mb-4"
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded px-4 py-2 mb-4"
            value={form.password}
            onChange={(e) => setForm({...form, password: e.target.value})}
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full border rounded px-4 py-2 mb-4"
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value})}
          />
          <select
            className="w-full border rounded px-4 py-2 mb-6"
            value={form.role}
            onChange={(e) => setForm({...form, role: e.target.value})}
          >
            <option value="customer">Customer</option>
            <option value="decorator">Decorator</option>
          </select>
          <button type="submit" className="w-full bg-primary text-white py-3 rounded hover:bg-opacity-90">
            Register
          </button>
        </form>
        <p className="text-center mt-4">
          Already have an account? <Link to="/login" className="text-primary">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
