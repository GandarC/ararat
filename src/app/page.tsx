"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Menu, X, ChevronRight, Calendar, Clock, Users, Phone, MapPin, 
  Wifi, Wine, Heart, Sparkles, Star, Award, Compass, ArrowRight,
  Info
} from "lucide-react";
import { cn } from "@/utils/cn";
import ReservationModal from "@/components/ReservationModal";

// Signature Menu Items
const menuItems = [
  {
    id: "meze",
    category: "starters",
    name: "Mix Meze Tabağı",
    price: "420 ₺",
    description: "Ege ve Güneydoğu Anadolu'nun harmanlandığı, günlük hazırlanan 6 çeşit gurme soğuk meze.",
    image: "/images/meze.jpg",
    tag: "Şefin Seçimi"
  },
  {
    id: "saksuka",
    category: "starters",
    name: "Özel Şakşuka",
    price: "290 ₺",
    description: "Köz patlıcan, renkli köy biberleri, sarımsak ve Ararat bahçe domateslerinden hazırlanan ılık sos.",
    image: "/images/saksuka.jpg"
  },
  {
    id: "seabass",
    category: "mains",
    name: "Izgara Marmara Levreği",
    price: "720 ₺",
    description: "Marmara Denizi'nden günlük taze levrek, taze otlu limon tereyağı sosu ve közlenmiş bebek sebzeler.",
    image: "/images/seabass.jpg",
    tag: "Taze Günlük"
  },
  {
    id: "calamari",
    category: "starters",
    name: "Tava Kalamar",
    price: "480 ₺",
    description: "Çıtır tarator sos, sumaklı kırmızı soğan ve limon ile marine edilmiş kızarmış kalamar halkaları.",
    image: "/images/calamari.jpg"
  },
  {
    id: "chateaubriand",
    category: "mains",
    name: "Chateaubriand (İki Kişilik)",
    price: "2,400 ₺",
    description: "Premium kuzu ve dana fileto, trüflü patates püresi, ızgara kuşkonmaz ve özel şato sos ile masada sunum.",
    image: "/images/chateaubriand.jpg",
    tag: "İmza Lezzet"
  },
  {
    id: "adana",
    category: "mains",
    name: "Zırh Adana Kebabı",
    price: "590 ₺",
    description: "Zırhta çekilmiş erkek kuzu kıyması, kömür ateşinde köz biber, lavaş ve sumaklı soğan salatası.",
    image: "/images/adana.jpg"
  },
  {
    id: "lamb",
    category: "mains",
    name: "Kuzu Şiş Lokum",
    price: "640 ₺",
    description: "Sütle marine edilmiş kuzu but etleri, arpacık soğan, köz domates ve bulgur pilavı.",
    image: "/images/lamb.jpg"
  },
  {
    id: "katmer",
    category: "desserts",
    name: "Çıtır Antep Katmer",
    price: "360 ₺",
    description: "İncecik açılmış hamur içerisinde bol fıstık ve keçi sütü manda kaymağı, fırından sıcak servis.",
    image: "/images/katmer.jpg",
    tag: "Sıcak Servis"
  },
  {
    id: "cocktail",
    category: "desserts",
    name: "Sunset Golden Cocktail",
    price: "380 ₺",
    description: "Ararat Terrace barmenlerinin özel formülü; safran infüze cin, taze çarkıfelek meyvesi ve altın varak.",
    image: "/images/cocktail.jpg",
    tag: "Özel Miksoloji"
  }
];

const reviews = [
  { name: "Baver T.", initial: "BT", text: "İstanbul'un en güzel manzarası bu terasta, Ayasofya neredeyse dokunacak kadar yakın. Yemekler çok lezzetli...", rating: 5, date: "1 hafta önce" },
  { name: "Narin Y.", initial: "NY", text: "Her şey o kadar güzeldi ki, mezeler ve somon inanılmazdı. Romantik bir akşam yemeği için kesinlikle tek adres.", rating: 5, date: "3 gün önce" },
  { name: "Sabreena S.", initial: "SS", text: "Harika manzaraya karşı kusursuz bir akşam yemeği yedik. Servis kalitesi ve güler yüzlü ekip için teşekkürler.", rating: 5, date: "Dün" },
  { name: "Marcus L.", initial: "ML", text: "Stunning view of the Blue Mosque and Hagia Sophia. The Chateaubriand was cooked to perfection. Exceptional service!", rating: 5, date: "2 hafta önce" },
  { name: "Elif K.", initial: "EK", text: "Terasın ambiyansı nefes kesici. Gün batımında kokteylleri yudumlamak paha biçilemez bir deneyim.", rating: 5, date: "5 gün önce" },
  { name: "David H.", initial: "DH", text: "Best rooftop in Sultanahmet. The meze platter was very fresh and the lamb shish melted in my mouth. 10/10.", rating: 5, date: "3 hafta önce" }
];

export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState("all");
  const [isScrolled, setIsScrolled] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll logic for Hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Track mouse coordinates for dynamic cards glow effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const cards = containerRef.current.querySelectorAll(".glow-card");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Track header blur on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredMenuItems = activeMenuTab === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeMenuTab);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#050505] text-[#F5F5F7] font-sans selection:bg-gold-sunset selection:text-black">
      
      {/* Dynamic Background Aura */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-bosphorus-blue/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-[30vh] right-1/4 w-[600px] h-[600px] bg-gold-sunset/[0.03] rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Navbar */}
      <motion.nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500 border-b",
          isScrolled 
            ? "bg-[#050505]/75 border-white/5 backdrop-blur-md py-4 shadow-lg shadow-black/20" 
            : "bg-transparent border-transparent py-6"
        )}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="group flex flex-col items-start">
            <span className="text-lg font-bold tracking-[0.25em] text-white group-hover:text-gold-sunset transition-colors duration-300">
              ARARAT
            </span>
            <span className="text-[9px] font-medium tracking-[0.35em] text-gold-sunset group-hover:text-white transition-colors duration-300 -mt-1 uppercase">
              Terrace & Rooftop
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-white/70">
            <a href="#hakkimizda" className="hover:text-gold-sunset transition-colors">Teras & Konsept</a>
            <a href="#menu" className="hover:text-gold-sunset transition-colors">İmza Lezzetler</a>
            <a href="#yorumlar" className="hover:text-gold-sunset transition-colors">Yorumlar</a>
            <a href="#iletisim" className="hover:text-gold-sunset transition-colors">İletişim</a>
          </div>

          <div className="hidden md:flex items-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="relative inline-flex items-center justify-center overflow-hidden rounded-full border border-gold-sunset/30 bg-gold-sunset/5 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-sunset transition-all hover:bg-gold-sunset hover:text-black hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] duration-300"
            >
              Masa Rezerve Et
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setIsNavOpen(!isNavOpen)} 
            className="md:hidden text-white hover:text-gold-sunset transition-colors"
          >
            {isNavOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div 
            className="fixed inset-0 z-30 bg-[#050505] flex flex-col justify-center px-8 md:hidden"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
          >
            <div className="flex flex-col gap-6 text-xl font-bold uppercase tracking-widest text-white/80">
              <a href="#hakkimizda" onClick={() => setIsNavOpen(false)} className="hover:text-gold-sunset">Teras & Konsept</a>
              <a href="#menu" onClick={() => setIsNavOpen(false)} className="hover:text-gold-sunset">İmza Lezzetler</a>
              <a href="#yorumlar" onClick={() => setIsNavOpen(false)} className="hover:text-gold-sunset">Yorumlar</a>
              <a href="#iletisim" onClick={() => setIsNavOpen(false)} className="hover:text-gold-sunset">İletişim</a>
            </div>
            
            <div className="mt-12">
              <button
                onClick={() => {
                  setIsNavOpen(false);
                  setIsModalOpen(true);
                }}
                className="w-full text-center rounded-full bg-gold-sunset py-3 text-sm font-bold uppercase tracking-wider text-black"
              >
                Masa Rezerve Et
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Visual Wrapper */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0 h-full w-full"
        >
          {/* Ambient Video or Dark High-End Image */}
          <div className="absolute inset-0 bg-[#050505]/70 z-10" /> {/* Ambient dark filter */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
          
          {/* Simulated cinematic background - elegant starry space with golden Bosphorus/sunset tones */}
          <div 
            className="h-full w-full bg-cover bg-center bg-no-repeat transition-all scale-105 duration-1000 ease-out" 
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(5,5,5,0.3), rgba(5,5,5,0.95)), url('/images/hero-view.jpg')`, 
              backgroundColor: '#050B1A'
            }}
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-1 px-4 py-1.5 rounded-full border border-gold-sunset/20 bg-gold-sunset/5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-sunset mb-6 backdrop-blur-sm"
          >
            <Award className="h-3.5 w-3.5" /> MICHELIN TAVSİYESİ & SEÇKİN ROOFTOP
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.1] text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 50, delay: 0.4 }}
          >
            Sultanahmet’in Zirvesinde, <br />
            <span className="bg-gradient-to-r from-gold-sunset via-[#F8D26C] to-white bg-clip-text text-transparent">
              İki Kıtanın Lezzeti.
            </span>
          </motion.h1>

          <motion.p 
            className="mt-6 text-sm sm:text-base md:text-lg text-white/50 max-w-xl leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Tarihi yarımadanın kalbinde, Ayasofya ve Sultanahmet Camii’nin büyüleyici silueti eşliğinde seçkin lezzetleri deneyimleyin.
          </motion.p>

          {/* Hero Buttons */}
          <motion.div 
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-gold-sunset px-8 py-4 text-xs font-bold uppercase tracking-wider text-black transition-all hover:bg-gold-hover hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(212,175,55,0.35)]"
            >
              Masa Rezerve Et <ChevronRight className="h-4 w-4" />
            </button>
            <a
              href="#menu"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20 hover:scale-105 active:scale-95"
            >
              Menüyü İncele
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-[9px] uppercase tracking-[0.2em] pointer-events-none"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span>Aşağı Kaydır</span>
          <div className="w-[1px] h-6 bg-white/20" />
        </motion.div>
      </div>

      {/* Bento Grid: About & Vibe Section */}
      <section id="hakkimizda" className="py-24 md:py-32 relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-sunset flex items-center gap-1.5">
              <Compass className="h-4 w-4" /> ARARAT DENEYİMİ
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-3">
              Bir Teras Restoranından Çok Daha Fazlası
            </h2>
            <p className="text-white/50 text-xs sm:text-sm max-w-lg mt-4 font-light leading-relaxed">
              Her detayı incelikle tasarlanmış premium mimarimiz ve tarihin kalbindeki konumumuzla duyularınıza hitap eden bir gastronomi yolculuğu.
            </p>
          </div>

          {/* Bento Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Box 1: Panoramic View (2 Cols on desktop) */}
            <motion.div 
              className="glow-card md:col-span-2 group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D] p-8 md:p-10 flex flex-col justify-between h-[360px] cursor-pointer hover:border-gold-sunset/20 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:scale-105 group-hover:opacity-35 transition-all duration-700 ease-out" 
                style={{ backgroundImage: `url('/images/bento-view.jpg')`, backgroundColor: '#0A1128' }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent z-0" />
              
              <div className="relative z-10 self-start bg-gold-sunset/10 border border-gold-sunset/20 rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-sunset">
                Tarihi Miras
              </div>
              <div className="relative z-10 mt-auto">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Ayasofya & Sultanahmet’in Kucağında</h3>
                <p className="text-white/50 text-xs md:text-sm font-light max-w-xl leading-relaxed">
                  İstanbul’un iki mimari şaheserinin tam ortasında, mistik ezan sesleri ve ışıklandırmaların yarattığı büyüleyici gece manzarasında gurme lezzetlerin tadını çıkarın.
                </p>
              </div>
            </motion.div>

            {/* Box 2: Romantic Ambience (1 Col) */}
            <motion.div 
              className="glow-card group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D] p-8 flex flex-col justify-between h-[360px] cursor-pointer hover:border-gold-sunset/20 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            >
              <div className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:scale-105 group-hover:opacity-25 transition-all duration-700 ease-out" 
                style={{ backgroundImage: `url('/images/bento-romance.jpg')`, backgroundColor: '#0A0A0A' }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-transparent z-0" />

              <div className="relative z-10 self-start bg-white/5 border border-white/10 rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-white/85">
                Atmosfer
              </div>
              <div className="relative z-10 mt-auto">
                <Heart className="h-6 w-6 text-gold-sunset mb-3" />
                <h3 className="text-xl font-bold text-white mb-2">Romantik Vibe & Şık Detaylar</h3>
                <p className="text-white/50 text-xs font-light leading-relaxed">
                  Özel geceleriniz, evlilik teklifleriniz ve mum ışığında lüks akşam yemekleriniz için pürüzsüz bir ambiyans.
                </p>
              </div>
            </motion.div>

            {/* Box 3: Cuisine Style (1 Col) */}
            <motion.div 
              className="glow-card group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D] p-8 flex flex-col justify-between h-[360px] cursor-pointer hover:border-gold-sunset/20 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:scale-105 group-hover:opacity-25 transition-all duration-700 ease-out" 
                style={{ backgroundImage: `url('/images/bento-food.jpg')`, backgroundColor: '#0A0A0A' }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent z-0" />

              <div className="relative z-10 self-start bg-white/5 border border-white/10 rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-white/85">
                Mutfak Kültürü
              </div>
              <div className="relative z-10 mt-auto">
                <Sparkles className="h-6 w-6 text-gold-sunset mb-3" />
                <h3 className="text-xl font-bold text-white mb-2">Doğu & Batı Sentezi</h3>
                <p className="text-white/50 text-xs font-light leading-relaxed">
                  Anadolu’nun kadim kebap kültürü, Ege’nin taze deniz ürünleri ve meze mirası şeflerimizin modern dokunuşlarıyla tabağınızda.
                </p>
              </div>
            </motion.div>

            {/* Box 4: Facilities/Services Grid (2 Cols on desktop) */}
            <motion.div 
              className="glow-card md:col-span-2 rounded-2xl border border-white/10 bg-[#0D0D0D] p-8 md:p-10 flex flex-col justify-between h-[360px] hover:border-gold-sunset/20 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            >
              <div>
                <span className="bg-white/5 border border-white/10 rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-white/85">
                  Hizmet Kalitesi
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-6 mb-2">Misafirlerimiz İçin Her Detay Düşünüldü</h3>
                <p className="text-white/50 text-xs font-light max-w-lg leading-relaxed">
                  Ararat Terrace ekibi olarak en üst standartlarda konfor ve kusursuz servis sunmak için hazırız.
                </p>
              </div>

              {/* Facilities Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <div className="flex flex-col items-start p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                  <Wine className="h-5 w-5 text-gold-sunset mb-2" />
                  <span className="text-[11px] font-bold text-white">Full Bar</span>
                  <span className="text-[9px] text-white/40 mt-0.5">Zengin Kav & Kokteyller</span>
                </div>
                <div className="flex flex-col items-start p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                  <Wifi className="h-5 w-5 text-gold-sunset mb-2" />
                  <span className="text-[11px] font-bold text-white">Ücretsiz Wi-Fi</span>
                  <span className="text-[9px] text-white/40 mt-0.5">Yüksek Hızlı Bağlantı</span>
                </div>
                <div className="flex flex-col items-start p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                  <Compass className="h-5 w-5 text-gold-sunset mb-2" />
                  <span className="text-[11px] font-bold text-white">Açık Teras</span>
                  <span className="text-[9px] text-white/40 mt-0.5">Isıtmalı & Kış Bahçesi</span>
                </div>
                <div className="flex flex-col items-start p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                  <Info className="h-5 w-5 text-gold-sunset mb-2" />
                  <span className="text-[11px] font-bold text-white">Erişilebilirlik</span>
                  <span className="text-[9px] text-white/40 mt-0.5">Asansör & Engelsiz Alan</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Signature Menu Section */}
      <section id="menu" className="py-24 md:py-32 relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="flex flex-col items-center text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-sunset flex items-center gap-1.5">
              <Award className="h-4 w-4" /> İMZA LEZZETLERİMİZ
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-3">
              Karakter Sahibi Gurme Tabaklar
            </h2>
            <p className="text-white/50 text-xs sm:text-sm max-w-lg mt-4 font-light leading-relaxed">
              Taze, yerel ve mevsimlik malzemelerle hazırlanan, hem göze hem damağa hitap eden Ararat spesiyalleri.
            </p>

            {/* Menu Tabs */}
            <div className="mt-8 flex flex-wrap justify-center gap-2 p-1 border border-white/10 bg-white/5 rounded-full backdrop-blur-sm">
              <button 
                onClick={() => setActiveMenuTab("all")}
                className={cn(
                  "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300",
                  activeMenuTab === "all" ? "bg-gold-sunset text-black" : "text-white/60 hover:text-white"
                )}
              >
                Hepsi
              </button>
              <button 
                onClick={() => setActiveMenuTab("starters")}
                className={cn(
                  "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300",
                  activeMenuTab === "starters" ? "bg-gold-sunset text-black" : "text-white/60 hover:text-white"
                )}
              >
                Başlangıçlar
              </button>
              <button 
                onClick={() => setActiveMenuTab("mains")}
                className={cn(
                  "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300",
                  activeMenuTab === "mains" ? "bg-gold-sunset text-black" : "text-white/60 hover:text-white"
                )}
              >
                Kebap & Steak
              </button>
              <button 
                onClick={() => setActiveMenuTab("desserts")}
                className={cn(
                  "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300",
                  activeMenuTab === "desserts" ? "bg-gold-sunset text-black" : "text-white/60 hover:text-white"
                )}
              >
                Tatlı & İçecek
              </button>
            </div>
          </div>

          {/* Menu Items Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="glow-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D] hover:border-gold-sunset/25 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer relative"
                >
                  <div>
                    {/* Simulated High End Image Cover */}
                    <div className="relative h-56 w-full overflow-hidden bg-[#0A1128]/40 border-b border-white/5">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] to-transparent z-10" />
                      
                      {/* Image placeholder with elegant patterns */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-0 bg-gradient-to-br from-bosphorus-blue/30 via-black to-[#050505] transition-transform duration-700 group-hover:scale-105">
                        <Wine className="h-8 w-8 text-gold-sunset/20 mb-2 group-hover:text-gold-sunset/40 transition-colors" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white/20 group-hover:text-white/40">Görsel Sunum</span>
                      </div>
                      
                      {item.tag && (
                        <span className="absolute top-4 left-4 z-20 rounded bg-gold-sunset px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-black">
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-lg font-bold text-white group-hover:text-gold-sunset transition-colors duration-300">
                          {item.name}
                        </h3>
                        <span className="text-md font-bold text-gold-sunset shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-3 text-xs text-white/50 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 mt-2">
                    <div className="w-full flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-white/40 group-hover:text-gold-sunset transition-colors">
                      <span>Rezervasyon Masası Tercihi</span>
                      <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="flex justify-center mt-12">
            <span className="text-xs text-white/40 flex items-center gap-1.5 bg-white/5 px-4 py-2 border border-white/5 rounded-full">
              <Info className="h-4 w-4 text-gold-sunset" /> Alerjen durumları veya özel diyet gereksinimleriniz için lütfen servis personelini bilgilendiriniz.
            </span>
          </div>

        </div>
      </section>

      {/* Social Proof & Reviews (Infinite Marquee) */}
      <section id="yorumlar" className="py-24 md:py-32 relative z-10 border-t border-white/5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 md:px-12 mb-16">
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-sunset flex items-center gap-1.5">
              <Star className="h-4 w-4" /> MİSAFİR DENEYİMLERİ
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-3">
              Misafirlerimizin Kaleminden Ararat
            </h2>
            <p className="text-white/50 text-xs sm:text-sm max-w-lg mt-4 font-light leading-relaxed">
              Google Maps, TripAdvisor ve diğer prestijli mecralardan alınan gerçek ve tarafsız misafir yorumları.
            </p>
          </div>
        </div>

        {/* Marquee Row 1 (Left Direction) */}
        <div className="relative flex w-full overflow-hidden py-3">
          <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
            {[...reviews, ...reviews].map((review, idx) => (
              <div 
                key={`m1-${idx}`} 
                className="w-[320px] sm:w-[380px] shrink-0 rounded-2xl border border-white/10 bg-[#0D0D0D] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gold-sunset/15 border border-gold-sunset/20 flex items-center justify-center text-xs font-bold text-gold-sunset">
                        {review.initial}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{review.name}</p>
                        <p className="text-[9px] text-white/40">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold-sunset text-gold-sunset" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-white/70 font-light leading-relaxed">
                    "{review.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Row 2 (Right Direction / Reverse) */}
        <div className="relative flex w-full overflow-hidden py-3 mt-4">
          <div className="flex w-max animate-marquee-reverse gap-6 hover:[animation-play-state:paused]">
            {[...reviews, ...reviews].reverse().map((review, idx) => (
              <div 
                key={`m2-${idx}`} 
                className="w-[320px] sm:w-[380px] shrink-0 rounded-2xl border border-white/10 bg-[#0D0D0D] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gold-sunset/15 border border-gold-sunset/20 flex items-center justify-center text-xs font-bold text-gold-sunset">
                        {review.initial}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{review.name}</p>
                        <p className="text-[9px] text-white/40">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold-sunset text-gold-sunset" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-white/70 font-light leading-relaxed">
                    "{review.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer & Interactive Booking Section */}
      <footer id="iletisim" className="relative z-10 border-t border-white/5 bg-[#050505] pt-24 pb-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-white/5">
            
            {/* Left Col: Info details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-[0.25em] text-white">ARARAT</span>
                <span className="text-[10px] font-medium tracking-[0.35em] text-gold-sunset -mt-1 uppercase">Terrace & Rooftop</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed max-w-sm font-light">
                Ayasofya ve Sultanahmet siluetinin büyüleyici birlikteliğinde, iki kıtanın asırlık mutfak kültürünü lüks ve zarafetle yeniden yorumluyoruz.
              </p>

              {/* Working Hours / Address */}
              <div className="space-y-4 pt-4 text-xs font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold-sunset shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Adres</p>
                    <p className="text-white/50 mt-1">Sultan Ahmet Mah., Torun Sok., No:3, 34122 Sultanahmet/İstanbul</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-gold-sunset shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Rezervasyon & İletişim</p>
                    <a href="tel:+905342999414" className="text-white/50 hover:text-gold-sunset block mt-1 transition-colors">
                      +90 534 299 94 14
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-gold-sunset shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Çalışma Saatleri</p>
                    <p className="text-white/50 mt-1">Her gün: 10:00 - 23:30</p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-4 pt-2">
                <a href="#" className="rounded-full bg-white/5 p-2.5 text-white/70 border border-white/10 hover:border-gold-sunset hover:text-gold-sunset transition-all">
                  <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a href="#" className="rounded-full bg-white/5 p-2.5 text-white/70 border border-white/10 hover:border-gold-sunset hover:text-gold-sunset transition-all">
                  <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Col: Map & CTA Panel */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              
              {/* Styled dark map layout placeholder */}
              <div className="rounded-2xl border border-white/10 bg-[#0D0D0D] overflow-hidden p-6 flex flex-col justify-between min-h-[260px] relative">
                <div className="absolute inset-0 bg-[#070707] z-0 opacity-80" />
                
                {/* Decorative map grid lines */}
                <div className="absolute inset-0 z-0 opacity-10" 
                  style={{
                    backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                  }}
                />
                
                <div className="relative z-10">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gold-sunset">Lokasyon Haritası</span>
                  <h4 className="text-sm font-bold text-white mt-1">Sultanahmet'in Kalbi</h4>
                  <p className="text-[11px] text-white/40 mt-1.5">Eski Saray / Torun Sokak mevkii, Ayasofya arkası.</p>
                </div>

                <div className="relative z-10 flex items-center justify-center my-6">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gold-sunset/35 rounded-full animate-ping pointer-events-none" />
                    <div className="h-4 w-4 bg-gold-sunset rounded-full border-2 border-black relative z-10" />
                  </div>
                </div>

                <a 
                  href="https://maps.google.com/?q=Ararat+Terrace+Restaurant"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative z-10 w-full text-center text-[10px] font-bold uppercase tracking-wider text-gold-sunset border border-gold-sunset/20 rounded-full py-2 bg-gold-sunset/5 hover:bg-gold-sunset hover:text-black transition-colors duration-300"
                >
                  Yol Tarifi Al
                </a>
              </div>

              {/* Call-to-action Block */}
              <div className="rounded-2xl border border-gold-sunset/20 bg-gradient-to-b from-[#0F0E0A] to-[#050505] p-6 flex flex-col justify-between min-h-[260px]">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gold-sunset flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Unutulmaz Akşamlar
                  </span>
                  <h4 className="text-lg font-bold text-white mt-2 leading-snug">Gelin, bu deneyimi birlikte yaşayalım.</h4>
                  <p className="text-[11px] text-white/50 mt-2 font-light leading-relaxed">
                    Manzaraya karşı en iyi masaları garantilemek için rezervasyonunuzu online gerçekleştirebilirsiniz.
                  </p>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full text-center rounded-full bg-gold-sunset py-3 text-xs font-bold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:bg-gold-hover transition-colors"
                >
                  Şimdi Masa Ayır
                </button>
              </div>

            </div>

          </div>

          {/* Copyright section */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/30 font-light gap-4">
            <p>© {new Date().getFullYear()} Ararat Terrace Restaurant & Rooftop. Tüm Hakları Saklıdır.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold-sunset transition-colors">Gizlilik Politikası</a>
              <a href="#" className="hover:text-gold-sunset transition-colors">Kullanım Koşulları</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Reservation Stepper Modal */}
      <ReservationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </div>
  );
}
