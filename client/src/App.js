import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Decorators from './pages/Decorators';
import DecoratorProfile from './pages/DecoratorProfile';
import Shop from './pages/Shop';
import Login from './pages/Login';
import Register from './pages/Register';
import DecoratorDashboard from './pages/DecoratorDashboard';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/decorators" element={<Decorators />} />
        <Route path="/decorator/:id" element={<DecoratorProfile />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/decorator-dashboard" element={<DecoratorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
