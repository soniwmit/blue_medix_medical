import React, { useState, useMemo } from 'react';
import { Search, CheckCircle, AlertTriangle, XCircle, ShoppingCart, Filter, RefreshCw, Sparkles } from 'lucide-react';
import rawStockData from '../data/medicineStock.json';
import { BUSINESS_CONFIG } from '../data/businessConfig';

export interface MedicineItem {
  id: string;
  medicineName: string;
  brand: string;
  category: string;
  mrp: number;
  availableQuantity: number;
  expiry: string;
  status: 'Available' | 'Limited Stock' | 'Out of Stock' | string;
  description: string;
}

interface MedicineStockCheckerProps {
  onOrderMedicine?: (medicineName: string) => void;
  compact?: boolean;
}

export function MedicineStockChecker({ onOrderMedicine, compact = false }: MedicineStockCheckerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const stockList = rawStockData as MedicineItem[];

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    stockList.forEach((item) => set.add(item.category));
    return ['All', ...Array.from(set)];
  }, [stockList]);

  // Filtered list
  const filteredMedicines = useMemo(() => {
    return stockList.filter((med) => {
      const matchesSearch =
        med.medicineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || med.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [stockList, searchTerm, selectedCategory, selectedStatus]);

  const handleOrderClick = (medName: string) => {
    if (onOrderMedicine) {
      onOrderMedicine(medName);
    } else {
      const msg = encodeURIComponent(
        `*Hello ${BUSINESS_CONFIG.businessName}* 🏥\nI want to check availability / order:\n💊 *Medicine:* ${medName}\nPlease confirm delivery in Patna.`
      );
      window.open(`https://wa.me/${BUSINESS_CONFIG.whatsappRaw}?text=${msg}`, '_blank');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Available':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-bold bg-white/10 text-white border border-white/20 uppercase tracking-wider">
            <CheckCircle className="w-3 h-3 text-emerald-400" /> IN STOCK
          </span>
        );
      case 'Limited Stock':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-bold bg-white/5 text-amber-300 border border-amber-400/30 uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3 text-amber-400" /> LIMITED
          </span>
        );
      case 'Out of Stock':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-bold bg-white/5 text-white/50 border border-white/10 uppercase tracking-wider">
            <XCircle className="w-3 h-3 text-white/40" /> OUT OF STOCK
          </span>
        );
    }
  };

  return (
    <div className="w-full bg-[#141414] border border-white/20 relative">
      <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
      <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

      {/* Header Banner */}
      <div className="bg-[#0A0A0A] text-white p-6 sm:p-8 border-b border-white/15">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A1A1A] border border-white/20 text-white/80 text-[10px] font-mono uppercase tracking-[0.2em] mb-3">
              <Sparkles className="w-3 h-3 text-white" /> REAL-TIME INVENTORY TRACKER
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase font-sans">
              Medicine Stock &amp; Price Checker
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-xl font-light">
              Search live availability of genuine prescription medicines, OTC drugs, and medical equipment at our Marufganj, Patna store.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-left md:text-right font-mono p-3 bg-[#141414] border border-white/10">
              <p className="text-[10px] text-white/50 uppercase tracking-widest">Catalog Volume</p>
              <p className="text-lg font-bold text-white">{stockList.length}+ TRACKED</p>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by medicine name, salt composition, or brand (e.g. Paracetamol, Augmentin, Omron)..."
              className="w-full pl-11 pr-10 py-3 bg-[#141414] text-white placeholder:text-white/40 border border-white/20 focus:border-white outline-none transition-all text-xs font-mono"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white font-mono text-xs cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono">
            <span className="text-white/50 uppercase tracking-wider flex items-center gap-1 text-[11px]">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-[11px] uppercase tracking-wider transition-all border cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-black border-white font-bold'
                    : 'bg-[#141414] hover:bg-white/10 text-white/70 border-white/15'
                }`}
              >
                {cat}
              </button>
            ))}

            <span className="text-white/50 uppercase tracking-wider ml-auto flex items-center gap-1 text-[11px]">
              Status:
            </span>
            {['All', 'Available', 'Limited Stock'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1 text-[11px] uppercase tracking-wider transition-all border cursor-pointer ${
                  selectedStatus === st
                    ? 'bg-white text-black border-white font-bold'
                    : 'bg-[#141414] hover:bg-white/10 text-white/70 border-white/15'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4 text-xs font-mono text-white/50">
          <span>
            RECORD COUNT: <strong className="text-white">{filteredMedicines.length}</strong> ITEMS
          </span>
          {(searchTerm || selectedCategory !== 'All' || selectedStatus !== 'All') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
              className="text-white hover:underline flex items-center gap-1 font-bold cursor-pointer uppercase tracking-wider"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="text-center py-12 px-4 border border-dashed border-white/20 bg-[#0F0F0F]">
            <p className="text-white/70 text-xs font-mono uppercase tracking-wider">
              No matching records for &ldquo;{searchTerm}&rdquo;.
            </p>
            <p className="text-xs text-white/50 mt-1 max-w-md mx-auto font-light">
              We procure specialized or emergency pharmaceuticals within 2-4 hours from corporate depots.
            </p>
            <button
              onClick={() => handleOrderClick(searchTerm || 'Special Medicine Request')}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black hover:bg-white/90 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer border border-white"
            >
              Request via WhatsApp Dispatch
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedicines.map((med) => (
              <div
                key={med.id}
                className="p-5 bg-[#0F0F0F] border border-white/10 flex flex-col justify-between hover:border-white/30 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-widest">
                      {med.category}
                    </span>
                    {getStatusBadge(med.status)}
                  </div>

                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-tight leading-snug">
                    {med.medicineName}
                  </h3>

                  <p className="text-xs text-white/50 font-mono mt-0.5">
                    MFR: <span className="text-white/80">{med.brand}</span>
                  </p>

                  <p className="text-xs text-white/60 mt-2 font-light line-clamp-2">
                    {med.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono">
                  <div>
                    <span className="text-[9px] text-white/40 block uppercase tracking-wider">Est. MRP</span>
                    <span className="text-sm font-bold text-white">
                      ₹{med.mrp.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleOrderClick(med.medicineName)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-white/90 text-black text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border border-white"
                  >
                    <ShoppingCart className="w-3 h-3" /> Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
