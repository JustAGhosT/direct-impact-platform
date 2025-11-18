import { describe, it, expect, beforeEach } from 'vitest';
import useCartStore from '../stores/cartStore';

describe('cartStore', () => {
  beforeEach(() => {
    // Reset the store before each test
    useCartStore.getState().clearCart();
  });

  it('starts with an empty cart', () => {
    const { items } = useCartStore.getState();
    expect(items).toEqual([]);
  });

  it('adds items to cart', () => {
    const { addToCart, items } = useCartStore.getState();
    const testItem = { id: '1', name: 'Test Product', price: 10 };
    
    addToCart(testItem);
    
    const updatedItems = useCartStore.getState().items;
    expect(updatedItems).toHaveLength(1);
    expect(updatedItems[0]).toMatchObject(testItem);
  });

  it('removes items from cart', () => {
    const { addToCart, removeFromCart } = useCartStore.getState();
    const testItem = { id: '1', name: 'Test Product', price: 10 };
    
    addToCart(testItem);
    removeFromCart('1');
    
    const items = useCartStore.getState().items;
    expect(items).toHaveLength(0);
  });

  it('clears all items from cart', () => {
    const { addToCart, clearCart } = useCartStore.getState();
    
    addToCart({ id: '1', name: 'Product 1', price: 10 });
    addToCart({ id: '2', name: 'Product 2', price: 20 });
    
    expect(useCartStore.getState().items).toHaveLength(2);
    
    clearCart();
    
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
