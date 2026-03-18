import { useState } from "react";
import { motion } from "motion/react";
import { Leaf, Heart, Dog, Utensils, Instagram, MapPin, Clock, Phone, BookOpen, Globe } from "lucide-react";
import botanicalImg1 from './img/botanical-1.png';
import botanicalImg2 from './img/botanical-2.png';
import botanicalImg3 from './img/botanical-3.png';
import botanicalImg4 from './img/botanical-4.png';
import botanicalImg5 from './img/botanical-5.png';
import botanicalImg6 from './img/botanical-6.png';
import imgA3 from './img/a3.jpg';
import imgA5 from './img/a5.jpg';
import imgC1 from './img/c1.jpg';
import imgC2 from './img/c2.jpg';
import imgC4 from './img/c4.jpg';
import logoKoaSvg from './img/logoKoasvg.svg';
import tropicalBackground from './img/tropicalBackground.png';
import carrossel1 from './img/carrossel1.png';
import carrossel2 from './img/carrossel2.png';
import carrossel3 from './img/carrossel3.png';
import carrossel4 from './img/carrossel4.png';
import carrossel5 from './img/carrossel5.png';

const translations = {
  pt: {
    nav: { space: "O Espaço", menu: "Menu", inspiration: "Inspiração", location: "Localização", book: "Reservar" },
    hero: { welcome: "Bem-vindo ao paraíso na Caparica", title1: "KOA Brunch", title2: "Caparica", subtitle: "Um refúgio tropical onde o frescor da Costa de Caparica encontra o aconchego de um ambiente botânico inspirado na natureza." },
    features: { pet: "Pet Friendly", vegan: "Opções Veganas", fresh: "Comida Fresca" },
    about: { title: "Aconchego, Frescor e", titleSpan: "Vida Tropical", desc: "O KOA é mais do que um brunch – é uma experiência sensorial. Nossa área externa exuberante, repleta de plantas e natureza, cria um espaço acolhedor e tropical onde o tempo abranda. Entre madeiras naturais, flores vibrantes e a brisa do mar, encontre seu refúgio.", card1Title: "Feito na Hora", card1Desc: "Cada prato é preparado com ingredientes frescos e locais, garantindo o máximo sabor.", card2Title: "Pet Friendly", card2Desc: "O seu melhor amigo é sempre bem-vindo no nosso terraço tropical." },
    sketchbook: { label: "Nosso Refúgio", title: "A Beleza da Natureza na Beira-Mar", desc: "Nossa área externa é um verdadeiro jardim tropical! Plantas exuberantes, flores vibrantes e uma atmosfera natural e acolhedora criam o cenário perfeito para apreciar cada detalhe. Cada canto foi pensado para trazer a essência da natureza para o seu brunch.", note1: "Plantas que florescem o ano inteiro...", note2: "*Um paraíso verde na Costa de Caparica*", sketch1: "Flora Tropical Local", sketch2: "Detalhes da Natureza" },
    menu: { title: "Para Começar...", items: { burrata: "Burrata c/ tomate cereja confitado e pesto. Acompanha c/ pão rústico", humus: "Húmus de grão de bico c/ grão crocante e salsa. Acompanha c/ pão rústico", sweetPotato: "C/ Maionese de Tomilho" } },
    footer: { desc: "O seu brunch tropical na Costa de Caparica. Comida fresca, ambiente acolhedor e vibrações positivas.", where: "Onde Estamos", address: "R. João Inácio 22B, Costa de Caparica, Portugal. A poucos passos da praia.", hours: "Terça - Domingo. 09:00 - 17:00", newsletter: "Newsletter Tropical", newsletterDesc: "Subscreva para receber novidades e eventos especiais.", rights: "Todos os direitos reservados." },
    toucan: "Olá! Já provou o nosso Açaí?"
  },
  en: {
    nav: { space: "The Space", menu: "Menu", inspiration: "Inspiration", location: "Location", book: "Book Now" },
    hero: { welcome: "Welcome to paradise in Caparica", title1: "KOA Brunch", title2: "Caparica", subtitle: "A tropical refuge where the freshness of Costa de Caparica meets the warmth of a botanical environment inspired by nature." },
    features: { pet: "Pet Friendly", vegan: "Vegan Options", fresh: "Fresh Food" },
    about: { title: "Warmth, Freshness and", titleSpan: "Tropical Life", desc: "KOA is more than just brunch – it's a sensory experience. Our lush outdoor area, filled with plants and nature, creates a welcoming and tropical space where time slows down. Between natural woods, vibrant flowers and the sea breeze, find your refuge.", card1Title: "Freshly Made", card1Desc: "Each dish is prepared with fresh, local ingredients, ensuring maximum flavor.", card2Title: "Pet Friendly", card2Desc: "Your best friend is always welcome on our tropical terrace." },
    sketchbook: { label: "Our Refuge", title: "The Beauty of Nature by the Sea", desc: "Our outdoor area is a true tropical garden! Lush plants, vibrant flowers and a natural, welcoming atmosphere create the perfect setting to appreciate every detail. Every corner was designed to bring the essence of nature to your brunch.", note1: "Plants that bloom year-round...", note2: "*A green paradise on the Costa de Caparica*", sketch1: "Local Tropical Flora", sketch2: "Nature's Details" },
    menu: { title: "To Begin...", items: { burrata: "Burrata w/ confit cherry tomatoes and pesto. Served w/ rustic bread", humus: "Chickpea hummus w/ crunchy chickpeas and parsley. Served w/ rustic bread", sweetPotato: "W/ Thyme Mayonnaise" } },
    footer: { desc: "Your tropical brunch in Costa de Caparica. Fresh food, cozy atmosphere and positive vibes.", where: "Where We Are", address: "R. João Inácio 22B, Costa de Caparica, Portugal. A few steps from the beach.", hours: "Tuesday - Sunday. 09:00 - 17:00", newsletter: "Tropical Newsletter", newsletterDesc: "Subscribe to receive news and special events.", rights: "All rights reserved." },
    toucan: "Hello! Have you tried our Açaí?"
  }
};

const BotanicalIllustration = ({ src, className, delay = 0, opacity = 0.4, label }: { src: string, className: string, delay?: number, opacity?: number, label?: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.5, delay }}
    className={`absolute z-0 pointer-events-none ${className}`}
  >
    <img
      src={src}
      className="illustration-float animate-sway"
      style={{ opacity }}
      referrerPolicy="no-referrer"
    />
    {label && (
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        transition={{ delay: delay + 1 }}
        className="handwritten text-sm absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap"
      >
        {label}
      </motion.span>
    )}
  </motion.div>
);

const ToucanWatercolor = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full" style={{ filter: 'drop-shadow(3px 8px 12px rgba(0,0,0,0.15))' }}>
    {/* Body */}
    <ellipse cx="100" cy="120" rx="45" ry="50" fill="#1a1a1a" opacity="0.85"/>
    {/* Head */}
    <circle cx="100" cy="70" r="35" fill="#1a1a1a" opacity="0.85"/>
    {/* Eye ring */}
    <circle cx="115" cy="65" r="12" fill="#FFD700" opacity="0.9"/>
    {/* Eye */}
    <circle cx="115" cy="65" r="8" fill="#000" opacity="0.95"/>
    <circle cx="116" cy="63" r="3" fill="#FFF"/>
    {/* Beak - Large and colorful */}
    <path d="M 135 70 L 180 65 Q 190 70 180 85 L 135 85 Z" fill="#FF6B35" opacity="0.9"/>
    <path d="M 180 65 L 185 62 L 185 88 L 180 85" fill="#FF8C42" opacity="0.8"/>
    {/* Beak pattern */}
    <path d="M 145 73 L 165 70" stroke="#FFD700" strokeWidth="2" opacity="0.6" fill="none"/>
    {/* Wing */}
    <ellipse cx="75" cy="120" rx="25" ry="45" fill="#2a7f1e" opacity="0.8" transform="rotate(-15 75 120)"/>
    {/* Wing highlight */}
    <path d="M 65 100 Q 75 95 85 110" stroke="#A8C69F" strokeWidth="3" fill="none" opacity="0.6"/>
    {/* Chest color */}
    <ellipse cx="100" cy="110" rx="35" ry="40" fill="#FF6B35" opacity="0.7"/>
    {/* Tail feathers */}
    <path d="M 65 150 Q 50 160 55 180" stroke="#2a7f1e" strokeWidth="8" opacity="0.8" fill="none" strokeLinecap="round"/>
    <path d="M 100 165 Q 95 185 105 195" stroke="#2a7f1e" strokeWidth="8" opacity="0.8" fill="none" strokeLinecap="round"/>
    <path d="M 135 150 Q 155 160 150 180" stroke="#2a7f1e" strokeWidth="8" opacity="0.8" fill="none" strokeLinecap="round"/>
    {/* Legs */}
    <line x1="90" y1="165" x2="90" y2="190" stroke="#444" strokeWidth="3" opacity="0.8"/>
    <line x1="110" y1="165" x2="110" y2="190" stroke="#444" strokeWidth="3" opacity="0.8"/>
    {/* Feet */}
    <g opacity="0.8">
      <line x1="85" y1="190" x2="95" y2="190" stroke="#444" strokeWidth="2"/>
      <line x1="105" y1="190" x2="115" y2="190" stroke="#444" strokeWidth="2"/>
    </g>
    {/* Watercolor effect with soft wash */}
    <circle cx="100" cy="130" r="80" fill="none" stroke="#FFD700" strokeWidth="1" opacity="0.1"/>
  </svg>
);

const botanicalImages = {
  pineapple: "https://storage.googleapis.com/static.antigravity.ai/as/65/1.png",
  epiphyllum: "https://storage.googleapis.com/static.antigravity.ai/as/65/2.png",
  heliconia: "https://storage.googleapis.com/static.antigravity.ai/as/65/3.png",
  aechmea: "https://storage.googleapis.com/static.antigravity.ai/as/65/4.png",
  cattleya: "https://storage.googleapis.com/static.antigravity.ai/as/65/5.png",
  strelitzia: "https://storage.googleapis.com/static.antigravity.ai/as/65/6.png"
};

const localBotanicalImages = {
  img1: botanicalImg1,
  img2: botanicalImg2,
  img3: botanicalImg3,
  img4: botanicalImg4,
  img5: botanicalImg5,
  img6: botanicalImg6
};

const ParallaxSection = ({ src, height = "h-[60vh]", localSrc = false, backgroundSize = "cover" }: { src: string, height?: string, localSrc?: boolean, backgroundSize?: string }) => {
  const bgSrc = localSrc ? src : src;
  return (
    <div 
      className={`relative ${height} w-full bg-fixed bg-center bg-no-repeat z-0 overflow-hidden`}
      style={{ backgroundImage: `url(${bgSrc})`, backgroundAttachment: 'fixed', backgroundSize }}
    >
      <div className="parallax-overlay"></div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<"pt" | "en">("pt");
  const t = translations[lang];

  return (
    <div className="min-h-screen botanical-bg selection:bg-koa-terracotta/30 relative overflow-x-hidden">
      {/* Decorative Botanical Illustrations */}
      
      <BotanicalIllustration 
        src={botanicalImages.pineapple} 
        className="absolute -top-20 -left-20 w-96 rotate-12"
        opacity={0.8}
        label="Ananas comosus"
      />
      
      <BotanicalIllustration 
        src={botanicalImages.heliconia} 
        className="absolute top-1/4 -right-32 w-[500px] -rotate-12"
        delay={0.5}
        opacity={0.8}
        label="Heliconia psittacorum"
      />

      <BotanicalIllustration 
        src={botanicalImages.cattleya} 
        className="absolute bottom-1/4 -left-40 w-[600px] rotate-12"
        delay={0.8}
        opacity={0.8}
        label="Cattleya Orchidaceae"
      />

      {/* Local Botanical Visual Elements */}
      <motion.div 
        className="absolute top-1/3 right-10 w-96 opacity-50 pointer-events-none"
        animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <img src={localBotanicalImages.img3} alt="botanical-3" className="w-full" referrerPolicy="no-referrer" />
      </motion.div>

      <motion.div 
        className="absolute bottom-1/3 left-20 w-80 opacity-40 pointer-events-none"
        animate={{ y: [0, 20, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      >
        <img src={localBotanicalImages.img5} alt="botanical-5" className="w-full" referrerPolicy="no-referrer" />
      </motion.div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-3 flex justify-between items-center bg-koa-offwhite/80 backdrop-blur-sm border-b border-koa-foliage/5" style={{ backgroundImage: `url(${tropicalBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="flex items-center gap-2">
          <img src={logoKoaSvg} alt="KOA Logo" className="h-24 w-auto" />
        </div>
        <div className="hidden md:flex items-center gap-8 font-serif text-2xl">
          <a href="#about" className="text-koa-foliage hover:text-koa-terracotta transition-colors">{t.nav.space}</a>
          <a href="#menu" className="text-koa-foliage hover:text-koa-terracotta transition-colors">{t.nav.menu}</a>
          <a href="#sketchbook" className="text-koa-foliage hover:text-koa-terracotta transition-colors">{t.nav.inspiration}</a>
          <a href="#location" className="text-koa-foliage hover:text-koa-terracotta transition-colors">{t.nav.location}</a>
          
          <div className="flex items-center gap-2 ml-4 border-l border-koa-sand pl-4">
            <Globe size={16} className="text-koa-foliage/50" />
            <button 
              onClick={() => setLang("pt")} 
              className={`text-sm transition-colors ${lang === "pt" ? "text-koa-terracotta font-bold" : "text-koa-foliage/50 hover:text-koa-foliage"}`}
            >
              PT
            </button>
            <span className="text-koa-sand">|</span>
            <button 
              onClick={() => setLang("en")} 
              className={`text-sm transition-colors ${lang === "en" ? "text-koa-terracotta font-bold" : "text-koa-foliage/50 hover:text-koa-foliage"}`}
            >
              EN
            </button>
          </div>
        </div>
        <button className="bg-koa-foliage text-koa-offwhite px-6 py-2 rounded-full font-serif text-lg hover:bg-koa-terracotta transition-all shadow-md">
          {t.nav.book}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-fixed bg-center bg-no-repeat bg-cover opacity-20"
            style={{ backgroundImage: `url(${botanicalImages.epiphyllum})` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-koa-offwhite/0 via-koa-offwhite/50 to-koa-offwhite"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <span className="text-koa-terracotta font-serif italic text-xl md:text-2xl mb-4 block">{t.hero.welcome}</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-koa-foliage leading-none mb-6">
            {t.hero.title1} <br />
            <span className="text-koa-terracotta italic">{t.hero.title2}</span>
          </h1>
          <p className="text-lg md:text-xl text-koa-foliage/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-koa-mint/20 rounded-full text-koa-foliage border border-koa-mint/30">
              <Dog size={18} />
              <span className="text-sm font-medium">{t.features.pet}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-koa-yellow/20 rounded-full text-koa-foliage border border-koa-yellow/30">
              <Leaf size={18} />
              <span className="text-sm font-medium">{t.features.vegan}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-koa-coral/20 rounded-full text-koa-foliage border border-koa-coral/30">
              <Utensils size={18} />
              <span className="text-sm font-medium">{t.features.fresh}</span>
            </div>
          </div>
        </motion.div>

        {/* Surprise Toucan Mascot */}
        <motion.div 
          className="absolute bottom-10 right-10 md:right-20 z-20 w-32 md:w-48 animate-float"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="relative group cursor-pointer">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/2619/2619245.png" 
              alt="Toucan Mascot" 
              className="w-full h-auto drop-shadow-xl filter sepia-[0.2]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-12 -left-12 bg-white p-3 rounded-2xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity text-sm font-serif italic text-koa-foliage border border-koa-sand">
              "{t.toucan}"
            </div>
          </div>
        </motion.div>
      </section>

      {/* Atmosphere Section */}
      <section id="about" className="py-24 px-6 bg-koa-beige/30 relative">
        <BotanicalIllustration 
          src={botanicalImages.strelitzia} 
          className="absolute top-0 left-0 w-64 opacity-40"
        />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src={imgC1} 
                alt="KOA Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square rounded-3xl overflow-hidden shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-500 border-8 border-koa-offwhite">
              <img 
                src={imgC4} 
                alt="KOA Details" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-serif text-koa-foliage leading-tight">
              {t.about.title} <br />
              <span className="sketch-text">{t.about.titleSpan}</span>
            </h2>
            <p className="text-lg text-koa-foliage/80 font-light leading-relaxed">
              {t.about.desc}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 glass-card rounded-2xl space-y-3 border-l-4 border-l-koa-coral">
                <Heart className="text-koa-coral" />
                <h3 className="font-serif text-xl">{t.about.card1Title}</h3>
                <p className="text-sm text-koa-foliage/70">{t.about.card1Desc}</p>
              </div>
              <div className="p-6 glass-card rounded-2xl space-y-3 border-l-4 border-l-koa-wood">
                <Dog className="text-koa-wood" />
                <h3 className="font-serif text-xl">{t.about.card2Title}</h3>
                <p className="text-sm text-koa-foliage/70">{t.about.card2Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Botanical Parallax Section */}
      <ParallaxSection src={localBotanicalImages.img1} height="h-[45vh]" localSrc={true} backgroundSize="cover" />

      {/* Sketchbook Section */}
      <section id="sketchbook" className="py-24 px-6 relative bg-koa-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2 space-y-6">
              <div className="flex items-center gap-3 text-koa-terracotta">
                <BookOpen size={24} />
                <span className="font-serif italic text-xl">{t.sketchbook.label}</span>
              </div>
              <h2 className="text-5xl font-serif text-koa-foliage">{t.sketchbook.title}</h2>
              <p className="text-koa-foliage/70 font-light leading-relaxed">
                {t.sketchbook.desc}
              </p>
              <div className="flex gap-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-koa-coral/20 flex items-center justify-center text-koa-coral">
                  <Leaf size={20} />
                </div>
                <div className="w-12 h-12 rounded-full bg-koa-yellow/20 flex items-center justify-center text-koa-yellow">
                  <Leaf size={20} />
                </div>
                <div className="w-12 h-12 rounded-full bg-koa-mint/20 flex items-center justify-center text-koa-mint">
                  <Leaf size={20} />
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4 relative">
              {/* Handwritten notes */}
              <div className="absolute -top-10 -right-10 handwritten text-sm rotate-12 pointer-events-none select-none hidden lg:block opacity-60">
                {t.sketchbook.note1}
              </div>
              <div className="absolute -bottom-10 -left-10 handwritten text-xs -rotate-6 pointer-events-none select-none hidden lg:block opacity-40">
                {t.sketchbook.note2}
              </div>

              {/* Tucano Watercolor */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="col-span-2 w-48 h-48 mx-auto mb-4"
              >
                <div className="p-4 bg-gradient-to-br from-koa-yellow/10 to-transparent rounded-lg">
                  <ToucanWatercolor />
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="bg-koa-beige p-2 shadow-xl rounded-sm border border-koa-sand/50 relative"
              >
                <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-koa-terracotta/20"></div>
                <img 
                  src={imgA3} 
                  alt="A3 Image" 
                  className="w-full aspect-[3/4] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="handwritten text-[10px] mt-2 text-center opacity-60">{t.sketchbook.sketch1}</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-koa-beige p-2 shadow-xl rounded-sm border border-koa-sand/50 mt-8 relative"
              >
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b border-l border-koa-terracotta/20"></div>
                <img 
                  src={imgA5} 
                  alt="A5 Image" 
                  className="w-full aspect-[3/4] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="handwritten text-[10px] mt-2 text-center opacity-60">{t.sketchbook.sketch2}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Botanical Section with Visual Elements */}
      <div className="relative py-12 bg-gradient-to-b from-koa-offwhite to-koa-beige/50 overflow-hidden">
        <motion.div 
          className="absolute top-10 left-10 w-80 opacity-40"
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        >
          <img src={localBotanicalImages.img4} alt="botanical-4" className="w-full" referrerPolicy="no-referrer" />
        </motion.div>
        <motion.div 
          className="absolute bottom-20 right-5 w-72 opacity-35"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 9, repeat: Infinity, delay: 2 }}
        >
          <img src={localBotanicalImages.img2} alt="botanical-2" className="w-full" referrerPolicy="no-referrer" />
        </motion.div>
      </div>

      <ParallaxSection src={localBotanicalImages.img2} height="h-[40vh]" localSrc={true} backgroundSize="cover" />

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 relative">
        <BotanicalIllustration 
          src={botanicalImages.heliconia} 
          className="absolute bottom-0 right-0 w-80"
          opacity={0.4}
        />
        <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
          <h2 className="text-5xl font-serif text-koa-foliage mb-4">{t.menu.title}</h2>
          <div className="handwritten text-xl opacity-60">Handcrafted with love</div>
        </div>
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start relative z-10">
          <div className="space-y-8">
            <div className="flex justify-between items-end border-b border-koa-sand pb-4 group cursor-pointer">
              <div className="space-y-1">
                <h3 className="text-2xl font-serif text-koa-foliage group-hover:text-koa-terracotta transition-colors">BURRATA</h3>
                <p className="text-xs text-koa-foliage/60 uppercase tracking-widest">{t.menu.items.burrata}</p>
              </div>
              <span className="text-xl font-serif text-koa-foliage">10.00€</span>
            </div>
            <div className="flex justify-between items-end border-b border-koa-sand pb-4 group cursor-pointer">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-serif text-koa-foliage group-hover:text-koa-terracotta transition-colors">HÚMUS</h3>
                  <Leaf size={14} className="text-koa-mint" />
                </div>
                <p className="text-xs text-koa-foliage/60 uppercase tracking-widest">{t.menu.items.humus}</p>
              </div>
              <span className="text-xl font-serif text-koa-foliage">6.00€</span>
            </div>
            <div className="flex justify-between items-end border-b border-koa-sand pb-4 group cursor-pointer">
              <div className="space-y-1">
                <h3 className="text-2xl font-serif text-koa-foliage group-hover:text-koa-terracotta transition-colors">GUACAMOLE</h3>
                <p className="text-xs text-koa-foliage/60 uppercase tracking-widest">Nachos w/ Guacamole</p>
              </div>
              <span className="text-xl font-serif text-koa-foliage">6.00€</span>
            </div>
            <div className="flex justify-between items-end border-b border-koa-sand pb-4 group cursor-pointer">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-serif text-koa-foliage group-hover:text-koa-terracotta transition-colors">BATATA DOCE FRITA</h3>
                  <Leaf size={14} className="text-koa-mint" />
                </div>
                <p className="text-xs text-koa-foliage/60 uppercase tracking-widest">{t.menu.items.sweetPotato}</p>
              </div>
              <span className="text-xl font-serif text-koa-foliage">5.00€</span>
            </div>
          </div>

          <div className="relative group">
            <div className="aspect-square rounded-full overflow-hidden border-8 border-koa-sand/30 p-4">
              <img 
                src={imgC2} 
                alt="Menu Preview" 
                className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-koa-foliage text-koa-offwhite p-6 rounded-full shadow-xl rotate-12">
              <span className="font-serif text-2xl">New!</span>
            </div>
          </div>
        </div>

        <div className="mt-20 max-w-4xl mx-auto p-8 bg-koa-foliage text-koa-offwhite rounded-3xl flex flex-wrap justify-center gap-8 text-sm uppercase tracking-widest relative z-10">
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-koa-yellow rounded-full"></div> Contém Oleaginosas</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-koa-coral rounded-full"></div> Picante</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-koa-mint rounded-full"></div> Vegan</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-koa-rose rounded-full"></div> Sem Glúten</div>
        </div>
      </section>

      {/* Visual Botanical Separator */}
      <ParallaxSection src={localBotanicalImages.img3} height="h-[50vh]" localSrc={true} backgroundSize="cover" />

      {/* Gallery Section */}
      <section className="py-24 bg-koa-beige/20 overflow-hidden relative">
        {/* Floating Botanical Elements */}
        <motion.div 
          className="absolute top-20 right-20 w-96 opacity-30 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <img src={localBotanicalImages.img6} alt="botanical-6" className="w-full" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-10 w-80 opacity-25 pointer-events-none"
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        >
          <img src={localBotanicalImages.img1} alt="botanical-1" className="w-full" referrerPolicy="no-referrer" />
        </motion.div>

        <div className="flex gap-6 animate-marquee whitespace-nowrap">
          {[
            carrossel1,
            carrossel2,
            carrossel3,
            carrossel4,
            carrossel5,
            carrossel1
          ].map((img, index) => (
            <div key={index} className="w-80 md:w-[450px] aspect-[4/3] flex-shrink-0 rounded-3xl overflow-hidden shadow-lg">
              <img 
                src={img} 
                alt={`Gallery ${index}`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Location & Footer */}
      <footer id="location" className="bg-koa-foliage text-koa-offwhite pt-24 pb-12 px-6 relative overflow-hidden">
        <BotanicalIllustration 
          src={botanicalImages.strelitzia} 
          className="absolute top-0 right-0 w-64 invert"
          opacity={0.1}
        />

        {/* Botanical Footer Decorations */}
        <motion.div 
          className="absolute top-10 left-5 w-64 opacity-20 pointer-events-none"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <img src={localBotanicalImages.img4} alt="botanical-4" className="w-full" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div 
          className="absolute bottom-20 right-10 w-72 opacity-20 pointer-events-none"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        >
          <img src={localBotanicalImages.img5} alt="botanical-5" className="w-full" referrerPolicy="no-referrer" />
        </motion.div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 mb-16 relative z-10">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Leaf className="text-koa-mint w-8 h-8" />
              <span className="font-serif text-3xl font-semibold tracking-tight">KOA</span>
            </div>
            <p className="text-koa-offwhite/70 font-light">
              {t.footer.desc}
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-koa-terracotta transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-koa-terracotta transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-2xl">{t.footer.where}</h3>
            <div className="space-y-4 text-koa-offwhite/70">
              <div className="flex items-start gap-3">
                <MapPin className="text-koa-yellow flex-shrink-0" />
                <p>{t.footer.address}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-koa-yellow flex-shrink-0" />
                <p>{t.footer.hours}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-2xl">{t.footer.newsletter}</h3>
            <p className="text-koa-offwhite/70 text-sm">{t.footer.newsletterDesc}</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/10 border border-white/20 rounded-full px-6 py-3 flex-grow focus:outline-none focus:border-koa-mint"
              />
              <button className="bg-koa-mint text-koa-foliage px-6 py-3 rounded-full font-medium hover:bg-koa-yellow transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/10 text-center text-koa-offwhite/40 text-sm">
          <p>© 2026 KOA Brunch Caparica. {t.footer.rights}</p>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
