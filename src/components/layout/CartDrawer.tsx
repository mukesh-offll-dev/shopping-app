import React from 'react';
import { Product, ProductCard } from '../ui/ProductCard';
import { Button } from '../ui/Button';
import { AiSuggestionBox } from '../ui/AiSuggestionBox';

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  cartItems: { product: Product; quantity: number }[];
  recommendations: Product[];
  onAddRecommendation: (product: Product) => void;
  onRemoveItem: (productId: string) => void;
};

export function CartDrawer({ isOpen, onClose, cartItems, recommendations, onAddRecommendation, onRemoveItem }: CartDrawerProps) {
  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-on-surface/20 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      
      <div className={`fixed inset-y-0 right-0 w-full md:w-[480px] bg-surface shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between border-b border-outline-variant/30">
          <h2 className="font-manrope text-2xl font-bold text-on-surface">Your Cart</h2>
          <button onClick={onClose} className="p-2 text-on-surface-variant hover:text-on-surface bg-surface-container-highest rounded-full transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-on-surface-variant space-y-4">
              <svg className="w-16 h-16 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              <p className="font-inter">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                {cartItems.map(item => (
                  <div key={item.product.id} className="flex gap-4 p-4 bg-surface-container-lowest rounded-2xl shadow-sm">
                    <div className="w-20 h-20 bg-surface-variant rounded-xl flex items-center justify-center flex-shrink-0">
                       <span className="opacity-50 text-sm">img</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-manrope font-bold text-on-surface line-clamp-1">{item.product.name}</h4>
                      <p className="font-inter text-sm text-on-surface-variant mb-2">{item.product.weight}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-inter font-semibold text-primary">${item.product.price.toFixed(2)}</span>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="font-bold">x{item.quantity}</span>
                          <button onClick={() => onRemoveItem(item.product.id)} className="text-error ml-2 text-xs uppercase tracking-wide font-bold hover:underline">Remove</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {recommendations.length > 0 && (
                <div className="pt-4 border-t border-outline-variant/30">
                  <AiSuggestionBox message="People who bought these items also added the following to complete their recipe." />
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {recommendations.slice(0, 2).map(rec => (
                      <ProductCard key={rec.id} product={rec} onAdd={onAddRecommendation} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 bg-surface-container-low border-t border-outline-variant/30">
            <div className="flex justify-between items-center mb-6">
              <span className="font-inter text-on-surface-variant">Subtotal</span>
              <span className="font-manrope text-2xl font-bold text-on-surface">${total.toFixed(2)}</span>
            </div>
            <Button fullWidth onClick={() => alert("Checkout not in demo")}>Proceed to Checkout</Button>
          </div>
        )}
      </div>
    </>
  );
}
