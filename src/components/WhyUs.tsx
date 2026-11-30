import React from 'react';
import { motion } from 'framer-motion';
import { Compass, CheckSquare, ShoppingCart, Headset, Sparkles } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      title: 'Architectural Hardware Design',
      description: 'Extruded aluminum geometry, matte obsidian finishes, and tactile design tailored to contemporary spaces.',
      icon: Compass,
    },
    {
      title: 'Curated Dual-Product Focus',
      description: 'A focused, strictly curated catalogue of specialized lighting and aerodynamic hardware without clutter.',
      icon: CheckSquare,
    },
    {
      title: 'Transparent Acquisition',
      description: 'Direct pricing, instant WhatsApp concierge ordering, secure checkout, and insured doorstep dispatch.',
      icon: ShoppingCart,
    },
    {
      title: 'Dedicated Concierge',
      description: 'Direct specialist communication via WhatsApp and email to assist with dimensions, ceiling clearances, and tracking.',
      icon: Headset,
    },
  ];

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#EAE6DE]/50 border-t border-[#17191B]/06">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="lux-tag mb-4">
            <Sparkles className="w-3 h-3 text-[#B5A184]" />
            <span>STANDARDS & ASSURANCE</span>
          </div>
          <h2 className="editorial-title text-3xl sm:text-4xl text-[#17191B] tracking-tight mb-4">
            Why <span className="text-[#B5A184]">TRENDOOOX</span>
          </h2>
          <p className="editorial-sub text-base text-[#85898B] font-normal">
            Enjoy The Trend with tactile minimalism, honest physical specifications, and reliable industrial hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-[30px] lux-card-light flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#17191B] mb-2.5">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
