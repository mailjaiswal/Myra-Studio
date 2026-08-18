import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../store/useCart';
import { formatPrice } from '../lib/utils';
import {
  CheckCircle2,
  Lock,
  ArrowRight,
  Truck,
  CreditCard,
  ShoppingBag,
  Sparkles,
  Smartphone,
  Building2,
  ReceiptText,
} from 'lucide-react';

const INDIAN_STATES = [
  'Delhi',
  'Maharashtra',
  'Karnataka',
  'Tamil Nadu',
  'Telangana',
  'Haryana',
  'Uttar Pradesh',
  'Rajasthan',
  'Gujarat',
  'West Bengal',
  'Kerala',
  'Goa',
  'Punjab',
  'Chandigarh',
  'Madhya Pradesh',
  'Andhra Pradesh',
  'Uttarakhand',
  'Himachal Pradesh',
  'Assam',
  'Jammu & Kashmir',
];

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, getShipping, getTotal, clearCart } = useCart();

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: 'Delhi',
    postalCode: '',
    country: 'India',
    gstin: '',
    paymentMethod: 'upi',
    upiId: '',
    cardNumber: '4532 •••• •••• 8890',
    cardExpiry: '08/29',
    cardCvc: '•••',
    cardName: 'Ananya Sharma',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate order placement
    setTimeout(() => {
      const generatedId = `MYRA-IN-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNumber(generatedId);
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 1500);
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center container-narrow text-center py-24 space-y-4">
        <ShoppingBag className="w-12 h-12 text-muted-foreground/40" />
        <h1 className="font-serif text-3xl text-foreground">No Items in Checkout</h1>
        <p className="text-muted-foreground text-sm">
          Please add items to your shopping bag before proceeding to checkout.
        </p>
        <Link to="/products" className="btn-premium">
          Browse Catalog
        </Link>
      </div>
    );
  }

  // Order Confirmation Success View
  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background py-20">
        <div className="container-narrow text-center space-y-8 bg-card/40 border border-border p-8 sm:p-16">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
              Order Confirmed
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground">
              Dhanyawaad! Thank you for your order.
            </h1>
            <p className="text-sm text-muted-foreground font-light max-w-md mx-auto">
              We have received your order. Our master artisans in Delhi & Jodhpur have begun preparing your pieces with white-glove transit packaging.
            </p>
          </div>

          <div className="p-6 bg-background border border-border text-left max-w-md mx-auto space-y-4 text-xs">
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Order Reference:</span>
              <strong className="text-foreground tracking-widest font-mono text-sm">{orderNumber}</strong>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Confirmation Notification:</span>
              <span className="text-foreground">{formData.email || 'customer@example.com'} & {formData.phone || '+91 98100 24890'}</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Delivery Destination:</span>
              <span className="text-foreground font-medium">{formData.city || 'New Delhi'}, {formData.state} - {formData.postalCode || '110001'}</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Estimated Atelier Dispatch:</span>
              <span className="text-foreground">2–4 business days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Paid (Incl. GST):</span>
              <span className="font-serif text-sm font-medium text-foreground">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/" className="btn-premium w-full sm:w-auto">
              Return to Home
            </Link>
            <Link to="/products" className="btn-outline-premium w-full sm:w-auto">
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Checkout Header */}
      <div className="bg-card/40 border-b border-border py-8">
        <div className="container-full flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl tracking-[0.25em] uppercase text-foreground">
            MYRA STUDIO
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="w-3.5 h-3.5 text-primary" />
            <span>Secure 256-bit Encrypted Checkout</span>
          </div>
        </div>
      </div>

      <div className="container-full pt-10">
        <form onSubmit={handleSubmitOrder}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Form Fields (Col 7) */}
            <div className="lg:col-span-7 space-y-10">
              {/* 1. Contact Information */}
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <h2 className="font-serif text-2xl text-foreground">1. Contact Information</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      Email Address (For Tax Invoice & Tracking)
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="ananya.sharma@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      Mobile Number (+91)
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-4 border border-r-0 border-border bg-muted/40 text-sm text-muted-foreground font-medium">
                        +91
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        maxLength={10}
                        placeholder="98100 24890"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <h2 className="font-serif text-2xl text-foreground">2. Delivery Address in India</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      placeholder="Ananya"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      placeholder="Sharma"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      Flat / House No., Apartment / Building Name
                    </label>
                    <input
                      type="text"
                      name="apartment"
                      required
                      placeholder="Flat 402, The Camellias, Golf Course Road"
                      value={formData.apartment}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      Street Address, Area & Landmark
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      placeholder="Sector 42, Near Horizon Center"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      City / Town
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="Gurugram / New Delhi"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      State / Union Territory
                    </label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground cursor-pointer"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      6-Digit PIN Code
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      maxLength={6}
                      placeholder="122002"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                      Country
                    </label>
                    <input
                      type="text"
                      disabled
                      value="India"
                      className="w-full bg-muted/40 border border-border px-4 py-3 text-sm text-foreground/80 cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Optional GSTIN */}
                <div className="pt-2">
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                    GSTIN for Business Tax Credit (Optional)
                  </label>
                  <input
                    type="text"
                    name="gstin"
                    placeholder="e.g. 07AAAAA0000A1Z5"
                    value={formData.gstin}
                    onChange={handleChange}
                    className="w-full bg-background border border-border px-4 py-3 text-sm uppercase focus:outline-none focus:border-foreground"
                  />
                </div>
              </div>

              {/* 3. Delivery Method */}
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <h2 className="font-serif text-2xl text-foreground">3. Shipping & Handling</h2>
                </div>
                <div className="space-y-3">
                  <div className="p-4 border border-border bg-card/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {shipping === 0 ? 'Complimentary Insured White-Glove Courier' : 'Standard Insured Courier Delivery'}
                        </p>
                        <p className="text-xs text-muted-foreground">3–5 business days · Zero-breakage transit guarantee across India</p>
                      </div>
                    </div>
                    <span className="text-sm font-serif font-medium">
                      {shipping === 0 ? 'Free' : formatPrice(shipping)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4. Payment Method */}
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <h2 className="font-serif text-2xl text-foreground">4. Payment (Indian Gateways)</h2>
                </div>

                {/* Payment Selector Tabs */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                    className={`p-3 border text-xs uppercase tracking-wider font-medium transition-colors flex flex-col items-center gap-1.5 ${
                      formData.paymentMethod === 'upi'
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    className={`p-3 border text-xs uppercase tracking-wider font-medium transition-colors flex flex-col items-center gap-1.5 ${
                      formData.paymentMethod === 'card'
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Cards</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'netbanking' })}
                    className={`p-3 border text-xs uppercase tracking-wider font-medium transition-colors flex flex-col items-center gap-1.5 ${
                      formData.paymentMethod === 'netbanking'
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Net Banking</span>
                  </button>
                </div>

                {/* UPI Mode */}
                {formData.paymentMethod === 'upi' && (
                  <div className="p-6 bg-card/20 border border-border space-y-4">
                    <p className="text-xs text-muted-foreground">
                      Pay via Google Pay, PhonePe, Paytm, BHIM, CRED or any UPI App.
                    </p>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                        Enter UPI ID / VPA
                      </label>
                      <input
                        type="text"
                        name="upiId"
                        placeholder="ananya@oksbi / username@upi"
                        value={formData.upiId}
                        onChange={handleChange}
                        className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                      />
                    </div>
                  </div>
                )}

                {/* Card Mode */}
                {formData.paymentMethod === 'card' && (
                  <div className="space-y-4 bg-card/20 p-6 border border-border">
                    <p className="text-xs text-muted-foreground">
                      Supports RuPay, Visa, MasterCard, and American Express.
                    </p>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                        Card Number
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        />
                        <CreditCard className="w-5 h-5 text-muted-foreground absolute right-3 top-3.5" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                          Expiration (MM/YY)
                        </label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">
                          CVV / CVC
                        </label>
                        <input
                          type="text"
                          name="cardCvc"
                          value={formData.cardCvc}
                          onChange={handleChange}
                          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* NetBanking Mode */}
                {formData.paymentMethod === 'netbanking' && (
                  <div className="p-6 bg-card/20 border border-border space-y-3">
                    <p className="text-xs text-muted-foreground">
                      Select your Indian bank to proceed to secure net banking gateway:
                    </p>
                    <select className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground cursor-pointer">
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>State Bank of India (SBI)</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                      <option>Other Indian Banks</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full btn-premium py-5 text-sm flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <span>Confirming Atelier Order...</span>
                  ) : (
                    <>
                      <span>Pay & Complete Order · {formatPrice(total)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Order Summary Sidebar (Col 5) */}
            <div className="lg:col-span-5 bg-card/50 border border-border p-6 sm:p-8 space-y-6 sticky top-28">
              <h2 className="font-serif text-2xl text-foreground pb-4 border-b border-border">
                Order Review ({items.length})
              </h2>

              {/* Items List */}
              <div className="divide-y divide-border max-h-72 overflow-y-auto pr-2">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-3 flex items-center gap-4">
                    <div className="w-14 h-16 bg-muted/40 shrink-0 overflow-hidden border border-border">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground truncate">{product.name}</p>
                      <p className="text-[11px] text-muted-foreground">Qty: {quantity}</p>
                    </div>
                    <span className="text-sm font-serif font-semibold text-foreground">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Summary Calculations */}
              <div className="space-y-3 pt-4 border-t border-border text-xs sm:text-sm">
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
                  <span className="text-xs">{formatPrice(Math.round(subtotal * 0.18 / 1.18))}</span>
                </div>
                <div className="flex justify-between font-serif text-2xl font-bold text-foreground pt-4 border-t border-border">
                  <span>Total Amount</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
