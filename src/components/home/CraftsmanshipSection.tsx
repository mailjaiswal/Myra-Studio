import React from 'react';
import { Compass, Hammer, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const CraftsmanshipSection: React.FC = () => {
  const pillars = [
    {
      icon: Compass,
      title: 'Architectural Simplicity',
      description:
        'Clean silhouettes, balanced visual weight, and deliberate negative space inspired by Nordic design and Indian architectural heritage.',
    },
    {
      icon: Hammer,
      title: 'Artisan Guilds of India',
      description:
        'Mouth-blown opal glass, hand-bent brass from Moradabad, and wood-ash stoneware made in small, patient batches.',
    },
    {
      icon: Sparkles,
      title: 'Indigenous Natural Materials',
      description:
        'Unlacquered virgin brass that develops golden patina, FSC-certified plantation teak, and organic handloom flax linen.',
    },
    {
      icon: ShieldCheck,
      title: 'Generational Heirlooms',
      description:
        'Built to outlive trends with traditional mortise joinery, serviceable fixtures, and timeless enduring character.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-card/40 border-t border-border">
      <div className="container-full">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
            Ethos & Materials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            The Pillars of Myra Studio
          </h2>
          <p className="text-sm text-muted-foreground font-light">
            Every object we produce is guided by a commitment to sustainable Indian sourcing, textural honesty, and uncompromising quality.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-background p-8 border border-border flex flex-col space-y-4 text-left hover:border-foreground/30 transition-colors"
              >
                <div className="w-10 h-10 bg-secondary/50 rounded-none flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-foreground font-medium">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
                  {p.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
