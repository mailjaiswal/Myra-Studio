import React from 'react';
import { Hero } from '../components/home/Hero';
import { CollectionGrid } from '../components/home/CollectionGrid';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { CraftsmanshipSection } from '../components/home/CraftsmanshipSection';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Index: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* Hero */}
      <Hero />

      {/* Curated Collection Categories */}
      <CollectionGrid />

      {/* Featured Products Tabs & Grid */}
      <FeaturedProducts />

      {/* Brand Philosophy Section */}
      <PhilosophySection />

      {/* Craftsmanship & Materials Pillars */}
      <CraftsmanshipSection />

      {/* Editorial Quote Banner */}
      <section className="py-24 bg-secondary/30 border-t border-border text-center">
        <div className="container-narrow space-y-6">
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
            The Nordic Philosophy
          </span>
          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl text-foreground font-normal leading-snug">
            "Simplicity is not about having less. It is about creating room for what truly matters."
          </blockquote>
          <div className="pt-4">
            <Link
              to="/products"
              className="btn-premium inline-flex items-center gap-2"
            >
              <span>Explore Myra Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
