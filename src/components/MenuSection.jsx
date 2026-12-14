import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Flame, Leaf } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

const CATEGORIES = ["All", "Veg Samosas", "Non-Veg Samosas"];

export default function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedId, setAddedId] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <section id="menu" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em]">
              Eat. Enjoy. Repeat!
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mt-2">
              Signature Samosa Menu
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gold text-white shadow-lg shadow-gold/25'
                    : 'bg-roasted text-almond hover:text-cream border border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isVeg = item.category === "Veg Samosas";
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="group bg-roasted rounded-3xl overflow-hidden border border-white/10 hover:border-gold/50 shadow-sm hover:shadow-xl hover:shadow-amber-950/10 transition-all flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-[#FFFDF9]/95 backdrop-blur-md text-gold text-xs font-bold px-3 py-1 rounded-full border border-gold/25 shadow-sm">
                      {item.badge}
                    </span>
                    <span
                      className={`absolute top-4 right-4 bg-[#FFFDF9]/95 backdrop-blur-md text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm ${
                        isVeg ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {isVeg ? <Leaf className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
                      {isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <h3 className="font-display text-xl font-bold text-cream group-hover:text-gold transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gold font-bold mt-1">{item.unit}</p>
                      <p className="text-almond text-sm mt-2.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-cream">
                        ₹{item.price}
                      </span>

                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleAdd(item)}
                        className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer ${
                          addedId === item.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gold hover:bg-amber-600 text-white shadow-md shadow-gold/20'
                        }`}
                      >
                        {addedId === item.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Add
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}