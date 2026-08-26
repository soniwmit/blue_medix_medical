import React, { useState } from 'react';
import {
  X,
  ZoomIn,
  Filter,
  Camera,
  MapPin,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { GALLERY_DATA, GALLERY_CATEGORIES, GalleryItem } from '../data/galleryData';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSEO } from '../hooks/useSEO';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  useSEO({
    title: "Store Photos & Facility Gallery | Blue Medix Patna",
    description: "View photos of Blue Medix Medical Store in Marufganj, Patna. Medicine dispensing racks, pharmaceutical refrigeration, diagnostic counters, and storefront.",
    keywords: "Blue Medix photos, medical shop gallery Patna, pharmacy images Marufganj, medicine store Patna photos",
    canonicalPath: "/gallery",
    schema: {
      "@context": "https://schema.org",
      "@type": "ImageGallery",
      "name": "Blue Medix Medical Store Photo Gallery",
      "description": "Photographs of pharmacy premises, inventory shelves, and diagnostic counters in Patna, Bihar."
    }
  });

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  const handleNext = () => {
    if (!activeLightboxItem) return;
    const currentIndex = filteredItems.findIndex((it) => it.id === activeLightboxItem.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setActiveLightboxItem(filteredItems[nextIndex]);
  };

  const handlePrev = () => {
    if (!activeLightboxItem) return;
    const currentIndex = filteredItems.findIndex((it) => it.id === activeLightboxItem.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveLightboxItem(filteredItems[prevIndex]);
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      <Breadcrumbs items={[{ name: "Store Gallery" }]} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/20 text-white relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A1A1A] border border-white/20 text-white/80 text-[10px] font-mono uppercase tracking-[0.2em]">
              <Camera className="w-3 h-3 text-white" /> VISUAL PHARMACEUTICAL ARCHIVE
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase font-sans">
              Store &amp; Facility Gallery
            </h1>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Take a visual tour inside our Marufganj medical store: cleanly organized pharmaceutical racks, precision cold-chain refrigerators, surgical sections, and customer consultation counters.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Filter & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 border uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#141414] text-white/70 border-white/15 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxItem(item)}
              className="group relative bg-[#141414] border border-white/15 hover:border-white/40 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-black p-1">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <div className="px-3 py-1.5 bg-white text-black font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5" /> Inspect Image
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-black/80 text-white border border-white/20 uppercase tracking-widest">
                    {item.tag}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-1 line-clamp-2 font-light">
                    {item.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/50">
                  <span className="flex items-center gap-1 uppercase">
                    <MapPin className="w-3 h-3 text-white/60" /> Marufganj, Patna
                  </span>
                  <span className="text-white/80 font-bold uppercase tracking-wider flex items-center gap-0.5">
                    0{idx + 1} // VIEW <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX POPUP MODAL */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#141414] border border-white/30 flex flex-col">
            {/* Top Bar */}
            <div className="p-4 bg-[#0A0A0A] flex items-center justify-between text-white border-b border-white/15">
              <div>
                <span className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-widest block">
                  CATEGORY // {activeLightboxItem.category}
                </span>
                <h3 className="text-sm sm:text-base font-mono font-bold text-white uppercase tracking-wider">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 bg-[#1A1A1A] hover:bg-white hover:text-black text-white transition-colors border border-white/20 cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 bg-[#1A1A1A] hover:bg-white hover:text-black text-white transition-colors border border-white/20 cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveLightboxItem(null)}
                  className="p-2 bg-white text-black hover:bg-white/80 transition-colors ml-2 cursor-pointer font-bold"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Lightbox Image View */}
            <div className="relative bg-black flex items-center justify-center max-h-[65vh] overflow-hidden p-2">
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                className="max-h-[65vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Bottom Caption */}
            <div className="p-4 bg-[#0A0A0A] text-xs text-white/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/15 font-mono">
              <p className="max-w-2xl text-white/70 leading-relaxed font-light">
                {activeLightboxItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 bg-[#1A1A1A] text-white border border-white/20 text-[10px] uppercase tracking-wider">
                  BLUE MEDIX PATNA
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
