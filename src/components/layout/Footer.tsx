import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { collections } from '../../data/collections';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-charcoal text-warm-cream pt-20 pb-12 border-t border-charcoal">
      <div className="container-full">
        {/* Top Newsletter & Brand Editorial */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-warm-taupe/20">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.2em] uppercase text-warm-cream">
              MYRA STUDIO
            </h2>
            <p className="text-warm-taupe text-sm sm:text-base leading-relaxed max-w-md font-light">
              Crafted for calm. We design and curate sculptural furniture, architectural lighting, and tactile homeware rooted in contemporary minimalism and rich Indian master craftsmanship.
            </p>
            <div className="text-xs text-warm-taupe/80 tracking-widest uppercase">
              New Delhi · Bengaluru · Mumbai · Jaipur
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-4 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-warm-cream">
                The Journal & Private Releases
              </p>
              <p className="text-sm text-warm-taupe font-light">
                Receive our seasonal architectural lookbooks, exclusive studio releases, and stories from our workshops.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-sm text-warm-cream py-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
                  <span>Thank you for subscribing to Myra Studio Journal.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-warm-cream/10 border border-warm-taupe/30 px-4 py-3 text-sm text-warm-cream placeholder:text-warm-taupe/60 focus:outline-none focus:border-warm-cream"
                  />
                  <button
                    type="submit"
                    className="bg-warm-cream text-charcoal px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-warm-taupe transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 text-sm border-b border-warm-taupe/20">
          {/* Col 1 */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-warm-cream">
              Collections
            </h3>
            <ul className="space-y-2.5 text-xs text-warm-taupe font-light">
              {collections.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/products?collection=${c.slug}`}
                    className="hover:text-warm-cream transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="hover:text-warm-cream transition-colors font-medium">
                  All Catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-warm-cream">
              The Atelier
            </h3>
            <ul className="space-y-2.5 text-xs text-warm-taupe font-light">
              <li>
                <Link to="/about" className="hover:text-warm-cream transition-colors">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-warm-cream transition-colors">
                  Indigenous Materials
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-warm-cream transition-colors">
                  Artisan Guilds & Workshops
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-warm-cream transition-colors">
                  Sustainability Ethos
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-warm-cream">
              Client Concierge
            </h3>
            <ul className="space-y-2.5 text-xs text-warm-taupe font-light">
              <li>
                <span className="text-warm-taupe/90">Complimentary Pan-India Delivery</span>
              </li>
              <li>
                <span className="text-warm-taupe/90">15-Day White Glove Returns</span>
              </li>
              <li>
                <span className="text-warm-taupe/90">Architectural & Trade Inquiries</span>
              </li>
              <li>
                <a href="tel:+919810024890" className="hover:text-warm-cream transition-colors flex items-center gap-1.5 pt-1">
                  <Phone className="w-3.5 h-3.5 text-warm-taupe" />
                  <span>+91 98100 24890</span>
                </a>
              </li>
              <li>
                <a href="mailto:concierge@myrastudio.in" className="hover:text-warm-cream transition-colors flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-warm-taupe" />
                  <span>concierge@myrastudio.in</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Indian Studios */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-warm-cream">
              Flagship Studios
            </h3>
            <div className="space-y-3 text-xs text-warm-taupe font-light">
              <div>
                <p className="font-medium text-warm-cream">New Delhi Flagship</p>
                <p className="text-[11px]">One Style Mile, Kalka Das Marg, Mehrauli, New Delhi 110030</p>
              </div>
              <div>
                <p className="font-medium text-warm-cream">Bengaluru Studio</p>
                <p className="text-[11px]">100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038</p>
              </div>
              <div>
                <p className="font-medium text-warm-cream">Visiting Hours</p>
                <p className="text-[11px]">Tue – Sun: 11:00 AM – 7:30 PM (Mondays Closed)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-taupe/60">
          <p>© {new Date().getFullYear()} Myra Studio Design Private Limited. All rights reserved. GSTIN: 07AAACM9281Q1Z6</p>
          <div className="flex gap-6 text-[11px]">
            <span>Privacy Policy</span>
            <span>Terms of Sale</span>
            <span>GST Invoicing</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
