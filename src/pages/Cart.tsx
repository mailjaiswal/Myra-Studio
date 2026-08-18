import React from 'react';
import { Link } from 'react-router-dom';
import { useCart, FREE_SHIPPING_THRESHOLD } from '../store/useCart';
import { formatPrice } from '../lib/utils';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles, ShieldCheck } from 'lucide-react';

export const Cart: React.FC = () => {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    getSubtotal,
    getShipping,
    getTotal,
    getItemCount,
  } = useCart();

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();
  const itemCount = getItemCount();

  const freeShippingLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center container-narrow text-center py-24 space-y-6">
        <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-foreground">Your Shopping Bag is Empty</h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-md">
          Discover our handcrafted furniture, sculptural lighting, and tactile homeware designed for calm living.
        </p>
        <Link to="/products" className="btn-premium inline-flex items-center gap-2">
          <span>Explore The Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Page Header */}
      <div className="bg-card/40 border-b border-border py-12">
        <div className="container-full">
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
            Review Selection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-foreground mt-1">
            Shopping Bag ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h1>
        </div>
      </div>

      <div className="container-full pt-10">
        {/* Free Shipping Banner */}
        <div className="p-4 bg-secondary/30 border border-border mb-8 max-w-3xl">
          {freeShippingLeft > 0 ? (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  Add <strong className="text-foreground">{formatPrice(freeShippingLeft)}</strong> more to qualify for complimentary pan-India delivery
                </span>
                <span className="font-medium">{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-primary font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Complimentary pan-India delivery unlocked for your order!</span>
            </div>
          )}
        </div>

        {/* Two Column Layout: Item List (Left) & Order Summary (Right) */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Items List (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="divide-y divide-border border-y border-border">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-6 flex flex-col sm:flex-row gap-6">
                  {/* Thumbnail */}
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-full sm:w-32 aspect-[4/5] bg-card/60 shrink-0 overflow-hidden border border-border"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between space-y-4 sm:space-y-0">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start">
                        <Link
                          to={`/product/${product.slug}`}
                          className="font-serif text-xl sm:text-2xl text-foreground hover:text-primary transition-colors"
                        >
                          {product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        {product.collection} · {product.materials.split(',')[0]}
                      </p>
                      <p className="text-base font-serif font-semibold text-foreground pt-1">
                        {formatPrice(product.price)} each
                      </p>
                    </div>

                    {/* Quantity & Item Subtotal */}
                    <div className="flex items-center justify-between pt-4 border-t sm:border-t-0 border-border/60">
                      <div className="flex items-center border border-border bg-background">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1.5 px-3 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-medium min-w-[28px] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1.5 px-3 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-lg font-serif font-bold text-foreground">
                          {formatPrice(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <Link
                to="/products"
                className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground underline transition-colors"
              >
                ← Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-destructive transition-colors"
              >
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* Right: Order Summary Sidebar (Col 4) */}
          <div className="lg:col-span-4 bg-card/50 border border-border p-6 sm:p-8 space-y-6 sticky top-28">
            <h2 className="font-serif text-2xl text-foreground pb-4 border-b border-border">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-serif font-semibold text-base text-foreground">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Pan-India Delivery</span>
                <span className="font-medium text-foreground">{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>GST (18% Included)</span>
                <span className="text-xs font-light">{formatPrice(Math.round(subtotal * 0.18 / 1.18))}</span>
              </div>

              <div className="flex justify-between font-serif text-2xl font-bold text-foreground pt-4 border-t border-border">
                <span>Total Amount</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="w-full btn-premium py-5 flex items-center justify-center gap-2 text-center text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="space-y-2 pt-4 border-t border-border text-[11px] text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>UPI, Cards & NetBanking Secured by Razorpay / PayU</span>
              </div>
              <p>
                All pieces are shipped with Transit Insurance from our Delhi & Jodhpur workshops.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
