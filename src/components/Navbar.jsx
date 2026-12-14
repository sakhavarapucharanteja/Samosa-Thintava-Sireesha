import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Flame } from 'lucide-react';

export default function Navbar({
  cartCount,
  onOpenCart,
  activePage = 'home',
  onNavigate,
}) {
  const [imgError, setImgError] = useState(false);

  const handleNavClick = (e, page, sectionId = null) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-40 glass-nav"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        {/* Brand Lockup */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 group"
        >
          <motion.div
            whileHover={{ rotate: -3, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="relative w-16 h-16 overflow-hidden flex items-center justify-center shrink-0"
          >
            {!imgError ? (
              <img
                src="/logo.png"
                alt="Samosa Thintava Sireesha Logo"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            ) : (
              <span className="font-display font-extrabold text-3xl text-amber-700">S</span>
            )}
          </motion.div>

          <div className="inline-flex flex-col items-center">
            <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#1E150E] leading-none group-hover:text-amber-900 transition-colors">
              SAMOSA THINTAVA
            </span>

            <div className="flex items-center justify-center gap-2.5 mt-1.5 w-full -ml-1">
              <span className="h-[1.5px] flex-1 max-w-8 bg-gradient-to-r from-transparent via-amber-500 to-amber-600 rounded-full" />
              <span className="text-xs sm:text-sm font-extrabold tracking-[0.24em] uppercase text-amber-700">
                Sireesha
              </span>
              <span className="h-[1.5px] flex-1 max-w-8 bg-gradient-to-l from-transparent via-amber-500 to-amber-600 rounded-full" />
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-almond">
          <a
            href="#menu"
            onClick={(e) => handleNavClick(e, 'home', 'menu')}
            className="hover:text-gold transition-colors"
          >
            Menu
          </a>
          <a
            href="#party-boxes"
            onClick={(e) => handleNavClick(e, 'home', 'party-boxes')}
            className="hover:text-gold transition-colors"
          >
            Party Boxes
          </a>
          <a
            href="#craft"
            onClick={(e) => handleNavClick(e, 'home', 'craft')}
            className="hover:text-gold transition-colors"
          >
            Hygiene & Craft
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className={`transition-colors ${
              activePage === 'contact'
                ? 'text-amber-700 font-extrabold underline underline-offset-8 decoration-2'
                : 'hover:text-gold'
            }`}
          >
            Contact & Bulk
          </a>
        </nav>

        {/* Mobile Contact Shortcut + Order Hot CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate && onNavigate(activePage === 'contact' ? 'home' : 'contact')}
            className="md:hidden text-xs font-bold px-3 py-2 rounded-full border border-amber-900/15 bg-white text-[#1E150E] cursor-pointer"
          >
            {activePage === 'contact' ? 'Menu' : 'Contact'}
          </button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCart}
            className="relative flex items-center gap-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-lg shadow-amber-600/25 transition-all cursor-pointer"
          >
            <Flame className="w-4 h-4 fill-white" />
            <span>Order Hot</span>
            <div className="flex items-center gap-1 bg-black/15 px-2 py-0.5 rounded-full text-xs">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{cartCount}</span>
            </div>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}