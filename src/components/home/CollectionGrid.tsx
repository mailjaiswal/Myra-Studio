import React from 'react';
import { Link } from 'react-router-dom';
import { collections } from '../../data/collections';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const CollectionGrid: React.FC = () => {
  const featuredCollections = collections.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-border">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
              Curated Worlds
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/products"
            className="mt-4 md:mt-0 text-xs font-semibold tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-Item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredCollections.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <Link
                to={`/products?collection=${col.slug}`}
                className="relative aspect-[4/5] overflow-hidden bg-card/80 block mb-4"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/20 transition-colors" />
                <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4 text-foreground" />
                </div>
              </Link>

              <div className="space-y-1">
                <h3 className="font-serif text-xl sm:text-2xl text-foreground group-hover:text-primary transition-colors">
                  <Link to={`/products?collection=${col.slug}`}>
                    {col.name}
                  </Link>
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {col.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
