import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const PhilosophySection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Large Imagery Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-card">
              <img
                src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1400&auto=format&fit=crop&q=85"
                alt="Myra Studio Indian Contemporary Living"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlapping small thumbnail */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 w-48 aspect-square border-4 border-background shadow-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&fit=crop&q=85"
                alt="Ceramic pottery wheel in studio"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8 lg:pl-6"
          >
            <div className="divider-ornament justify-start mb-6">
              <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary whitespace-nowrap pl-0 pr-4">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-[1.2]">
              We believe the objects in our homes should age with grace, rooted in timeless balance.
            </h2>

            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed font-light">
              <p>
                At Myra Studio, we blend Scandinavian proportion and calm with India’s ancient tradition of master artisanry. We reject mass manufacturing in favor of honest indigenous materials, unhurried craft, and quiet forms.
              </p>
              <p>
                From hand-thrown stoneware kilned in Khurja to hand-bent brass from Moradabad and solid plantation teak joinery from Rajasthan, our pieces are designed to become lifelong heirlooms in your home.
              </p>
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="btn-premium inline-block text-center"
              >
                Read Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
