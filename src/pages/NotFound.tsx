import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center container-narrow text-center py-24 space-y-6">
      <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground">
        <Compass className="w-8 h-8" />
      </div>
      <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
        Page Not Found · 404
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl text-foreground">
        Lost in the Nordic Stillness
      </h1>
      <p className="text-muted-foreground text-sm sm:text-base max-w-md">
        The page you are looking for might have moved, been renamed, or is temporarily unavailable.
      </p>
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link to="/" className="btn-premium inline-flex items-center gap-2">
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/products" className="btn-outline-premium">
          Browse Catalog
        </Link>
      </div>
    </div>
  );
};
