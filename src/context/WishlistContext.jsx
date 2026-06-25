import { createContext, useContext, useReducer, useEffect } from 'react';

const WishlistContext = createContext(null);

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'ADD': return { items: [...state.items, action.payload] };
    case 'REMOVE': return { items: state.items.filter(i => i.id !== action.payload) };
    case 'TOGGLE':
      return state.items.find(i => i.id === action.payload.id)
        ? { items: state.items.filter(i => i.id !== action.payload.id) }
        : { items: [...state.items, action.payload] };
    default: return state;
  }
};

export function WishlistProvider({ children }) {
  const saved = (() => { try { return JSON.parse(localStorage.getItem('wishlist')); } catch { return null; } })();
  const [state, dispatch] = useReducer(wishlistReducer, saved || { items: [] });

  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(state)); }, [state]);

  const isWishlisted = (id) => state.items.some(i => i.id === id);
  const toggle = (product) => dispatch({ type: 'TOGGLE', payload: product });
  const remove = (id) => dispatch({ type: 'REMOVE', payload: id });

  return (
    <WishlistContext.Provider value={{ items: state.items, isWishlisted, toggle, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
