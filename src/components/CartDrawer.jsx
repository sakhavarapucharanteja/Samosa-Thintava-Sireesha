import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MapPin,
  Store,
  Phone,
  Send,
  User,
} from 'lucide-react';

const BUSINESS_WHATSAPP = '918497920031';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [orderType, setOrderType] = useState('delivery'); // 'delivery' | 'pickup'
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 30 : 0;
  const total = subtotal + deliveryFee;

  const handlePhoneChange = (e) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(cleaned);
    if (error) setError('');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!customerName.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (phoneNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (orderType === 'delivery' && !address.trim()) {
      setError('Please enter your Hyderabad delivery address / landmark.');
      return;
    }

    setError('');

    const itemLines = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.qty} x ₹${item.price}) = ₹${
            item.qty * item.price
          }${item.details ? `\n   _${item.details}_` : ''}`
      )
      .join('\n');

    const message = [
      `*NEW ORDER — SAMOSA THINTAVA SIREESHA* 🥟`,
      `--------------------------------`,
      `*Order Mode:* ${orderType === 'delivery' ? '🚚 Home Delivery' : '🏪 Self Pickup'}`,
      `*Customer:* ${customerName.trim()}`,
      `*Phone:* +91 ${phoneNumber}`,
      orderType === 'delivery'
        ? `*Delivery Address:* ${address.trim()}`
        : `*Pickup Location:* Samosa Thintava Sireesha, Hyderabad`,
      notes.trim() ? `*Note:* ${notes.trim()}` : null,
      `--------------------------------`,
      `*Order Items:*`,
      itemLines,
      `--------------------------------`,
      `Subtotal: ₹${subtotal}`,
      orderType === 'delivery' ? `Delivery Fee: ₹${deliveryFee}` : null,
      `*Total Payable: ₹${total}*`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#FFFDF9] shadow-2xl z-50 flex flex-col border-l border-amber-900/10"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-amber-900/10 flex items-center justify-between bg-[#FAF5EC]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-amber-700" />
                <h2 className="font-display font-bold text-xl text-[#1E150E]">
                  Your Hot Box
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 rounded-full hover:bg-amber-900/10 text-[#1E150E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-amber-700" />
                  </div>
                  <p className="font-display font-bold text-lg text-[#1E150E]">
                    Your samosa box is empty
                  </p>
                  <p className="text-sm text-stone-500 mt-1 max-w-xs">
                    Add freshly fried samosas or customize a Party Box to get started.
                  </p>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                        Items ({cart.reduce((sum, i) => sum + i.qty, 0)})
                      </span>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>

                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-white border border-amber-900/10 shadow-xs flex items-start justify-between gap-3"
                      >
                        <div className="flex-1">
                          <h3 className="font-bold text-sm text-[#1E150E]">
                            {item.name}
                          </h3>
                          {item.details && (
                            <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                              {item.details}
                            </p>
                          )}
                          <p className="text-sm font-bold text-amber-700 mt-1.5">
                            ₹{item.price * item.qty}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 bg-[#FAF5EC] border border-amber-900/10 rounded-full px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.qty - 1)}
                            className="p-1 text-stone-700 hover:text-amber-700 cursor-pointer"
                          >
                            {item.qty === 1 ? (
                              <Trash2 className="w-3.5 h-3.5 text-red-500" />
                            ) : (
                              <Minus className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <span className="text-xs font-bold w-5 text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.qty + 1)}
                            className="p-1 text-stone-700 hover:text-amber-700 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery vs Pickup Toggle */}
                  <div className="space-y-4 pt-2 border-t border-amber-900/10">
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">
                      Order Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 p-1 bg-[#FAF5EC] rounded-xl border border-amber-900/10">
                      <button
                        type="button"
                        onClick={() => {
                          setOrderType('delivery');
                          setError('');
                        }}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                          orderType === 'delivery'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'text-stone-700 hover:bg-amber-900/5'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                        <span>Delivery</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOrderType('pickup');
                          setError('');
                        }}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                          orderType === 'pickup'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'text-stone-700 hover:bg-amber-900/5'
                        }`}
                      >
                        <Store className="w-4 h-4" />
                        <span>Pickup</span>
                      </button>
                    </div>

                    {/* Customer Contact Details (Required for BOTH Delivery & Pickup) */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Your Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={customerName}
                            onChange={(e) => {
                              setCustomerName(e.target.value);
                              if (error) setError('');
                            }}
                            placeholder="Enter your name"
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-amber-900/15 text-sm focus:outline-none focus:border-amber-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Mobile Number ({orderType === 'delivery' ? 'for delivery updates' : 'for pickup alert'}) *
                        </label>
                        <div className="flex items-center w-full bg-white border border-amber-900/15 rounded-xl px-3.5 focus-within:border-amber-600 transition-colors">
                          <Phone className="w-4 h-4 text-stone-400 shrink-0 mr-2.5" />
                          <span className="text-sm font-semibold text-stone-600 pr-2.5 border-r border-amber-900/10 select-none">
                            +91
                          </span>
                          <input
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            value={phoneNumber}
                            onChange={handlePhoneChange}
                            placeholder="10-digit mobile number"
                            className="w-full pl-2.5 py-2.5 bg-transparent text-sm text-[#1E150E] focus:outline-none"
                          />
                        </div>
                      </div>

                      {orderType === 'delivery' ? (
                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">
                            Delivery Address (Hyderabad) *
                          </label>
                          <textarea
                            rows={2}
                            value={address}
                            onChange={(e) => {
                              setAddress(e.target.value);
                              if (error) setError('');
                            }}
                            placeholder="Flat/Hostel name, Street, Landmark, Area..."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-900/15 text-sm focus:outline-none focus:border-amber-600 resize-none"
                          />
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-500/20 text-xs text-amber-950">
                          <p className="font-bold">Self-Pickup Selected</p>
                          <p className="text-amber-800 mt-0.5">
                            We will call or WhatsApp <strong>+91 {phoneNumber || 'your number'}</strong> as soon as your fresh batch is packed.
                          </p>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Spice / Chutney Note (Optional)
                        </label>
                        <input
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g., Extra green pudina chutney, less spicy..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-900/15 text-sm focus:outline-none focus:border-amber-600"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-amber-900/10 bg-[#FAF5EC] space-y-3">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-stone-600">
                      <span>Delivery Charge</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-extrabold text-base text-[#1E150E] pt-1 border-t border-amber-900/10">
                    <span>Total</span>
                    <span className="text-amber-700">₹{total}</span>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold py-3.5 px-5 rounded-full shadow-lg shadow-amber-600/25 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Place Order via WhatsApp</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}