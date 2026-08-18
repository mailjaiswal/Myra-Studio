import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Hammer, Heart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Hero Banner */}
      <section className="relative py-24 md:py-36 bg-card/50 border-b border-border overflow-hidden">
        <div className="container-full">
          <div className="max-w-3xl space-y-6">
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
              The Myra Studio Story
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground font-normal leading-[1.15]">
              Formed by hand. Guided by quiet Scandinavian balance & Indian craft.
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg font-light leading-relaxed">
              Founded in New Delhi, Myra Studio creates enduring furniture, sculptural lighting, and tactile homeware designed to bring calm and tactile harmony to contemporary Indian homes.
            </p>
          </div>
        </div>
      </section>

      {/* Origin Story Grid */}
      <section className="py-20 md:py-28 container-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
              Our Origin
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              A dialogue between Nordic stillness and Indian master craft.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
              <p>
                Myra Studio began as an architectural exploration between industrial designers and traditional craft guilds in New Delhi, Rajasthan, and Uttar Pradesh. We asked a simple question: what happens when pure Scandinavian minimalism is realized through India's thousand-year-old traditions of stone carving, pottery, and brasswork?
              </p>
              <p>
                Today, our studio collaborates with generational workshops across Khurja, Moradabad, Jodhpur, and Kashmir. Every creation celebrates raw, honest materials—sustainably harvested plantation teak, indigenous stoneware fired with wood ash, handloom flax linen, and virgin brass that develops an heirloom patina over time.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] bg-muted overflow-hidden border border-border">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&auto=format&fit=crop&q=85"
                alt="Myra Studio master carpenter in workshop"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values & Principles */}
      <section className="py-20 bg-card/30 border-y border-border">
        <div className="container-full">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
              Core Pillars
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              How We Design & Build
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background p-8 border border-border space-y-4">
              <div className="w-10 h-10 bg-secondary/50 flex items-center justify-center text-primary">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">100% Honest Sourcing</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
                We work exclusively with FSC-certified reclaimed teak, natural stone from Rajasthan, and organic GOTS handloom textiles. Zero synthetic varnishes.
              </p>
            </div>

            <div className="bg-background p-8 border border-border space-y-4">
              <div className="w-10 h-10 bg-secondary/50 flex items-center justify-center text-primary">
                <Hammer className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">Generational Guilds</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
                Our ceramicists throw on traditional wheels in Khurja, and our metalsmiths in Moradabad hand-bend each brass fixture one at a time.
              </p>
            </div>

            <div className="bg-background p-8 border border-border space-y-4">
              <div className="w-10 h-10 bg-secondary/50 flex items-center justify-center text-primary">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">Quiet Proportion</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
                Every dimension is refined to eliminate visual noise. The beauty emerges from subtle organic textures, stone veining, and ambient warm light.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Studios */}
      <section className="py-20 container-full">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
            Visit Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            Our Studios & Experience Centers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card/40 p-8 border border-border space-y-3">
            <h3 className="font-serif text-2xl text-foreground">New Delhi Flagship</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              One Style Mile, Kalka Das Marg, Mehrauli<br />
              New Delhi 110030<br />
              <strong className="text-foreground font-medium">Contact:</strong> +91 98100 24890
            </p>
          </div>

          <div className="bg-card/40 p-8 border border-border space-y-3">
            <h3 className="font-serif text-2xl text-foreground">Bengaluru Atelier</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              100 Feet Road, HAL 2nd Stage, Indiranagar<br />
              Bengaluru, Karnataka 560038<br />
              <strong className="text-foreground font-medium">Contact:</strong> +91 80 4123 8900
            </p>
          </div>
        </div>
      </section>

      {/* Atelier Visit Call to Action */}
      <section className="py-20 bg-secondary/30 border-t border-border text-center">
        <div className="container-narrow space-y-6">
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
            Join Our World
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            Discover pieces designed to live with you for generations.
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Explore our lighting, ceramics, and furniture collections crafted at the intersection of architecture and slow living.
          </p>
          <div className="pt-4">
            <Link to="/products" className="btn-premium inline-flex items-center gap-2">
              <span>Explore The Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
