import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-muted">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2400&auto=format&fit=crop&q=85"
          alt="Myra Studio Indian Nordic Living Interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-charcoal/30 backdrop-brightness-95" />
      </div>

      {/* Editorial Content */}
      <div className="container-full relative z-10 py-24 sm:py-32 text-center text-warm-cream">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <div className="inline-block border border-warm-cream/30 px-4 py-1.5 backdrop-blur-sm">
            <span className="text-[11px] font-sans font-medium tracking-[0.3em] uppercase text-warm-cream">
              Atelier New Delhi · Curated Editions
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.1] tracking-tight text-warm-cream">
            Crafted for Calm
          </h1>

          <p className="text-sm sm:text-lg text-warm-cream/90 font-light max-w-xl mx-auto leading-relaxed">
            Sculptural lighting, Khurja stoneware, and solid plantation teak furniture shaped with patient Indian craftsmanship for intentional homes.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products?collection=lighting"
              className="w-full sm:w-auto bg-warm-cream text-charcoal hover:bg-warm-taupe transition-all duration-300 font-sans tracking-[0.18em] text-xs uppercase px-8 py-4 font-medium flex items-center justify-center gap-2"
            >
              <span>Explore Lighting</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto border border-warm-cream/60 text-warm-cream hover:bg-warm-cream/10 backdrop-blur-sm transition-all duration-300 font-sans tracking-[0.18em] text-xs uppercase px-8 py-4 font-medium flex items-center justify-center"
            >
              Browse Full Catalog
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
