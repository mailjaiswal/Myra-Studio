import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart, FREE_SHIPPING_THRESHOLD } from '../../store/useCart';
import { formatPrice } from '../../lib/utils';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    getSubtotal,
    getShipping,
    getTotal,
    getItemCount,
  } = useCart();

  if (!isCartOpen) return null;

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();
  const itemCount = getItemCount();
  const freeShippingLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-background border-l border-border shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="font-serif text-2xl tracking-tight">Shopping Bag</h2>
              <span className="text-xs text-muted-foreground ml-1">({itemCount})</span>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3 bg-secondary/30 border-b border-border">
            {freeShippingLeft > 0 ? (
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground flex items-center justify-between">
                  <span>Add <strong className="text-foreground">{formatPrice(freeShippingLeft)}</strong> for complimentary pan-India delivery</span>
                  <span className="font-medium">{Math.round(freeShippingProgress)}%</span>
                </p>
                <div className="w-full h-1 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
                <Sparkles className="w-4 h-4" />
                <span>You've unlocked complimentary pan-India delivery!</span>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-border">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-12 h-12 text-muted-foreground/40 mb-4" />
                <p className="font-serif text-xl mb-2">Your bag is empty</p>
                <p className="text-sm text-muted-foreground max-w-xs mb-6">
                  Explore our curated collections of artisanal lighting, handcrafted stoneware, and solid wood furniture.
                </p>
                <Link
                  to="/products"
                  onClick={closeCart}
                  className="btn-outline-premium"
                >
                  Explore Catalog
                </Link>
              </div>
            ) : (
              items.map(({ product, quantity }) => (
                <div key={product.id} className="py-4 flex gap-4">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="w-20 h-24 bg-muted/40 shrink-0 overflow-hidden"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="font-medium text-sm text-foreground hover:underline line-clamp-1"
                        >
                          {product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors ml-2 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground capitalize mt-0.5">
                        {product.collection}
                      </p>
                      <p className="text-base font-serif font-semibold text-foreground mt-1">{formatPrice(product.price)}</p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1 px-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-medium min-w-[24px] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1 px-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-base font-serif font-bold text-foreground">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with Summary */}
          {items.length > 0 && (
            <div className="px-6 py-5 border-t border-border bg-card/40 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-serif font-semibold text-base text-foreground">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pan-India Delivery</span>
                  <span className="font-medium">{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-serif text-xl font-bold text-foreground pt-2 border-t border-border">
                  <span>Total (Incl. 18% GST)</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="btn-outline-premium text-center flex items-center justify-center"
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="btn-premium text-center flex items-center justify-center gap-2"
                >
                  Checkout
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-[10px] text-center text-muted-foreground">
                All prices inclusive of GST · 15-day white glove returns
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
