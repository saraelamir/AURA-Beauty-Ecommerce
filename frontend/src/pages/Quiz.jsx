import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { getAIRecommendations, getProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import { Spinner } from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import { Check, ArrowLeft, Sparkles, Sunrise, Sunset, BookOpen } from 'lucide-react';

const Quiz = () => {
  const navigate = useNavigate();
  const { t, lang, isRTL } = useAppContext();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [data, setData] = useState({ category: '', skinType: '', concerns: [] });

  const isHaircare = data.category === t('quiz.haircare');
  const skinTypes  = isHaircare ? t('quiz.hairTypes') : t('quiz.skinTypes');
  const concernsOptions = isHaircare ? t('quiz.hairConcerns') : t('quiz.skinConcerns');

  const [makeupProducts, setMakeupProducts] = useState([]);
  const [makeupLoading,  setMakeupLoading]  = useState(false);

  // Loading status messages
  const [loaderMessage, setLoaderMessage] = useState('');
  const statusMessages = lang === 'ar' ? [
    'جاري تحليل الملف الشخصي للبشرة...',
    'تقييم المشاكل والاهتمامات المحددة...',
    'مطابقة المكونات الفعالة المناسبة...',
    'تركيب الروتين الصباحي والمسائي الخاص بك...'
  ] : [
    'Analyzing skin profile...',
    'Evaluating specified concerns...',
    'Matching active ingredients...',
    'Formulating your morning and night routines...'
  ];

  useEffect(() => {
    if (step === 4) {
      let idx = 0;
      setLoaderMessage(statusMessages[0]);
      const interval = setInterval(() => {
        idx++;
        if (idx < statusMessages.length) {
          setLoaderMessage(statusMessages[idx]);
        }
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleCategorySelect = (cat) => {
    setData({ ...data, category: cat, skinType: '', concerns: [] });
    if (cat === t('quiz.makeup')) {
      setStep('makeup');
      setMakeupLoading(true);
      getProducts({ category: 'makeup' })
        .then(res => setMakeupProducts(res.data.products || []))
        .catch(() => {})
        .finally(() => setMakeupLoading(false));
    } else setStep(2);
  };

  const handleTypeSelect = (type) => { 
    setData({ ...data, skinType: type }); 
    setStep(3); 
  };

  const toggleConcern = (concern) => {
    setData(prev => {
      const exists = prev.concerns.includes(concern);
      if (exists) return { ...prev, concerns: prev.concerns.filter(c => c !== concern) };
      return { ...prev, concerns: [...prev.concerns, concern] };
    });
  };

  const handleSubmit = async () => {
    setLoading(true); setStep(4);
    try {
      const categoryMap = { [t('quiz.skincare')]: 'skincare', [t('quiz.haircare')]: 'haircare' };
      const payload = {
        category: categoryMap[data.category] || data.category.toLowerCase(),
        concerns: data.concerns,
        language: lang,
      };
      if (isHaircare) payload.hairType = data.skinType.toLowerCase();
      else payload.skinType = data.skinType.toLowerCase();

      const response = await getAIRecommendations(payload);
      setAiResult(response.data);
      setStep(5);
    } catch {
      setAiResult({ error: t('quiz.error') });
      setStep(5);
    } finally { setLoading(false); }
  };

  const cv = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
  };

  // Step Progress helper
  const progressPercent = step === 'makeup' ? 100 : step === 1 ? 25 : step === 2 ? 50 : step === 3 ? 75 : step === 4 ? 90 : 100;

  return (
    <div className="flex-grow flex flex-col items-center justify-center pt-32 pb-24 px-6 bg-background min-h-screen">
      
      {/* Dynamic Progress Indicator */}
      {step !== 5 && (
        <div className="fixed top-20 left-0 right-0 h-1 bg-lightGray z-40">
          <motion.div 
            initial={{ width: '0%' }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-primary"
          />
        </div>
      )}

      <AnimatePresence mode="wait">

        {/* MAKEUP SHOWCASE */}
        {step === 'makeup' && (
          <motion.div key="makeup" variants={cv} initial="hidden" animate="visible" exit="exit"
            className="w-full max-w-5xl">

            {/* Editorial Hero */}
            <div className="text-center mb-16" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <motion.p initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
                className="text-xs tracking-[0.3em] uppercase text-secondary mb-4">
                {lang === 'ar' ? 'مجموعة AURA للمكياج' : 'AURA Makeup Collection'}
              </motion.p>
              <h1 className="text-4xl md:text-6xl font-light font-serif text-primary tracking-tight mb-6 leading-tight">
                {lang === 'ar' ? 'جمالك الطبيعي الخالص' : 'Define Your True Radiance'}
              </h1>
              <div className="w-16 h-[1px] bg-primary mx-auto mb-8"/>
              <p className="text-secondary leading-relaxed text-sm max-w-lg mx-auto font-sans font-light">
                {lang === 'ar'
                  ? 'منتجات أصيلة، معتمدة، آمنة تماماً على بشرتك — لأن الجمال الحقيقي لا يحتاج مساومة.'
                  : 'Authentic, certified, and completely skin-safe products — because real beauty never compromises.'
                }
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mb-16 max-w-xl mx-auto">
              {[
                { icon: '✦', label: lang === 'ar' ? 'أصلية 100%' : '100% Authentic' },
                { icon: '✦', label: lang === 'ar' ? 'آمنة للبشرة' : 'Skin Safe' },
                { icon: '✦', label: lang === 'ar' ? 'ماركات عالمية' : 'Global Brands' },
              ].map((b, i) => (
                <div key={b.label} className="flex flex-col items-center justify-center gap-2 border border-primary/5 rounded-2xl py-6 px-3 text-center bg-background shadow-sm">
                  <span className="text-xs text-primary/40">{b.icon}</span>
                  <span className="text-[10px] font-sans font-bold tracking-widest uppercase text-primary">{b.label}</span>
                </div>
              ))}
            </div>

            {/* Products grid */}
            <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <h3 className="text-xs tracking-[0.25em] uppercase text-secondary font-bold mb-8">
                {lang === 'ar' ? 'تسوقي مستحضرات التجميل' : 'SHOP MAKEUP CATALOG'}
              </h3>
              {makeupLoading ? (
                <div className="flex justify-center py-12"><Spinner/></div>
              ) : makeupProducts.length === 0 ? (
                <p className="text-center text-secondary py-12 text-xs uppercase tracking-widest">
                  {lang === 'ar' ? 'لا يوجد منتجات متاحة حالياً' : 'No products available right now'}
                </p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                  {makeupProducts.map(p => <ProductCard key={p._id} product={p}/>)}
                </div>
              )}
            </div>

            {/* Back button */}
            <div className="text-center mt-12">
              <button 
                onClick={() => { setStep(1); setData({ category: '', skinType: '', concerns: [] }); }}
                className="text-xs tracking-[0.18em] uppercase text-secondary hover:text-primary transition-colors flex items-center justify-center gap-2 mx-auto focus:outline-none"
              >
                <ArrowLeft size={12} />
                <span>{lang === 'ar' ? 'العودة للاختبار' : 'Back to Quiz'}</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 1: CATEGORY SELECTION */}
        {step === 1 && (
          <motion.div key="s1" variants={cv} initial="hidden" animate="visible" exit="exit" className="max-w-2xl w-full text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-4">
              {lang === 'ar' ? 'اختبار الجمال والروتين' : 'PERSONALIZED BEAUTY FINDER'}
            </p>
            <h1 className="text-4xl md:text-5xl font-serif font-light text-primary mb-4 tracking-tight">
              {t('quiz.title')}
            </h1>
            <p className="text-secondary mb-16 text-sm sm:text-base font-sans font-light max-w-lg mx-auto leading-relaxed">
              {t('quiz.sub')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl mx-auto">
              {[t('quiz.skincare'), t('quiz.haircare'), t('quiz.makeup')].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => handleCategorySelect(cat)}
                  className="p-8 border border-primary/10 rounded-2xl hover:border-primary hover:bg-lightGray/35 transition-all text-base font-serif font-light text-primary tracking-widest uppercase focus:outline-none shadow-sm"
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 2: SKIN/HAIR TYPE SELECTION */}
        {step === 2 && (
          <motion.div key="s2" variants={cv} initial="hidden" animate="visible" exit="exit" className="max-w-2xl w-full text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-4">
              {lang === 'ar' ? 'الخطوة الثانية' : 'STEP 02 OF 03'}
            </p>
            <h1 className="text-4xl md:text-5xl font-serif font-light text-primary mb-4 tracking-tight">
              {isHaircare ? t('quiz.hairTypeTitle') : t('quiz.skinTypeTitle')}
            </h1>
            <p className="text-secondary mb-12 text-sm sm:text-base font-sans font-light max-w-md mx-auto">
              {t('quiz.skinTypeSub')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
              {skinTypes.map(type => (
                <button 
                  key={type} 
                  onClick={() => handleTypeSelect(type)}
                  className="p-6 border border-primary/10 rounded-2xl hover:border-primary hover:bg-lightGray/35 transition-all text-sm font-sans font-bold tracking-widest uppercase text-primary focus:outline-none shadow-sm"
                >
                  {type}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setStep(1)} 
              className="mt-12 text-xs tracking-widest uppercase text-secondary hover:text-primary transition-colors flex items-center justify-center gap-1.5 mx-auto focus:outline-none"
            >
              <ArrowLeft size={12} />
              <span>{t('quiz.back')}</span>
            </button>
          </motion.div>
        )}

        {/* STEP 3: CONCERNS SELECTION */}
        {step === 3 && (
          <motion.div key="s3" variants={cv} initial="hidden" animate="visible" exit="exit" className="max-w-2xl w-full text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-4">
              {lang === 'ar' ? 'الخطوة الثالثة' : 'STEP 03 OF 03'}
            </p>
            <h1 className="text-4xl md:text-5xl font-serif font-light text-primary mb-4 tracking-tight">
              {t('quiz.concerns')}
            </h1>
            <p className="text-secondary mb-12 text-sm sm:text-base font-sans font-light max-w-md mx-auto">
              {t('quiz.concernsSub')}
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-14 max-w-xl mx-auto select-none">
              {concernsOptions.map(concern => {
                const isSelected = data.concerns.includes(concern);
                return (
                  <button 
                    key={concern} 
                    onClick={() => toggleConcern(concern)}
                    className={`px-6 py-3 border text-xs font-semibold tracking-wider rounded-xl transition-all flex items-center gap-2 uppercase focus:outline-none ${
                      isSelected 
                        ? 'bg-primary text-background border-primary shadow-md' 
                        : 'border-primary/10 text-primary hover:border-primary/40'
                    }`}
                  >
                    <span>{concern}</span>
                    {isSelected && <Check size={11} strokeWidth={2.5} />}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 max-w-xs mx-auto">
              <Button 
                onClick={handleSubmit} 
                disabled={data.concerns.length === 0} 
                className="w-full py-4 text-xs font-semibold tracking-widest uppercase"
              >
                {t('quiz.getCta')}
              </Button>
              <button 
                onClick={() => setStep(2)} 
                className="text-xs tracking-widest uppercase text-secondary hover:text-primary transition-colors flex items-center justify-center gap-1.5 mx-auto focus:outline-none"
              >
                <ArrowLeft size={12} />
                <span>{t('quiz.back')}</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: AI PROGRESS ANALYZING */}
        {step === 4 && (
          <motion.div key="s4" variants={cv} initial="hidden" animate="visible" exit="exit"
            className="max-w-md w-full text-center flex flex-col items-center py-12">
            <Spinner className="w-10 h-10 mb-8 text-primary" />
            <h1 className="text-2xl font-serif font-light text-primary mb-3 tracking-wide">
              {t('quiz.analyzing')}
            </h1>
            <AnimatePresence mode="wait">
              <motion.p 
                key={loaderMessage}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="text-secondary text-xs font-sans tracking-wider uppercase font-medium min-h-[16px]"
              >
                {loaderMessage}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        )}

        {/* STEP 5: RECOMMENDATIONS RESULTS DISPLAY */}
        {step === 5 && aiResult && (
          <motion.div key="s5" variants={cv} initial="hidden" animate="visible" className="w-full max-w-5xl">
            {aiResult.error ? (
              <div className="text-center py-20 bg-background border border-primary/5 rounded-3xl p-8 max-w-md mx-auto shadow-sm">
                <h2 className="text-xl font-light text-primary mb-6">{aiResult.error}</h2>
                <Button onClick={() => { setStep(1); setAiResult(null); }}>{t('quiz.again')}</Button>
              </div>
            ) : (
              <div className="space-y-24">
                
                {/* Header Summary */}
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <span className="text-[10px] tracking-[0.35em] uppercase text-secondary font-bold flex items-center justify-center gap-1.5">
                    <Sparkles size={11} className="text-gold" />
                    <span>{lang === 'ar' ? 'روتين الجمال المخصص لك بالذكاء الاصطناعي' : 'YOUR AI FORMULATED ROUTINE'}</span>
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-primary uppercase">
                    {t('quiz.resultTitle')}
                  </h1>
                  <p className="text-secondary text-sm font-sans font-light leading-relaxed pt-2">
                    {aiResult.explanation}
                  </p>
                </div>

                {/* Morning / Night Step Routines */}
                {aiResult.routine && (
                  <div className="bg-nude rounded-3xl p-8 md:p-12 border border-primary/5 shadow-sm">
                    <h2 className="text-xl font-serif font-light text-primary tracking-wider uppercase mb-10 flex items-center gap-2 border-b border-primary/10 pb-4">
                      <span>{t('quiz.routineTitle')}</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                      
                      {/* Morning routine */}
                      <div className="space-y-6">
                        <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-primary flex items-center gap-2 pb-2 border-b border-primary/5">
                          <Sunrise size={14} className="text-gold" strokeWidth={1.8} />
                          <span>{t('quiz.morning')}</span>
                        </h3>
                        <ul className="space-y-4">
                          {(aiResult.routine.morning || []).map((s, idx) => (
                            <li key={idx} className="flex items-start gap-4 text-secondary text-xs leading-relaxed font-sans font-light">
                              <span className="flex-shrink-0 w-5 h-5 rounded-md bg-primary text-background flex items-center justify-center text-[10px] font-bold mt-0.5">
                                {idx + 1}
                              </span>
                              <p>{s}</p>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Night routine */}
                      <div className="space-y-6">
                        <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-primary flex items-center gap-2 pb-2 border-b border-primary/5">
                          <Sunset size={14} className="text-primary/70" strokeWidth={1.8} />
                          <span>{t('quiz.night')}</span>
                        </h3>
                        <ul className="space-y-4">
                          {(aiResult.routine.night || []).map((s, idx) => (
                            <li key={idx} className="flex items-start gap-4 text-secondary text-xs leading-relaxed font-sans font-light">
                              <span className="flex-shrink-0 w-5 h-5 rounded-md bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold mt-0.5">
                                {idx + 1}
                              </span>
                              <p>{s}</p>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>
                )}

                {/* Recommended Products Showcase */}
                {aiResult.products?.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-serif font-light text-primary mb-12 text-center uppercase tracking-widest">
                      {t('quiz.products')}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                      {aiResult.products.map(product => (
                        <ProductCard key={product._id || product.id} product={product} />
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Tips */}
                {aiResult.tips?.length > 0 && (
                  <div className="bg-lightGray/40 rounded-3xl p-8 md:p-12 border border-primary/5 shadow-inner">
                    <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-primary mb-8 flex items-center justify-center gap-2">
                      <BookOpen size={13} className="text-secondary/70" />
                      <span>{t('quiz.tips')}</span>
                    </h2>
                    <div className="max-w-2xl mx-auto space-y-4 font-serif text-lg text-secondary italic font-light leading-relaxed">
                      {aiResult.tips.map((tip, idx) => (
                        <p key={idx} className="relative">
                          "{tip}"
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Retake Button */}
                <div className="text-center pt-6">
                  <Button 
                    variant="outline" 
                    onClick={() => { setStep(1); setAiResult(null); }}
                  >
                    {t('quiz.again')}
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;