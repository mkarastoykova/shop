import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const exists = state.items.find(
        i => i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor
      );
      if (exists) {
        return { ...state, items: state.items.map(i =>
          i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )};
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor)) };
    case 'UPDATE_QUANTITY':
      return { ...state, items: state.items.map(i =>
        i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor
          ? { ...i, quantity: Math.max(1, action.payload.quantity) }
          : i
      )};
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload };
    case 'REMOVE_COUPON':
      return { ...state, coupon: null };
    default:
      return state;
  }
};

const coupons = {
  SLAY: 25, GENIUS: 20, SPRING10: 10, FASHION15: 15,
  WELCOME20: 20, SUMMER30: 30, EXTRA5: 5, VIP40: 40, KIDS15: 15, BEAUTY25: 25,
};

export function CartProvider({ children }) {
  const saved = (() => { try { return JSON.parse(localStorage.getItem('cart')); } catch { return null; } })();
  const [state, dispatch] = useReducer(cartReducer, saved || { items: [], coupon: null });

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(state)); }, [state]);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discountAmount = state.coupon && coupons[state.coupon.toUpperCase()]
    ? (subtotal * coupons[state.coupon.toUpperCase()]) / 100 : 0;
  const total = subtotal - discountAmount;

  const addToCart = (product, selectedSize, selectedColor) => dispatch({ type: 'ADD_TO_CART', payload: { ...product, selectedSize, selectedColor } });
  const removeFromCart = (id, selectedSize, selectedColor) => dispatch({ type: 'REMOVE_FROM_CART', payload: { id, selectedSize, selectedColor } });
  const updateQuantity = (id, selectedSize, selectedColor, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, selectedSize, selectedColor, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const applyCoupon = (code) => {
    if (coupons[code.toUpperCase()]) { dispatch({ type: 'APPLY_COUPON', payload: code.toUpperCase() }); return true; }
    return false;
  };
  const removeCoupon = () => dispatch({ type: 'REMOVE_COUPON' });

  return (
    <CartContext.Provider value={{ items: state.items, coupon: state.coupon, itemCount, subtotal, discountAmount, total, addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
