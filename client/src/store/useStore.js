import { create } from 'zustand';

export const useStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  location: { thana: 'Mirpur', lat: 23.8103, lng: 90.4125 },
  cart: [],
  
  setUser: (user, token) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    set({ user, token });
  },
  
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },
  
  setLocation: (location) => set({ location }),
  
  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
  
  removeFromCart: (id) => set((state) => ({ 
    cart: state.cart.filter(item => item.id !== id) 
  })),
  
  clearCart: () => set({ cart: [] })
}));
