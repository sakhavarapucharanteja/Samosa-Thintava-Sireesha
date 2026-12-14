import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Sparkles,
  Plus,
  Check,
  Utensils,
  Gift,
  RotateCcw,
} from 'lucide-react';
import { PARTY_BOXES } from '../data/menuData';

const VEG_FLAVORS = [
  'Onion Samosa',
  'Aloo Samosa',
  'Corn Samosa',
  'Paneer Samosa',
  'Cheese Samosa',
];

const NON_VEG_FLAVORS = [
  'Chicken Keema Samosa',
  'Egg Samosa',
  'Mutton Keema Samosa',
  'Prawns Samosa',
];

const getBoxCategory = (box) => {
  if (box.type) return box.type;
  const lower = box.name.toLowerCase();
  if (lower.includes('non-veg') || lower.includes('non veg')) return 'non-veg';
  if (lower.includes('veg')) return 'veg';
  return 'mixed';
};

const getAllowedFlavors = (category) => {
  if (category === 'veg') return VEG_FLAVORS;
  if (category === 'non-veg') return NON_VEG_FLAVORS;
  return [...VEG_FLAVORS, ...NON_VEG_FLAVORS];
};

const getIncludedChutneys = (pieces) => {
  if (pieces <= 12) return '2 Mint + 2 Tamarind Chutney Tubs';
  if (pieces <= 20) return '3 Mint + 3 Tamarind Chutney Tubs';
  return '4 Mint + 4 Tamarind + 2 Garlic Chili Tubs';
};

export default function PartyBoxSection({ onAddToCart }) {
  const [selectedBox, setSelectedBox] = useState(PARTY_BOXES[0]);
  const [selectedFlavors, setSelectedFlavors] = useState(
    getAllowedFlavors(getBoxCategory(PARTY_BOXES[0]))
  );

  const boxCategory = getBoxCategory(selectedBox);
  const allowedFlavors = getAllowedFlavors(boxCategory);

  const handleSelectBox = (box) => {
    setSelectedBox(box);
    const nextAllowed = getAllowedFlavors(getBoxCategory(box));
    setSelectedFlavors(nextAllowed);
  };

  const toggleFlavor = (flavor) => {
    setSelectedFlavors((prev) =>
      prev.includes(flavor)
        ? prev.length > 1
          ? prev.filter((f) => f !== flavor)
          : prev
        : [...prev, flavor]
    );
  };

  const handleSelectAll = () => {
    setSelectedFlavors(allowedFlavors);
  };

  const getBreakdown = () => {
    const count = selectedFlavors.length;
    const baseQty = Math.floor(selectedBox.pieces / count);
    const remainder = selectedBox.pieces % count;

    return selectedFlavors.map((flavor, index) => ({
      name: flavor,
      qty: baseQty + (index < remainder ? 1 : 0),
      isVeg: VEG_FLAVORS.includes(flavor),
    }));
  };

  const breakdown = getBreakdown();
  const includedChutneys =
    selectedBox.chutneys || getIncludedChutneys(selectedBox.pieces);

  const handleAddBox = () => {
    const formattedList = breakdown
      .map((item) => `${item.qty}x ${item.name}`)
      .join(', ');

    onAddToCart({
      id: `${selectedBox.id}-${selectedFlavors.join('-')}`,
      name: `${selectedBox.name} [${formattedList}]`,
      price: selectedBox.price,
      unit: `${selectedBox.pieces} Pcs Assorted`,
      details: `${formattedList} • ${includedChutneys}`,
    });
  };

  return (
    <section
      id="party-boxes"
      className="relative py-24 bg-gradient-to-b from-[#FAF3E6] via-[#FFFDF9] to-[#FAF3E6] border-y border-amber-900/10 overflow-hidden"
    >
      {/* Subtle Ambient Warm Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[280px] bg-amber-400/10 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-500/25 text-amber-800 text-xs font-extrabold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Events, Offices & Celebrations
          </span>

          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#1E150E] mt-4 tracking-tight">
            Build Your <span className="text-amber-600 italic">Party Box</span>
          </h2>

          <p className="text-stone-600 mt-3.5 text-sm sm:text-base leading-relaxed">
            Choose your box size, handpick your favorite Veg or Non-Veg samosas,
            and get piping-hot delivery straight to your celebration in Hyderabad.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Step 1 (Box Cards) + Step 2 (Flavor Pills) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1 Header */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#1E150E] text-amber-400 font-bold text-xs flex items-center justify-center">
                  1
                </span>
                <h3 className="font-display font-bold text-xl text-[#1E150E]">
                  Select Your Box Size
                </h3>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {PARTY_BOXES.map((box, idx) => {
                  const isSelected = selectedBox.id === box.id;
                  const category = getBoxCategory(box);
                  const perPiece = Math.round(box.price / box.pieces);

                  return (
                    <motion.div
                      key={box.id}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => handleSelectBox(box)}
                      className={`relative cursor-pointer rounded-3xl p-5 border-2 transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-white border-amber-500 shadow-xl shadow-amber-900/10 ring-4 ring-amber-500/10'
                          : 'bg-white/80 border-amber-900/10 hover:border-amber-400/60 hover:bg-white shadow-sm'
                      }`}
                    >
                      {/* Top Badge Row */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                              category === 'veg'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : category === 'non-veg'
                                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                category === 'veg'
                                  ? 'bg-emerald-600'
                                  : category === 'non-veg'
                                  ? 'bg-rose-600'
                                  : 'bg-amber-600'
                              }`}
                            />
                            {category === 'veg'
                              ? '100% Veg'
                              : category === 'non-veg'
                              ? 'Non-Veg'
                              : 'Veg + Non-Veg'}
                          </span>

                          {/* Selection Check Circle */}
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-amber-600 text-white'
                                : 'border border-stone-300 bg-stone-50'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>

                        <h4 className="font-display font-extrabold text-lg text-[#1E150E] leading-snug">
                          {box.name}
                        </h4>
                        <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                          {box.description}
                        </p>
                      </div>

                      {/* Price & Pieces Footer */}
                      <div className="pt-4 mt-5 border-t border-amber-900/10 flex items-end justify-between">
                        <div>
                          <span className="text-2xl font-extrabold text-[#1E150E]">
                            ₹{box.price}
                          </span>
                          <span className="block text-[11px] font-medium text-stone-400">
                            ~₹{perPiece} / samosa
                          </span>
                        </div>

                        <span className="px-2.5 py-1 rounded-xl bg-[#FAF3E6] text-amber-900 text-xs font-extrabold">
                          {box.pieces} Pcs
                        </span>
                      </div>

                      {idx === 1 && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-600 to-amber-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-0.5 rounded-full shadow-sm">
                          Most Popular
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Customize Flavors */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-amber-900/10 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#1E150E] text-amber-400 font-bold text-xs flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#1E150E]">
                      Customize Your Flavors
                    </h3>
                    <p className="text-xs text-stone-500">
                      Tap flavors to include or remove • Pieces split evenly across your picks
                    </p>
                  </div>
                </div>

                {selectedFlavors.length < allowedFlavors.length && (
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Select All ({allowedFlavors.length})
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 mt-4">
                {allowedFlavors.map((flavor) => {
                  const active = selectedFlavors.includes(flavor);
                  const isVeg = VEG_FLAVORS.includes(flavor);

                  return (
                    <motion.button
                      key={flavor}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => toggleFlavor(flavor)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1E150E] border-[#1E150E] text-white shadow-md shadow-stone-900/15'
                          : 'bg-[#FAF7F2] border-amber-900/15 text-stone-700 hover:border-amber-500/50 hover:bg-white'
                      }`}
                    >
                      {/* Authentic Indian Veg / Non-Veg Square Dot */}
                      <span
                        className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center bg-white ${
                          isVeg ? 'border-emerald-600' : 'border-rose-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                          }`}
                        />
                      </span>

                      <span>{flavor}</span>

                      {active && (
                        <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Step 3 Live Box Summary Ticket */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-white rounded-3xl border border-amber-900/15 shadow-xl shadow-amber-950/5 overflow-hidden">
              {/* Top Espresso Header Strip */}
              <div className="bg-[#1E150E] px-6 py-5 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                      Your Custom Box
                    </span>
                    <h3 className="font-display font-bold text-lg leading-tight">
                      {selectedBox.name}
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-[#1E150E] text-xs font-extrabold">
                    {selectedBox.pieces} Pcs
                  </span>
                </div>
              </div>

              {/* Ticket Body */}
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-400">
                  <span className="flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-amber-600" />
                    Samosa Breakdown
                  </span>
                  <span>{selectedFlavors.length} Varieties</span>
                </div>

                {/* Animated Breakdown List */}
                <ul className="space-y-2.5">
                  <AnimatePresence initial={false}>
                    {breakdown.map((item) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-amber-900/10"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center bg-white ${
                              item.isVeg ? 'border-emerald-600' : 'border-rose-600'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                              }`}
                            />
                          </span>
                          <span className="text-sm font-semibold text-[#1E150E]">
                            {item.name}
                          </span>
                        </div>

                        <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-amber-100/80 text-amber-900">
                          {item.qty} Pcs
                        </span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {/* Complimentary Chutneys Box */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Gift className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                      Complimentary Stone-Ground Dips
                    </p>
                    <p className="text-xs font-semibold text-emerald-950 mt-0.5">
                      {includedChutneys}
                    </p>
                  </div>
                </div>

                {/* Perforated Divider */}
                <div className="border-t-2 border-dashed border-amber-900/15 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-stone-500">
                      Box Total (Freshly Fried)
                    </span>
                    <p className="text-3xl font-extrabold text-[#1E150E]">
                      ₹{selectedBox.price}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddBox}
                    className="px-6 py-4 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-amber-600/30 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Add Box to Cart</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}