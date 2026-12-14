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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-2">
        {/* Brand Lockup */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink-0"
        >
          <motion.div
            whileHover={{ rotate: -3, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="relative w-11 h-11 sm:w-16 sm:h-16 overflow-hidden flex items-center justify-center shrink-0"
          >
            {!imgError ? (
              <img
                src="/logo.png"
                alt="Samosa Thintava Sireesha Logo"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            ) : (
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-amber-700">S</span>
            )}
          </motion.div>

          <div className="inline-flex flex-col items-center">
            <span className="font-display font-extrabold text-[15px] sm:text-2xl tracking-tight text-[#1E150E] leading-none whitespace-nowrap group-hover:text-amber-900 transition-colors">
              SAMOSA THINTAVA
            </span>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 mt-1 sm:mt-1.5 w-full -ml-0.5 sm:-ml-1">
              <span className="h-[1.5px] flex-1 max-w-5 sm:max-w-8 bg-gradient-to-r from-transparent via-amber-500 to-amber-600 rounded-full" />
              <span className="text-[10px] sm:text-sm font-extrabold tracking-[0.2em] sm:tracking-[0.24em] uppercase text-amber-700 whitespace-nowrap">
                Sireesha
              </span>
              <span className="h-[1.5px] flex-1 max-w-5 sm:max-w-8 bg-gradient-to-l from-transparent via-amber-500 to-amber-600 rounded-full" />
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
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
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate && onNavigate(activePage === 'contact' ? 'home' : 'contact')}
            className="md:hidden text-[11px] font-bold px-2.5 py-2 rounded-full border border-amber-900/15 bg-white text-[#1E150E] whitespace-nowrap cursor-pointer"
          >
            {activePage === 'contact' ? 'Menu' : 'Contact'}
          </button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 sm:gap-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs sm:text-sm px-3 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-lg shadow-amber-600/25 whitespace-nowrap transition-all cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white shrink-0" />
            <span>Order Hot</span>
            <div className="flex items-center gap-1 bg-black/15 px-1.5 sm:px-2 py-0.5 rounded-full text-[11px] sm:text-xs">
              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{cartCount}</span>
            </div>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}