import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles, Award } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import PartyBoxSection from './components/PartyBoxSection';
import CartDrawer from './components/CartDrawer';
import { BRAND_CONFIG } from './data/menuData';
import ContactSection from './components/ContactSection';

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activePage, setActivePage] = useState(() =>
    window.location.hash === '#contact' ? 'contact' : 'home'
  );

  // Keep browser Back / Forward buttons in sync
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(window.location.hash === '#contact' ? 'contact' : 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page, sectionId = null) => {
    setActivePage(page);

    if (page === 'contact') {
      window.history.pushState(null, '', '#contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#');

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
      );
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-espresso text-cream font-sans">
      <Navbar
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {activePage === 'contact' ? (
        <ContactSection onBackHome={() => handleNavigate('home')} />
      ) : (
        <main>
          <Hero onOpenCart={() => setIsCartOpen(true)} />

          <div className="py-4 bg-gold text-white overflow-hidden border-y border-amber-500">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="flex whitespace-nowrap gap-10 font-extrabold text-xs sm:text-sm uppercase tracking-widest"
            >
              {Array(8)
                .fill(
                  '★ CRISPY BITES... BURSTING WITH FLAVOUR! • EAT. ENJOY. REPEAT! • VEG & NON-VEG SAMOSAS STARTING AT ₹10'
                )
                .map((text, idx) => (
                  <span key={idx}>{text}</span>
                ))}
            </motion.div>
          </div>

          <MenuSection onAddToCart={handleAddToCart} />

          <PartyBoxSection
            onAddToCart={(boxItem) => {
              handleAddToCart(boxItem);
              setIsCartOpen(true);
            }}
          />

          <section id="craft" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Flame,
                  title: 'Zero Reused Oil',
                  desc: 'Every batch is fried in fresh, single-use cold-pressed oil for a clean, golden crunch.',
                },
                {
                  icon: Sparkles,
                  title: 'Hand-Rolled Pastry',
                  desc: 'Kneaded and rolled fresh every morning for signature blistered crispness in every bite.',
                },
                {
                  icon: Award,
                  title: 'Stone-Ground Chutneys',
                  desc: 'Paired with fresh pudina-coriander and sweet date-tamarind chutneys made fresh daily.',
                },
              ].map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-roasted border border-white/10 space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-cream">{pillar.title}</h3>
                  <p className="text-almond text-sm leading-relaxed">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </main>
      )}

      <footer className="border-t border-white/10 py-12 text-center text-sm text-almond bg-roasted/40">
        <p className="font-display text-xl font-bold text-cream">{BRAND_CONFIG.name}</p>
        <p className="mt-1">{BRAND_CONFIG.location} • Open Daily 11:00 AM – 10:30 PM</p>
        <button
          type="button"
          onClick={() => handleNavigate('contact')}
          className="mt-3 inline-block text-xs font-bold uppercase tracking-wider text-amber-500 hover:underline cursor-pointer"
        >
          Bulk / Function Orders & Contact Us →
        </button>
        <p className="mt-4 text-xs text-almond/70">
          © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
        </p>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onAddToCart={handleAddToCart}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}