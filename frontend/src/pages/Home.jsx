import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/api';
import { ProductSkeleton } from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import beautyHeroBanner from '../assets/beauty_hero_banner.png';
const Home = () => {
  const { t, lang } = useAppContext();
  
  // States for dynamic products
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loadingNew, setLoadingNew] = useState(true);
  const [loadingBest, setLoadingBest] = useState(true);
  
  // Fetch products
  useEffect(() => {
    getProducts({ limit: 4 })
      .then((res) => setNewArrivals(res.data.products || []))
      .catch(() => {})
      .finally(() => setLoadingNew(false));

    getProducts({ limit: 4, page: 2 })
      .then((res) => setBestSellers(res.data.products || []))
      .catch(() => {})
      .finally(() => setLoadingBest(false));
  }, []);

  // Testimonials Slider State
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      quote: lang === 'ar' 
        ? "سيروم الهيالورونيك من AURA غيّر بشرتي تماماً. أصبحت أكثر نضارة وترطيباً من أي وقت مضى!"
        : "AURA's hyaluronic acid serum completely transformed my skin. It feels more hydrated and plump than ever before!",
      author: "Sophia R.",
      role: lang === 'ar' ? "عميل معتمد" : "Verified Buyer",
      rating: 5
    },
    {
      quote: lang === 'ar'
        ? "أعشق فلسفتهم البسيطة. المكونات فعالة جداً والعبوات تبدو مذهلة على تسريحتي."
        : "I love their minimalist approach to beauty. The ingredients are extremely active and the bottles look stunning on my vanity.",
      author: "Emma G.",
      role: lang === 'ar' ? "عميل معتمد" : "Verified Buyer",
      rating: 5
    },
    {
      quote: lang === 'ar'
        ? "اختبار البشرة بالذكاء الاصطناعي كان دقيقاً للغاية! الروتين المقترح حل مشاكل جفاف شعري في أسبوعين."
        : "The AI skin quiz was incredibly accurate! The routine suggested solved my dry hair issues in just two weeks.",
      author: "Amira K.",
      role: lang === 'ar' ? "عميل معتمد" : "Verified Buyer",
      rating: 5
    }
  ];

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Categories list
  const skinTypes = [
    { id: 'oily', label: lang === 'ar' ? 'دهنية' : 'Oily', tag: 'oily' },
    { id: 'dry', label: lang === 'ar' ? 'جافة' : 'Dry', tag: 'dry' },
    { id: 'combination', label: lang === 'ar' ? 'مختلطة' : 'Combination', tag: 'combination' },
    { id: 'sensitive', label: lang === 'ar' ? 'حساسة' : 'Sensitive', tag: 'sensitive' },
  ];

  const hairTypes = [
    { id: 'dry', label: lang === 'ar' ? 'شعر جاف' : 'Dry Hair', tag: 'dry' },
    { id: 'oily', label: lang === 'ar' ? 'شعر دهني' : 'Oily Hair', tag: 'oily' },
    { id: 'frizzy', label: lang === 'ar' ? 'شعر مجعد' : 'Frizzy Hair', tag: 'frizzy' },
    { id: 'dandruff', label: lang === 'ar' ? 'قشرة' : 'Dandruff', tag: 'dandruff' },
  ];

  return (
    <div className="flex flex-col overflow-hidden bg-background">
      
      {/* 1. IMMERSIVE HERO SECTION */}
      <section className="relative h-[95vh] w-full flex items-center justify-center overflow-hidden bg-neutral-900">
        {/* تم إصلاح السطر 91 هنا بحذف التعليق المكسور تماماً */}
        <motion.div 
          initial={{ scale: 1.08, opacity: 0 }} 
          animate={{ scale: 1, opacity: 0.65 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={beautyHeroBanner} 
            alt="AURA Luxury Hero" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        
        {/* Editorial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/40" />
        <div className="absolute inset-0 bg-black/20" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs lg:text-sm text-white tracking-[0.35em] uppercase mb-6 font-light"
          >
            {lang === 'ar' ? 'المعيار الجديد للجمال الفاخر' : 'The New Standard in Luxury Beauty'}
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white mb-8 tracking-wide leading-tight"
          >
            {lang === 'ar' ? 'اكتشف توهج بشرتك المثالي' : 'Discover Your Perfect Glow'}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1, delay: 0.5 }}
            className="text-sm sm:text-base text-neutral-200 mb-12 max-w-lg font-sans font-light leading-relaxed"
          >
            {t('home.hero.sub')}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            {/* أزرار الـ Luxury المعدلة بتباين عالي وبدون حواف دائرية */}
            <Link to="/shop">
              <Button className="bg-white text-black border-white hover:bg-transparent hover:text-white py-4 px-10 rounded-none transition-all duration-300 ease-in-out font-medium text-sm tracking-wider uppercase shadow-lg">
                {t('home.hero.cta')}
              </Button>
            </Link>
            
            <Link to="/quiz">
              <Button variant="outline" className="border-white/80 text-white hover:border-white hover:bg-white hover:text-black py-4 px-10 rounded-none transition-all duration-300 ease-in-out font-medium text-sm tracking-wider uppercase">
                {lang === 'ar' ? 'ابدأ اختبار البشرة' : 'Start Your Skin Quiz'}
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 cursor-pointer select-none"
        >
          <span className="text-[9px] tracking-[0.25em] uppercase font-sans font-light">Scroll</span>
          <div className="w-[1px] h-8 bg-white/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* 2. DYNAMIC NEW ARRIVALS */}
      <section className="py-28 px-6 lg:px-12 border-b border-primary/5">
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-4">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">
                {lang === 'ar' ? 'أحدث الإطلاقات' : 'Latest Releases'}
              </p>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-primary">
                {lang === 'ar' ? 'وصل حديثاً' : 'New Arrivals'}
              </h2>
            </div>
            <Link to="/shop" className="text-xs font-semibold tracking-[0.15em] uppercase border-b border-primary/20 pb-1 hover:border-primary transition-colors flex items-center gap-1.5 group">
              <span>{t('home.featured.viewAll')}</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {loadingNew
              ? Array(4).fill(0).map((_, i) => <ProductSkeleton key={i} />)
              : newArrivals.length > 0
                ? newArrivals.map((p) => <ProductCard key={p._id} product={p} />)
                : <p className="col-span-full text-center text-secondary py-10">{t('home.featured.empty')}</p>
            }
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC BEST SELLERS */}
      <section className="py-28 px-6 lg:px-12 bg-lightGray/20 border-b border-primary/5">
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-4">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">
                {lang === 'ar' ? 'المنتجات الأكثر طلباً' : 'Customer Favorites'}
              </p>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-primary">
                {lang === 'ar' ? 'الأكثر مبيعاً' : 'Best Sellers'}
              </h2>
            </div>
            <Link to="/shop" className="text-xs font-semibold tracking-[0.15em] uppercase border-b border-primary/20 pb-1 hover:border-primary transition-colors flex items-center gap-1.5 group">
              <span>{t('home.featured.viewAll')}</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {loadingBest
              ? Array(4).fill(0).map((_, i) => <ProductSkeleton key={i} />)
              : bestSellers.length > 0
                ? bestSellers.map((p) => <ProductCard key={p._id} product={p} />)
                : <p className="col-span-full text-center text-secondary py-10">{t('home.featured.empty')}</p>
            }
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL CATEGORY FILTER LINKS */}
      <section className="py-28 px-6 lg:px-12 bg-background border-b border-primary/5">
        <div className="container mx-auto max-w-6xl">
          
          <div className="mb-20">
            <div className="text-center mb-14">
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">
                {lang === 'ar' ? 'تسوقي حسب نوع بشرتك' : 'Shop by Skin Type'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-primary">
                {lang === 'ar' ? 'نوع البشرة' : 'Skin Type Routine'}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {skinTypes.map((skin, i) => (
                <motion.div 
                  key={skin.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/shop?category=skincare&search=${skin.tag}`}>
                    <div className="group relative aspect-square bg-lightGray rounded-full overflow-hidden flex flex-col items-center justify-center p-6 text-center hover:bg-nude transition-colors duration-500 border border-primary/5">
                      <span className="text-xs tracking-[0.2em] uppercase text-secondary mb-2">✦</span>
                      <h3 className="text-xl font-light text-primary tracking-wide capitalize group-hover:scale-105 transition-transform duration-300">
                        {skin.label}
                      </h3>
                      <span className="text-[9px] tracking-widest uppercase text-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity mt-4 font-sans font-medium">
                        {lang === 'ar' ? 'عرض المنتجات' : 'View Products'}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-center mb-14">
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">
                {lang === 'ar' ? 'تسوقي لحل مشاكل شعرك' : 'Targeted Hair Treatments'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-primary">
                {lang === 'ar' ? 'العناية بالشعر' : 'Hair Concerns'}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {hairTypes.map((hair, i) => (
                <motion.div 
                  key={hair.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/shop?category=haircare&search=${hair.tag}`}>
                    <div className="group relative aspect-[4/3] bg-softPink/30 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 text-center hover:bg-accent transition-colors duration-500 border border-primary/5">
                      <span className="text-xs text-primary/40 mb-2">✦</span>
                      <h3 className="text-lg font-light text-primary tracking-wide capitalize group-hover:scale-105 transition-transform duration-300">
                        {hair.label}
                      </h3>
                      <span className="text-[9px] tracking-widest uppercase text-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity mt-3 font-sans font-medium">
                        {lang === 'ar' ? 'تسوق الآن' : 'Shop Concern'}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. EDITORIAL SECTIONS */}
      <section className="py-12 bg-lightGray/10">
        
        {/* Skincare Focus */}
        <div className="flex flex-col md:flex-row items-center min-h-[70vh]">
          <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-auto md:h-[70vh] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=1200&auto=format&fit=crop" 
              alt="Skincare Editorial" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="w-full md:w-1/2 p-12 lg:p-24 flex flex-col items-start justify-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">01 / Skincare</p>
            <h3 className="text-3xl lg:text-5xl font-light text-primary tracking-tight mb-6 leading-tight">
              {lang === 'ar' ? 'العناية بالبشرة سر جمالها' : 'Nurture Your Skin Barrier'}
            </h3>
            <p className="text-secondary text-sm font-sans font-light leading-relaxed mb-10 max-w-md">
              {lang === 'ar' 
                ? 'مستحضراتنا مصممة بتركيبات نقية لتغذية خلايا بشرتك، والمحافظة على الترطيب العميق طوال اليوم بمكونات مدروسة علمياً.'
                : 'Formulated with clinically proven actives and nourishing natural extracts, our skincare routines restore balance and bring out your natural, inner radiance.'}
            </p>
            <Link to="/shop?category=skincare">
              <Button variant="outline">{lang === 'ar' ? 'تسوق مستحضرات البشرة' : 'Explore Skincare'}</Button>
            </Link>
          </div>
        </div>

        {/* Makeup Focus */}
        <div className="flex flex-col md:flex-row-reverse items-center min-h-[70vh]">
          <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-auto md:h-[70vh] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1200&auto=format&fit=crop" 
              alt="Makeup Editorial" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="w-full md:w-1/2 p-12 lg:p-24 flex flex-col items-start justify-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">02 / Makeup</p>
            <h3 className="text-3xl lg:text-5xl font-light text-primary tracking-tight mb-6 leading-tight">
              {lang === 'ar' ? 'مكياج آمن يعزز ثقتك' : 'Clean Makeup For Skin Safety'}
            </h3>
            <p className="text-secondary text-sm font-sans font-light leading-relaxed mb-10 max-w-md">
              {lang === 'ar' 
                ? 'مجموعة المكياج لدينا معتمدة وخالية تماماً من الكيماويات الضارة، تعزز ملامحك الجميلة وتغذي بشرتك في نفس الوقت.'
                : 'Luxury makeup designed to perform flawlessly while respecting your skin. Clean formulations, rich pigments, and long-lasting weights.'}
            </p>
            <Link to="/shop?category=makeup">
              <Button variant="outline">{lang === 'ar' ? 'تسوق مستحضرات المكياج' : 'Explore Makeup'}</Button>
            </Link>
          </div>
        </div>

      </section>

      {/* 6. AI SKIN QUIZ INTERACTIVE BANNER */}
      <section className="py-32 bg-primary text-background text-center relative overflow-hidden px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#1F1C1B] to-primary opacity-95" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <span className="text-[10px] tracking-[0.35em] uppercase text-accent mb-4 font-semibold">
            {lang === 'ar' ? 'الجمال الذكي مع AURA' : 'AURA Intelligent Beauty'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight mb-6 leading-tight max-w-xl text-white">
            {t('home.aiBanner.title')}
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base mb-12 max-w-md font-sans font-light leading-relaxed">
            {t('home.aiBanner.sub')}
          </p>
          
          {/* زرار سكشن الكويز الداكن بتعديل التباين العالي */}
          <Link to="/quiz">
            <Button className="bg-transparent text-white border-neutral-200 hover:bg-white hover:text-black hover:border-white py-4 px-12 rounded-none transition-all duration-300 ease-in-out font-medium text-sm tracking-wider uppercase">
              {t('home.aiBanner.cta')}
            </Button>
          </Link>
        </div>
      </section>

      {/* 7. BRAND STORY */}
      <section className="py-32 px-6 lg:px-12 bg-background border-b border-primary/5">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-4">
                {lang === 'ar' ? 'فلسفتنا وغايتنا' : 'Our Legacy & Values'}
              </p>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-primary leading-tight">
                {lang === 'ar' ? 'الجمال الطبيعي ببساطة تامة' : 'A Minimalist Formulation Approach'}
              </h2>
            </div>
            <div className="space-y-6 text-secondary text-sm font-sans font-light leading-relaxed">
              <p>
                {lang === 'ar'
                  ? 'في AURA، نؤمن بأن جمالك الطبيعي لا يحتاج للتكلف. لهذا صممنا مستحضراتنا بنهج بسيط يعتمد على نقاء المكونات وفعاليتها القصوى، لتوفير روتين متكامل يغذي ملامحك وصحة بشرتك وشعرك.'
                  : 'We believe that beauty is an extension of health. Our products are formulated with the highest standards of safety, stripping away unnecessary fillers to focus purely on active, high-performance ingredients that nurture your skin, body, and hair.'}
              </p>
              <p>
                {lang === 'ar'
                  ? 'جميع منتجاتنا مستخلصة من عناصر طبيعية آمنة للبشرة، وتم اختبارها مخبرياً للتأكد من خلوها من أي مواد ضارة. جمالك الحقيقي يبدأ بالرعاية والاهتمام.'
                  : 'Certified organic where possible, 100% cruelty-free, and dermatologically approved. We combine nature’s elements with modern scientific research to create routines that make you feel radiant from within.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SLIDER */}
      <section className="py-28 px-6 lg:px-12 bg-lightGray/20 relative">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-12">
            {lang === 'ar' ? 'آراء عميلاتنا' : 'Client Testimonials'}
          </p>
          
          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="flex justify-center gap-1">
                  {Array(testimonials[currentTestimonial].rating).fill(0).map((_, idx) => (
                    <Star key={idx} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-xl sm:text-2xl font-light text-primary leading-relaxed italic font-serif px-4 sm:px-12">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <div className="font-sans">
                  <h4 className="text-xs font-semibold tracking-wider text-primary">
                    {testimonials[currentTestimonial].author}
                  </h4>
                  <p className="text-[10px] text-secondary tracking-widest uppercase mt-0.5">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-10">
            <button 
              onClick={prevTestimonial} 
              className="w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors focus:outline-none"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={nextTestimonial} 
              className="w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors focus:outline-none"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;