import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Clock } from 'lucide-react';

export default function Hero({ onOpenCart }) {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-gold/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-roasted border border-gold/30 text-gold text-xs font-bold tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            A Perfect Snack for Every Mood!
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-cream leading-[1.08]"
          >
            Crispy Bites...{' '}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gold via-amber-500 to-orange-600">
              Bursting with Flavour!
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-almond text-base sm:text-lg max-w-xl leading-relaxed"
          >
            Hand-rolled daily, fried in 100% fresh cold-pressed oil, and served piping hot with stone-ground chutneys. Eat. Enjoy. Repeat! — <span className="text-cream font-bold italic">“Samosa Thintava Sireesha?”</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#menu"
              className="inline-flex items-center gap-2 bg-gold hover:bg-amber-600 text-white font-bold px-7 py-4 rounded-full shadow-xl shadow-gold/25 transition-all hover:gap-3"
            >
              Explore Menu
              <ArrowRight className="w-5 h-5" />
            </a>
            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 bg-roasted hover:bg-surface text-cream border border-gold/30 font-bold px-7 py-4 rounded-full transition-colors cursor-pointer"
            >
              Quick Order
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="pt-6 border-t border-white/10 flex flex-wrap gap-6 text-xs sm:text-sm font-medium text-almond"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>Zero Reused Oil</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" />
              <span>Fried Fresh Per Order</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-2xl shadow-amber-950/15 aspect-[4/5] bg-roasted">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85"
              alt="Golden Crispy Samosa Platter"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-md border border-gold/30 shadow-xl flex items-center justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-gold font-bold">Veg & Non-Veg Varieties</p>
                <p className="font-display font-bold text-lg text-[#1E150E]">Freshly Fried Samosas</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-gold">₹10</span>
                <span className="block text-[11px] font-medium text-[#6B5847]">Starts at</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}