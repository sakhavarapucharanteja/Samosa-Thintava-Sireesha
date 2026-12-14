import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Sparkles,
  Calendar,
  Users,
  MessageSquare,
  User,
  PartyPopper,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  Check,
} from 'lucide-react';

const BUSINESS_WHATSAPP = '918497920031';
const DISPLAY_PHONE = '+91 84979 20031';
const BUSINESS_EMAIL = 'charansakhavarapu@gmail.com';

const EMAILJS_SERVICE_ID = 'service_700xnwu';
const EMAILJS_TEMPLATE_ID = 'template_nny3e6r';
const EMAILJS_PUBLIC_KEY = 'J5MG6A-CMy9vTONzS';

const BULK_QUOTATION_ESTIMATES = {
  '30–50 Samosas': {
    unitRate: '₹12 – ₹18 / pc (Veg / Non-Veg)',
    estimatedRange: '₹450 – ₹850',
    chutneys: '4 Mint + 4 Tamarind Chutney Tubs (Free)',
  },
  '50–100 Samosas': {
    unitRate: '₹11 – ₹17 / pc (5% Bulk Discount)',
    estimatedRange: '₹650 – ₹1,650',
    chutneys: '8 Mint + 8 Tamarind Chutney Tubs (Free)',
  },
  '100–250 Samosas': {
    unitRate: '₹10 – ₹16 / pc (10% Function Discount)',
    estimatedRange: '₹1,100 – ₹3,800',
    chutneys: '15 Mint + 15 Tamarind + Garlic Chili Tubs (Free)',
  },
  '250–500 Samosas': {
    unitRate: '₹9.50 – ₹15 / pc (15% Wholesale Tier)',
    estimatedRange: '₹2,500 – ₹7,200',
    chutneys: 'Full Catering Chutney Cans + Insulated Hot Boxes (Free)',
  },
  '500+ Samosas': {
    unitRate: 'Custom Wholesale Catering Quote',
    estimatedRange: 'Custom Mega-Event Pricing',
    chutneys: 'Full Catering Setup + Dedicated Hot-Box Delivery',
  },
};

export default function ContactPage({ onBackHome }) {
  const [enquiryType, setEnquiryType] = useState('bulk'); // 'bulk' | 'general'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('50–100 Samosas');
  const [occasion, setOccasion] = useState('Birthday / House Party');
  const [area, setArea] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handlePhoneChange = (e) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(cleaned);
    if (error) setError('');
  };

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address to receive your quotation.');
      return;
    }

    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (enquiryType === 'bulk' && !area.trim()) {
      setError('Please enter your event area / venue in Hyderabad.');
      return;
    }

    if (enquiryType === 'general' && !message.trim()) {
      setError('Please type your question or message.');
      return;
    }

    setError('');
    setIsSending(true);

    const quoteInfo =
      BULK_QUOTATION_ESTIMATES[guestCount] || BULK_QUOTATION_ESTIMATES['50–100 Samosas'];

    const quotationSummary =
      enquiryType === 'bulk'
        ? [
            `Occasion: ${occasion}`,
            `Event Date: ${eventDate || 'To be confirmed'}`,
            `Quantity Tier: ${guestCount}`,
            `Estimated Bulk Rate: ${quoteInfo.unitRate}`,
            `Estimated Quotation Total: ${quoteInfo.estimatedRange}`,
            `Complimentary Add-ons: ${quoteInfo.chutneys}`,
            `Delivery Area: ${area.trim()}, Hyderabad`,
            message.trim() ? `Special Notes: ${message.trim()}` : null,
          ]
            .filter(Boolean)
            .join('\n')
        : `General Enquiry:\n${message.trim()}`;

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_name: name.trim(),
          to_email: email.trim(),
          reply_to: BUSINESS_EMAIL,
          customer_phone: `+91 ${phone}`,
          enquiry_type:
            enquiryType === 'bulk'
              ? 'Bulk / Function Order Quotation'
              : 'General Customer Enquiry',
          occasion: enquiryType === 'bulk' ? occasion : 'General Support',
          event_date: eventDate || 'Flexible / TBD',
          quantity: enquiryType === 'bulk' ? guestCount : 'N/A',
          estimated_total:
            enquiryType === 'bulk' ? quoteInfo.estimatedRange : 'N/A',
          quotation_details: quotationSummary,
          business_phone: DISPLAY_PHONE,
        },
        EMAILJS_PUBLIC_KEY
      );

      setSubmittedEmail(email.trim());
      setIsSubmitted(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError(
        'Could not send email right now. Please check your internet connection and try again.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setEventDate('');
    setArea('');
    setMessage('');
    setError('');
  };

  return (
    <main className="min-h-screen pt-32 pb-24 bg-gradient-to-b from-[#FAF3E6] via-[#FFFDF9] to-[#FAF3E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Home Navigation Bar */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-amber-900/15 text-xs font-extrabold text-[#1E150E] hover:border-amber-500 hover:text-amber-700 shadow-xs transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home & Menu</span>
          </button>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-500/25 text-amber-800 text-xs font-extrabold uppercase tracking-[0.2em]">
            <PartyPopper className="w-3.5 h-3.5 text-amber-600" />
            Catering & Customer Support
          </span>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#1E150E] mt-4 tracking-tight">
            Contact Us & <span className="text-amber-600 italic">Function Orders</span>
          </h1>

          <p className="text-stone-600 mt-3.5 text-sm sm:text-base leading-relaxed">
            Fill in your event details below and submit—our quotation will be sent
            directly to your email inbox.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Direct Contact Info & Bulk Catering Perks */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#1E150E] text-white p-8 shadow-xl shadow-amber-950/10 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-400">
                  Direct Kitchen Desk
                </span>
                <h2 className="font-display text-2xl font-bold mt-1.5">
                  Samosa Thintava Sireesha
                </h2>
                <p className="text-stone-300 text-sm mt-2 leading-relaxed">
                  Reach out directly on phone, WhatsApp, or email for custom bulk trays,
                  live hot-box delivery, and event catering quotes.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10">
                <a
                  href={`tel:+${BUSINESS_WHATSAPP}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-[#1E150E] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Call / WhatsApp Orders
                    </p>
                    <p className="text-base font-extrabold text-white group-hover:text-amber-400 transition-colors">
                      {DISPLAY_PHONE}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-[#1E150E] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Email Quotations
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors break-all">
                      {BUSINESS_EMAIL}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Kitchen & Delivery Zone
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Madhapur, Hitech City & Across Hyderabad
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Kitchen Hours
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Daily: 11:00 AM – 10:30 PM (Bulk orders 24 hrs prior)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-7 border border-amber-900/10 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-amber-700 font-extrabold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Why Book Function Orders With Us</span>
              </div>

              <ul className="space-y-3 text-sm text-stone-700">
                {[
                  'Instant itemized quotation emailed straight to your inbox',
                  'Special wholesale pricing for 50 to 500+ samosas',
                  'Custom mix of Onion, Aloo, Corn, Paneer & Chicken Keema',
                  'Insulated hot-box packing + generous Pudina & Tamarind chutneys',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: Form OR Animated Success Screen */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-amber-900/10 shadow-xl shadow-amber-950/5 min-h-[520px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="py-10 px-4 text-center flex flex-col items-center justify-center space-y-6"
                >
                  {/* Animated Green Tick Circle */}
                  <div className="relative flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0, 1.25, 1], opacity: [0, 0.35, 0] }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="absolute w-28 h-28 rounded-full bg-emerald-400"
                    />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 18,
                        delay: 0.1,
                      }}
                      className="w-22 h-22 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-600/30"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 20,
                          delay: 0.25,
                        }}
                      >
                        <Check className="w-11 h-11 stroke-[3.5]" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Success Copy */}
                  <div className="space-y-2 max-w-md">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
                      Request Submitted Successfully
                    </span>
                    <h2 className="font-display text-3xl font-extrabold text-[#1E150E]">
                      Thank You, {name.trim()}!
                    </h2>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                      Your {enquiryType === 'bulk' ? 'quotation' : 'enquiry confirmation'}{' '}
                      has been sent to{' '}
                      <strong className="text-[#1E150E]">{submittedEmail}</strong>. Please
                      check your inbox (and spam folder just in case).
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="px-6 py-3 rounded-full bg-[#1E150E] hover:bg-amber-950 text-amber-400 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      Back to Menu
                    </button>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-6 py-3 rounded-full bg-[#FAF3E6] hover:bg-amber-100 border border-amber-900/15 text-[#1E150E] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Mode Switcher Tabs */}
                  <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#FAF3E6] rounded-2xl border border-amber-900/10 mb-7">
                    <button
                      type="button"
                      onClick={() => {
                        setEnquiryType('bulk');
                        setError('');
                      }}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        enquiryType === 'bulk'
                          ? 'bg-[#1E150E] text-amber-400 shadow-md'
                          : 'text-stone-700 hover:bg-white/60'
                      }`}
                    >
                      <PartyPopper className="w-4 h-4" />
                      <span>Bulk / Function Order</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEnquiryType('general');
                        setError('');
                      }}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        enquiryType === 'general'
                          ? 'bg-[#1E150E] text-amber-400 shadow-md'
                          : 'text-stone-700 hover:bg-white/60'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>General Enquiry</span>
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name & Email Row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1.5">
                          Your Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (error) setError('');
                            }}
                            placeholder="Full name"
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1.5">
                          Email Address (for Quotation) *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (error) setError('');
                            }}
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Number & Occasion Row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1.5">
                          Mobile Number *
                        </label>
                        <div className="flex items-center w-full bg-[#FAF7F2] border border-amber-900/15 rounded-xl px-3.5 focus-within:bg-white focus-within:border-amber-600 transition-colors">
                          <Phone className="w-4 h-4 text-stone-400 shrink-0 mr-2" />
                          <span className="text-sm font-semibold text-stone-600 pr-2 border-r border-amber-900/10 select-none">
                            +91
                          </span>
                          <input
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            value={phone}
                            onChange={handlePhoneChange}
                            placeholder="10-digit number"
                            className="w-full pl-2.5 py-3 bg-transparent text-sm text-[#1E150E] focus:outline-none"
                          />
                        </div>
                      </div>

                      {enquiryType === 'bulk' && (
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1.5">
                            Occasion / Event Type
                          </label>
                          <select
                            value={occasion}
                            onChange={(e) => setOccasion(e.target.value)}
                            className="w-full px-3.5 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors"
                          >
                            <option>Birthday / House Party</option>
                            <option>Wedding / Engagement Function</option>
                            <option>Office / Corporate Event</option>
                            <option>Festival / Pooja Gathering</option>
                            <option>College / Farewell Event</option>
                            <option>Other Bulk Order</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Bulk Quantity, Date & Venue */}
                    {enquiryType === 'bulk' && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-stone-700 mb-1.5">
                              Estimated Samosa Quantity
                            </label>
                            <div className="relative">
                              <Users className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <select
                                value={guestCount}
                                onChange={(e) => setGuestCount(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors"
                              >
                                <option>30–50 Samosas</option>
                                <option>50–100 Samosas</option>
                                <option>100–250 Samosas</option>
                                <option>250–500 Samosas</option>
                                <option>500+ Samosas</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-stone-700 mb-1.5">
                              Event Date (Optional)
                            </label>
                            <div className="relative">
                              <Calendar className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input
                                type="date"
                                value={eventDate}
                                onChange={(e) => setEventDate(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1.5">
                            Event Area / Venue in Hyderabad *
                          </label>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={area}
                              onChange={(e) => {
                                setArea(e.target.value);
                                if (error) setError('');
                              }}
                              placeholder="e.g., Madhapur, Gachibowli, Kukatpally..."
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        {enquiryType === 'bulk'
                          ? 'Preferred Flavors & Timing Notes (Optional)'
                          : 'Your Message / Question *'}
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder={
                          enquiryType === 'bulk'
                            ? 'e.g., Need 60 Onion Samosas & 40 Chicken Keema Samosas delivered sharp at 5:30 PM...'
                            : 'Ask us about menu items, delivery areas, timings, or feedback...'
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-amber-900/15 text-sm text-[#1E150E] focus:bg-white focus:outline-none focus:border-amber-600 transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                        {error}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={isSending}
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 disabled:opacity-60 text-white font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-amber-600/25 transition-all cursor-pointer"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>
                            {enquiryType === 'bulk'
                              ? 'Request Quotation on Email'
                              : 'Submit Enquiry'}
                          </span>
                        </>
                      )}
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}