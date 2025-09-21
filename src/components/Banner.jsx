// src/components/Banner.jsx
import React from 'react';

export const Banner = () => {
  const bannerImageUrl = "https://images.unsplash.com/photo-1590582798383-a55986884a7e?q=80&w=2070&auto=format&fit=crop"; // รูปธงชาติ

  return (
    <div className="relative bg-gray-800 h-80">
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        src={bannerImageUrl}
        alt="Banner"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          พรรคพัฒนาชาติ
        </h1>
        <p className="mt-6 text-xl text-gray-300 max-w-3xl">
          มุ่งมั่นพัฒนาประชาธิปไตย โปร่งใส และยั่งยืน เพื่ออนาคตของคนไทยทุกคน
        </p>
      </div>
    </div>
  );
};