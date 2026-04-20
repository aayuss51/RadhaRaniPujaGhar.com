/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Facebook,
  Youtube, 
  ChevronRight, 
  Star, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Truck,
  Package
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useRef } from "react";
import founderImage from "./image/OwnerImage.jpg";
import hangsaJodaImage from "./image/Hangsa Joda.jpg";
import ladduGopalImage from "./image/Laddu Gopal Set .jpg";
import aastaLaxmiKalashImage from "./image/Aasta Laxmi Kalash .jpg";
import panchaMukhiHanumanImage from "./image/Pancha Mukhi Hanuman .jpg";
import thakaliSetImage from "./image/Thakali set vada.jpg";
import crystalKachuwaImage from "./image/Cyrstal Kachuwa.jpg";
import dolphinVastuImage from "./image/VASTU Dolphin.jpg";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Send, MessageCircle } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Hangsa Joda",
    category: "Vastu",
    description: "A beautiful Vastu product specifically designed to enhance relationships, love, and bring peace to your home.",
    image: hangsaJodaImage,
    price: "Premium Range"
  },
  {
    id: 2,
    name: "Aasta Laxmi Kalash",
    category: "Utensils",
    description: "A beautifully crafted sacred Kalash embodying the eight forms of Goddess Laxmi to attract boundless wealth, prosperity, and abundance.",
    image: aastaLaxmiKalashImage,
    price: "Prosperity"
  },
  {
    id: 3,
    name: "Pancha Mukhi Hanuman",
    category: "MURTI",
    description: "Fierce and powerful Pancha Mukhi Hanuman idol, believed to strictly protect your home and fight off all negative energies.",
    image: panchaMukhiHanumanImage,
    price: "Protector"
  },
  {
    id: 4,
    name: "Laddu Gopal Set",
    category: "MURTI",
    description: "Beautiful brass idol set of Laddu Gopal (Baal Krishna), bringing love, childlike innocence, and divine blessings to your home.",
    image: ladduGopalImage,
    price: "Expert Choice"
  },
  {
    id: 5,
    name: "Thakali set vada",
    category: "Utensils",
    description: "A premium handcrafted brass Thakali dining set, featuring a signature large thali, beautifully curved katoris, and a matching traditional glass for an authentic Nepalese experience.",
    image: thakaliSetImage,
    price: "Handcrafted"
  },
  {
    id: 6,
    name: "Crystal Kachuwa",
    category: "VASTU",
    description: "A powerful Vastu remedy for career growth and longevity. This crystal tortoise helps balance positive energy and brings stability and prosperity to your home when placed in the North or East directions.",
    image: crystalKachuwaImage,
    price: "Auspicious"
  },
  {
    id: 7,
    name: "Dolphin Vastu",
    category: "VASTU",
    description: "A symbol of protection, peace, and harmony. This Vastu Dolphin pair is designed to improve relationships and bring positive, cheerful energy to your living space or children's room.",
    image: dolphinVastuImage,
    price: "Harmony"
  }
];

const testimonials = [
  {
    name: "Anjali Sharma",
    role: "Homeowner",
    content: "The quality of the Krishna murti I bought is exceptional. It has brought a new level of serenity to our home.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    rating: 5
  },
  {
    name: "Rajesh Gupta",
    role: "Vastu Consultant",
    content: "I always recommend Radha Rani Puja Ghar to my clients for authentic Vastu items. Their copper pyramids are the best.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    rating: 5
  },
  {
    name: "Sita Devi",
    role: "Devotee",
    content: "The most beautiful collection of spiritual items in Sunsari. The staff is very knowledgeable and helpful.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    rating: 5
  }
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return (
    <div ref={containerRef} className="min-h-screen bg-luxury selection:bg-gold selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-heading font-bold tracking-tight text-gold-dark">
              Radha Rani <span className="text-foreground">Puja Ghar</span>
            </span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8">
            {["Collection", "Export", "About", "Testimonials", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium uppercase tracking-widest hover:text-gold transition-colors"
              >
                {item}
              </a>
            ))}
            <a href="#contact">
              <Button className="bg-gold hover:bg-gold-dark text-white rounded-none px-8 uppercase tracking-widest text-xs h-11 pointer-events-none!">
                Contact Us
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ opacity, scale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2000&auto=format&fit=crop" 
            alt="Spiritual Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury via-transparent to-luxury" />
        </motion.div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Badge className="bg-gold/10 text-gold-dark border-gold/20 mb-6 px-4 py-1 rounded-full uppercase tracking-[0.2em] text-[10px]">
              Est. Inaruwa, Sunsari
            </Badge>
            <h1 className="text-6xl md:text-8xl font-heading font-light leading-[1.1] mb-8">
              Elevate Your <span className="italic text-gold">Spiritual</span> Space
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover a curated collection of exquisite Murtis and authentic Vastu items designed to bring harmony, peace, and prosperity to your home.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#collection" className="w-full sm:w-auto">
                <Button className="bg-gold hover:bg-gold-dark text-white rounded-none px-10 py-7 text-sm uppercase tracking-[0.2em] w-full pointer-events-none!">
                  Explore Collection
                </Button>
              </a>
              <a href="#contact" className="w-full sm:w-auto">
                <Button variant="outline" className="border-gold/30 text-gold-dark hover:bg-gold/5 rounded-none px-10 py-7 text-sm uppercase tracking-[0.2em] w-full pointer-events-none!">
                  Vastu Consultation
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold/60">Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* Featured Products */}
      <section id="collection" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-heading font-light mb-6">
                Our <span className="italic text-gold">Trending</span> Products
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Each piece in our collection is handpicked for its craftsmanship and spiritual significance. From traditional brass idols to modern Vastu remedies.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group border-none bg-transparent overflow-hidden rounded-none shadow-none">
                  <div className="relative aspect-[4/5] overflow-hidden mb-6">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-black border-none rounded-none uppercase tracking-widest text-[9px] px-3 py-1">
                      {product.category}
                    </Badge>
                  </div>
                  <CardContent className="p-0">
                    <h3 className="text-xl font-heading mb-2 group-hover:text-gold transition-colors">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 font-light">{product.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <Badge className="bg-gold/10 text-gold-dark hover:bg-gold/20 border border-gold/20 rounded-md px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
                        {product.price}
                      </Badge>
                      <ShoppingBag className="w-4 h-4 text-gold/40 group-hover:text-gold transition-colors cursor-pointer" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Section */}
      <section id="export" className="bg-secondary py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <Badge className="bg-gold/10 text-gold-dark border-gold/20 mb-6 px-4 py-1 rounded-full uppercase tracking-[0.2em] text-[10px]">
            International Shipping
          </Badge>
          <h2 className="text-4xl md:text-5xl font-heading font-light mb-6">
            Our <span className="italic text-gold">Global International Shipments</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-light">
            We take pride in exporting our sacred Murtis and spiritual items to devotees across the globe. Our products carry the essence of Nepal to every corner of the world.
          </p>
        </div>

        <div className="relative flex overflow-x-hidden">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex whitespace-nowrap gap-12 items-center py-4"
          >
            {[
              { name: "USA", flag: "🇺🇸", image: "" },
              { name: "UK", flag: "🇬🇧", image: "" },
              { name: "Australia", flag: "🇦🇺", image: "" },
              { name: "Canada", flag: "🇨🇦", image: "" },
              { name: "Japan", flag: "🇯🇵", image: "" },
              { name: "Germany", flag: "🇩🇪", image: "" },
              // Duplicate for seamless loop
              { name: "USA", flag: "🇺🇸", image: "" },
              { name: "UK", flag: "🇬🇧", image: "" },
              { name: "Australia", flag: "🇦🇺", image: "" },
              { name: "Canada", flag: "🇨🇦", image: "" },
              { name: "Japan", flag: "🇯🇵", image: "" },
              { name: "Germany", flag: "🇩🇪", image: "" }
            ].map((country, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/50 backdrop-blur-sm px-8 py-4 border border-gold/10 hover:border-gold/30 transition-colors shrink-0">
                {country.image ? (
                  <img src={country.image} alt={country.name} className="w-10 h-auto object-contain" />
                ) : (
                  <span className="text-4xl">{country.flag}</span>
                )}
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-gold-dark">{country.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Delivery Section */}
      <section id="delivery" className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gold/5 p-8 md:p-12 border border-gold/10">
                <svg
                  viewBox="0 0 800 450"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto drop-shadow-2xl"
                >
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    d="M50,150 L150,120 L300,100 L450,110 L600,140 L750,180 L720,280 L600,320 L450,340 L300,330 L150,300 L70,250 Z"
                    stroke="#D4AF37"
                    strokeWidth="2"
                    fill="#D4AF37"
                    fillOpacity="0.05"
                  />
                  
                  {[
                    { x: 150, y: 180, label: "Mahendranagar" },
                    { x: 300, y: 220, label: "Surkhet" },
                    { x: 450, y: 180, label: "Pokhara" },
                    { x: 550, y: 220, label: "Kathmandu" },
                    { x: 670, y: 250, label: "Inaruwa", main: true },
                    { x: 720, y: 200, label: "Ilam" },
                  ].map((point, i) => (
                    <g key={i}>
                      <motion.circle
                        initial={{ r: 0, opacity: 0 }}
                        whileInView={{ r: point.main ? 12 : 6, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1 + i * 0.2 }}
                        cx={point.x}
                        cy={point.y}
                        fill={point.main ? "#D4AF37" : "#000"}
                      />
                      {point.main && (
                        <motion.circle
                          animate={{ r: [12, 24, 12], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          cx={point.x}
                          cy={point.y}
                          fill="#D4AF37"
                        />
                      )}
                      <motion.text
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.5 + i * 0.2 }}
                        x={point.x}
                        y={point.y + (point.main ? 30 : 20)}
                        textAnchor="middle"
                        fill="#666"
                        className="text-[12px] font-medium uppercase tracking-tighter"
                      >
                        {point.label}
                      </motion.text>
                    </g>
                  ))}
                  
                  {[
                    { x: 150, y: 180 },
                    { x: 300, y: 220 },
                    { x: 450, y: 180 },
                    { x: 550, y: 220 },
                    { x: 720, y: 200 },
                  ].map((dest, i) => (
                    <motion.path
                      key={i}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.3 }}
                      viewport={{ once: true }}
                      transition={{ delay: 2, duration: 1.5 }}
                      d={`M670,250 Q${(670+dest.x)/2},${Math.min(250, dest.y)-50} ${dest.x},${dest.y}`}
                      stroke="#D4AF37"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      fill="none"
                    />
                  ))}
                </svg>
                
                <div className="absolute top-12 left-12">
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 bg-gold animate-ping rounded-full" />
                     <span className="text-[10px] uppercase tracking-widest text-gold-dark font-bold">Real-time Shipping</span>
                   </div>
                </div>
              </div>
            </motion.div>

            <div>
              <Badge className="bg-gold/10 text-gold-dark border-gold/20 mb-6 px-4 py-1 rounded-full uppercase tracking-[0.2em] text-[10px]">
                Nationwide Reach
              </Badge>
              <h2 className="text-4xl md:text-6xl font-heading font-light mb-8 leading-tight">
                Delivery <span className="italic text-gold">All Over</span> Nepal
              </h2>
              <p className="text-lg text-muted-foreground font-light mb-10 leading-relaxed">
                From the peaks of the Himalayas to the plains of the Terai, we ensure your sacred items reach you safely. Radha Rani Puja Ghar offers secure and fast delivery services to every corner of Nepal.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 border border-gold/10 hover:border-gold/30 transition-all">
                  <Package className="text-gold w-8 h-8 mb-4" />
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-2">Secure Packaging</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Multi-layer protective packaging for fragile Murti and glass items.</p>
                </div>
                <div className="p-6 border border-gold/10 hover:border-gold/30 transition-all">
                  <Truck className="text-gold w-8 h-8 mb-4" />
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-2">Fast Logistics</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Partnered with Nepal's leading courier services for timely arrival.</p>
                </div>
              </div>

              <div className="mt-12 flex items-center gap-4 text-gold-dark">
                 <div className="h-[1px] w-12 bg-gold/30" />
                 <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Inaruwa to Your Doorstep</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-luxury">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <Badge className="bg-gold/10 text-gold-dark border-gold/20 mb-6 px-4 py-1 rounded-full uppercase tracking-[0.2em] text-[10px]">
                Meet the Founder
              </Badge>
              <h2 className="text-4xl md:text-6xl font-heading font-light mb-8 leading-tight">
                Menuka <span className="italic text-gold">Sapkota</span>
              </h2>
              
              <div className="space-y-6 text-muted-foreground font-light leading-relaxed max-w-xl">
                <p>
                  Radha Rani Puja Ghar is more than just a store; it's a sanctuary for those seeking authentic spiritual connection. Founded in Inaruwa, Sunsari, we specialize in handpicked Murtis and Vastu items that bring divine harmony to your home.
                </p>
                <p>
                  Our mission is to preserve ancient Vedic traditions by providing masterfully crafted sacred items to every devotee.
                </p>
              </div>

              <div className="flex items-center gap-8 mt-12">
                <div className="flex flex-col">
                  <span className="text-3xl font-heading text-gold">10+</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Years of Trust</span>
                </div>
                <div className="h-10 w-[1px] bg-gold/20" />
                <div className="flex flex-col">
                  <span className="text-3xl font-heading text-gold">5000+</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Divine Homes</span>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 relative"
            >
              <div className="aspect-[4/5] overflow-hidden border-[12px] border-white shadow-2xl">
                <img 
                  src={founderImage} 
                  alt="Store Owner" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold p-6 text-white shadow-xl">
                <p className="text-xs uppercase tracking-[0.2em] font-bold mb-1">Founder & Owner</p>
                <p className="font-heading text-xl italic">Radha Rani Puja Ghar</p>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/5 rounded-full -z-10 animate-pulse" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-heading font-light mb-6">
            Voices of <span className="italic text-gold">Devotion</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our community about how Radha Rani Puja Ghar has helped them create sacred spaces in their homes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border border-gold/10 bg-white/50 backdrop-blur-sm rounded-none p-10 flex flex-col justify-between hover:border-gold/30 transition-colors shadow-none">
                <div>
                  <div className="flex gap-1 mb-8">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-lg font-heading italic leading-relaxed mb-8">"{t.content}"</p>
                </div>
                <div>
                  <Separator className="bg-gold/10 mb-6" />
                  <div className="flex items-center gap-4">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: i * 0.1 + 0.3, 
                        duration: 0.6,
                        ease: "easeOut"
                      }}
                      className="w-12 h-12 rounded-full overflow-hidden border border-gold/20"
                    >
                      <img 
                        src={t.avatar} 
                        alt={t.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    </motion.div>
                    <div>
                      <h4 className="font-bold uppercase tracking-widest text-xs">{t.name}</h4>
                      <p className="text-[10px] text-gold-dark uppercase tracking-widest mt-1">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <Badge className="bg-gold/10 text-gold-dark border-gold/20 mb-6 px-4 py-1 rounded-full uppercase tracking-[0.2em] text-[10px]">
                Get in Touch
              </Badge>
              <h2 className="text-4xl md:text-6xl font-heading font-light mb-8 leading-tight">
                Connect with the <span className="italic text-gold">Divine</span>
              </h2>
              <p className="text-muted-foreground font-light mb-12 leading-relaxed">
                Have questions about our collection or need a Vastu consultation? Our team is here to guide you on your spiritual journey.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gold/10 shrink-0">
                    <MapPin className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Our Sanctuary</h4>
                    <p className="text-sm text-muted-foreground font-light">Inaruwa-1, Sunsari, Nepal<br />Near Main Market Area</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gold/10 shrink-0">
                    <Phone className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Call Us</h4>
                    <p className="text-sm text-muted-foreground font-light">+977 9804353962</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gold/10 shrink-0">
                    <Mail className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Email Us</h4>
                    <p className="text-sm text-muted-foreground font-light">info@radharanipujaghar.com</p>
                  </div>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="w-full h-[300px] bg-white border border-gold/10 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.439814467554!2d87.1458!3d26.6083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef7447613522d3%3A0x40313912aa5ad99e!2sInaruwa!5e0!3m2!1sen!2snp!4v1713250000000!5m2!1sen!2snp" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Radha Rani Puja Ghar Location"
                ></iframe>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-16 border border-gold/10 shadow-2xl"
            >
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold text-gold-dark">Full Name</Label>
                    <Input id="name" placeholder="Your Name" className="rounded-none border-gold/10 focus-visible:ring-gold focus-visible:border-gold bg-luxury/50" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-gold-dark">Email Address</Label>
                    <Input id="email" type="email" placeholder="email@example.com" className="rounded-none border-gold/10 focus-visible:ring-gold focus-visible:border-gold bg-luxury/50" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="subject" className="text-[10px] uppercase tracking-widest font-bold text-gold-dark">Subject</Label>
                  <Input id="subject" placeholder="How can we help?" className="rounded-none border-gold/10 focus-visible:ring-gold focus-visible:border-gold bg-luxury/50" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold text-gold-dark">Your Message</Label>
                  <Textarea id="message" placeholder="Write your message here..." className="rounded-none border-gold/10 focus-visible:ring-gold focus-visible:border-gold bg-luxury/50 min-h-[150px]" />
                </div>
                <Button className="w-full bg-gold hover:bg-gold-dark text-white rounded-none py-8 uppercase tracking-[0.3em] text-xs font-bold group">
                  Send Message <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="bg-primary text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 mb-20">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-heading font-bold tracking-tight text-white">
                  Radha Rani <span className="text-gold">Puja Ghar</span>
                </span>
              </div>
              <p className="text-white/60 font-light leading-relaxed mb-10 max-w-sm">
                Your premier destination for authentic spiritual items and Vastu solutions in Eastern Nepal. Bringing divine energy to every home.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://tiktok.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all"
                  title="TikTok"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className="w-4 h-4"
                  >
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13 3.44-.11 6.88-.13 10.32-.01 2.44-.86 4.93-2.7 6.59-1.84 1.66-4.58 2.16-6.92 1.61-2.34-.55-4.49-2.22-5.38-4.45-1-2.52-.39-5.69 1.54-7.61 1.55-1.54 3.92-2.18 6-1.57v4.2c-.89-.3-1.92-.12-2.67.5-.68.56-1.07 1.5-1.04 2.38.01 1.07.69 2.09 1.71 2.43 1.03.35 2.22.11 3.01-.65.75-.72.89-1.84.88-2.83-.02-3.86-.01-7.72-.02-11.58.01-3.23.01-6.47.01-9.7z"/>
                  </svg>
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-8">Visit Our Store</h4>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-gold shrink-0" />
                    <p className="text-sm text-white/80 font-light">
                      Inaruwa-1, Sunsari<br />Nepal (Near Main Market)
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="w-5 h-5 text-gold shrink-0" />
                    <p className="text-sm text-white/80 font-light">
                      +977 9804353962
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-8">Newsletter</h4>
                <p className="text-sm text-white/60 font-light mb-6">
                  Subscribe to receive spiritual insights and collection updates.
                </p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="bg-white/5 border border-white/10 px-4 py-3 text-sm w-full focus:outline-none focus:border-gold transition-colors"
                  />
                  <Button className="bg-gold hover:bg-gold-dark text-white rounded-none px-6">
                    Join
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-white/10 mb-10" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] text-white/40 uppercase tracking-widest">
              © {new Date().getFullYear()} Radha Rani Puja Ghar. All Rights Reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-[10px] text-white/40 uppercase tracking-widest hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-[10px] text-white/40 uppercase tracking-widest hover:text-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/9779804353962"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[9999] bg-gold text-white p-4 rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.6)] flex items-center justify-center hover:bg-gold-dark hover:scale-110 active:scale-95 transition-all duration-300 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out">
          <span className="pl-2 font-bold text-[10px] uppercase tracking-widest hidden md:inline-block">Chat with us</span>
        </span>
      </a>
    </div>
  );
}
