"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Users, MapPin, Sparkles, Check, Phone, User, Mail, ChevronRight, HelpCircle } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    zone: "teras-ayasofya",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationCode, setReservationCode] = useState("");

  const zones = [
    { id: "teras-ayasofya", name: "Ayasofya Manzaralı Teras", extra: "En Popüler", charge: "Ekstra Ücretsiz" },
    { id: "teras-sultanahmet", name: "Sultanahmet Camii Manzaralı Teras", extra: "Romantik", charge: "Ekstra Ücretsiz" },
    { id: "teras-corner", name: "Panoramik Boğaz Köşesi", extra: "Premium", charge: "Öncelikli Rezervasyon" },
    { id: "ic-mekan", name: "Şık İç Salon", extra: "Sakin & Nezih", charge: "Standart" },
  ];

  const timeSlots = [
    "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", 
    "18:00", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step === 1 && (!formData.date || !formData.time || !formData.guests)) {
      alert("Lütfen tarih, saat ve kişi sayısını seçiniz.");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Lütfen adınızı ve telefon numaranızı giriniz.");
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setReservationCode("ART-" + Math.floor(100000 + Math.random() * 900000));
      setStep(3);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: "2",
      zone: "teras-ayasofya",
      notes: "",
    });
    setStep(1);
    onClose();
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.3 } },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 shadow-2xl md:p-8"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-sunset">
                  <Sparkles className="h-3.5 w-3.5" /> Ararat Terrace Experience
                </span>
                <h3 className="text-xl font-bold text-white md:text-2xl mt-0.5">Masa Rezervasyonu</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full border border-white/10 bg-white/5 p-1.5 text-white/70 transition-all hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Stepper Status */}
            {step < 3 && (
              <div className="mt-4 flex items-center justify-between text-xs text-white/50 px-1">
                <span className={step === 1 ? "text-gold-sunset font-medium" : "text-white/30"}>1. Detaylar</span>
                <div className="h-[1px] flex-1 bg-white/5 mx-4" />
                <span className={step === 2 ? "text-gold-sunset font-medium" : "text-white/30"}>2. İletişim & Onay</span>
              </div>
            )}

            {/* Step 1: Booking Details */}
            {step === 1 && (
              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-2">Tarih</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white focus:border-gold-sunset/50 focus:outline-none focus:ring-1 focus:ring-gold-sunset/35 color-scheme-dark"
                        required
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-2">Kişi Sayısı</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white focus:border-gold-sunset/50 focus:outline-none focus:ring-1 focus:ring-gold-sunset/35 appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num} className="bg-[#0D0D0D] text-white">
                            {num} Kişi
                          </option>
                        ))}
                        <option value="10+" className="bg-[#0D0D0D] text-white">10+ Kişi (Grup)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-2">Saat Seçimi</label>
                  <div className="grid grid-cols-4 gap-2 md:grid-cols-5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                        className={`rounded-lg border py-2 text-center text-xs transition-all ${
                          formData.time === slot
                            ? "border-gold-sunset bg-gold-sunset/15 text-gold-sunset font-medium"
                            : "border-white/10 bg-white/5 text-white/70 hover:border-white/20 hover:bg-white/10"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-2">Masa Konumu Tercihi</label>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    {zones.map((zone) => (
                      <div
                        key={zone.id}
                        onClick={() => setFormData(prev => ({ ...prev, zone: zone.id }))}
                        className={`cursor-pointer rounded-lg border p-3 flex flex-col justify-between transition-all ${
                          formData.zone === zone.id
                            ? "border-gold-sunset bg-gold-sunset/5"
                            : "border-white/10 bg-white/5 hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white flex items-center gap-1">
                            <MapPin className={`h-3 w-3 ${formData.zone === zone.id ? "text-gold-sunset" : "text-white/40"}`} />
                            {zone.name}
                          </span>
                          <span className={`text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded ${
                            formData.zone === zone.id ? "bg-gold-sunset/20 text-gold-sunset" : "bg-white/10 text-white/40"
                          }`}>
                            {zone.extra}
                          </span>
                        </div>
                        <span className="text-[10px] text-white/40 mt-1">{zone.charge}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/5">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-1 rounded-full bg-gold-sunset px-6 py-2.5 text-sm font-semibold text-black transition-all hover:bg-gold-hover hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                  >
                    Devam Et <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Contact Information & Special Requests */}
            {step === 2 && (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1.5">Ad Soyad</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white focus:border-gold-sunset/50 focus:outline-none focus:ring-1 focus:ring-gold-sunset/35"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-white/60 mb-1.5">Telefon Numarası</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+90 555 123 45 67"
                          className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white focus:border-gold-sunset/50 focus:outline-none focus:ring-1 focus:ring-gold-sunset/35"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/60 mb-1.5">E-Posta Adresi</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="johndoe@email.com"
                          className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white focus:border-gold-sunset/50 focus:outline-none focus:ring-1 focus:ring-gold-sunset/35"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1.5">Özel İstekler / Kutlama Notları</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Doğum günü kutlaması, evlilik teklifi, alerji durumları vb..."
                      className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-white focus:border-gold-sunset/50 focus:outline-none focus:ring-1 focus:ring-gold-sunset/35 resize-none"
                    />
                  </div>
                </div>

                {/* Summary badge */}
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-white/70 flex flex-wrap gap-x-4 gap-y-1">
                  <span>📅 {formData.date}</span>
                  <span>⏰ Saat: {formData.time}</span>
                  <span>👥 {formData.guests} Kişi</span>
                  <span>📍 {zones.find(z => z.id === formData.zone)?.name}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white/80 transition-all hover:bg-white/10 hover:text-white"
                  >
                    Geri Dön
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-1.5 rounded-full bg-gold-sunset px-6 py-2.5 text-sm font-semibold text-black transition-all hover:bg-gold-hover hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                        İşleniyor...
                      </>
                    ) : (
                      <>
                        Rezervasyonu Onayla <Check className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Success Receipt */}
            {step === 3 && (
              <div className="mt-6 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 100, damping: 10 }}
                  className="rounded-full bg-gold-sunset/10 p-4 border border-gold-sunset/20 mb-4"
                >
                  <Check className="h-8 w-8 text-gold-sunset" />
                </motion.div>
                <h4 className="text-xl font-bold text-white">Rezervasyon Talebi Alındı</h4>
                <p className="text-xs text-white/50 mt-1 max-w-sm">
                  Lüks teras deneyiminiz için yeriniz ayrılmıştır. Temsilcimiz onay için sizinle en kısa sürede iletişime geçecektir.
                </p>

                {/* Ticket card */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="w-full border border-gold-sunset/20 bg-gradient-to-b from-[#0F0E0A] to-[#050505] rounded-xl p-5 my-6 relative overflow-hidden"
                >
                  {/* Decorative ticket side cuts */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#0A0A0A] border-r border-gold-sunset/10" />
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#0A0A0A] border-l border-gold-sunset/10" />
                  
                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <div className="text-left">
                      <span className="text-[9px] uppercase tracking-wider text-white/40">Rezervasyon Kodu</span>
                      <p className="text-sm font-bold text-gold-sunset tracking-wider">{reservationCode}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase tracking-wider text-white/40">Masa Konumu</span>
                      <p className="text-xs font-semibold text-white">{zones.find(z => z.id === formData.zone)?.name}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-4 border-b border-white/5">
                    <div className="text-center">
                      <span className="text-[9px] uppercase tracking-wider text-white/40">Tarih</span>
                      <p className="text-xs font-semibold text-white mt-0.5">{formData.date}</p>
                    </div>
                    <div className="text-center">
                      <span className="text-[9px] uppercase tracking-wider text-white/40">Saat</span>
                      <p className="text-xs font-semibold text-white mt-0.5">{formData.time}</p>
                    </div>
                    <div className="text-center">
                      <span className="text-[9px] uppercase tracking-wider text-white/40">Misafir</span>
                      <p className="text-xs font-semibold text-white mt-0.5">{formData.guests} Kişi</p>
                    </div>
                  </div>

                  <div className="pt-3 text-left">
                    <span className="text-[9px] uppercase tracking-wider text-white/40">Misafir Bilgisi</span>
                    <p className="text-xs text-white font-semibold">{formData.name}</p>
                    <p className="text-[10px] text-white/50">{formData.phone} • {formData.email || "-"}</p>
                  </div>
                </motion.div>

                <button
                  onClick={handleReset}
                  className="rounded-full bg-white/5 border border-white/10 px-8 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
                >
                  Kapat
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
