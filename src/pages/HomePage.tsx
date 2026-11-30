import React from 'react';
import { CinematicHeroShowcase } from '../components/showcase/CinematicHeroShowcase';
import { ScrollStoryline } from '../components/showcase/ScrollStoryline';
import { BrandStory } from '../components/BrandStory';
import { WhyUs } from '../components/WhyUs';
import type { ProductId } from '../config/products';

export const HomePage: React.FC = () => {
  const activeProduct: ProductId = 'fan';

  return (
    <div className="w-full flex flex-col bg-[#F3F1EB] min-h-screen text-[#17191B] selection:bg-[#B5A184] selection:text-[#17191B]">
      {/* 1. Cinematic 3D Opening Stage & Interactive Hero */}
      <CinematicHeroShowcase />

      {/* 2. Scroll-Based Product Storytelling (Alternating Environments) */}
      <ScrollStoryline activeProduct={activeProduct} />

      {/* 3. Brand Architecture & Heritage (Warm Ivory) */}
      <BrandStory />

      {/* 4. Engineering Standards & Assurance (Soft Ivory & Light Grey) */}
      <WhyUs />
    </div>
  );
};
