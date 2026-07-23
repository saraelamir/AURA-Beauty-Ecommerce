import React from 'react';

export const AI_OPTIONS = {
  tags:        ['skincare', 'haircare', 'makeup'],
  skinTypes:   ['dry', 'oily', 'combination', 'normal', 'sensitive'],
  hairTypes:   ['straight', 'wavy', 'curly', 'coily', 'fine', 'thick'],
  concerns:    ['acne', 'aging', 'dryness', 'redness', 'oiliness', 'hyperpigmentation', 'frizz', 'dandruff', 'hair loss', 'dullness'],
  ingredients: [
    'vitamin C', 'vitamin E', 'retinol', 'niacinamide', 'hyaluronic acid',
    'salicylic acid', 'glycolic acid', 'kojic acid', 'azelaic acid',
    'ceramides', 'peptides', 'collagen', 'squalane', 'aloe vera',
    'tea tree oil', 'rosehip oil', 'argan oil', 'jojoba oil', 'castor oil',
    'shea butter', 'zinc', 'SPF', 'biotin', 'caffeine', 'centella asiatica',
  ],
};

export const AR_LABELS = {
  skincare: 'العناية بالبشرة', haircare: 'العناية بالشعر', makeup: 'مكياج',
  dry: 'جافة', oily: 'دهنية', combination: 'مختلطة', normal: 'عادية', sensitive: 'حساسة',
  straight: 'مستقيم', wavy: 'متموج', curly: 'مجعد', coily: 'مفلفل', fine: 'ناعم', thick: 'كثيف',
  acne: 'حبوب', aging: 'شيخوخة', dryness: 'جفاف', redness: 'احمرار', oiliness: 'دهون زائدة',
  hyperpigmentation: 'بقع داكنة', frizz: 'تجعد', dandruff: 'قشرة', 'hair loss': 'تساقط الشعر', dullness: 'بهتان',
  'vitamin C': 'فيتامين C', 'vitamin E': 'فيتامين E', retinol: 'ريتينول',
  niacinamide: 'نياسيناميد', 'hyaluronic acid': 'حمض الهيالورونيك',
  'salicylic acid': 'حمض الساليسيليك', 'glycolic acid': 'حمض الجليكوليك',
  'kojic acid': 'حمض الكوجيك', 'azelaic acid': 'حمض الأزيلايك',
  ceramides: 'سيراميدات', peptides: 'ببتيدات', collagen: 'كولاجين',
  squalane: 'سكوالان', 'aloe vera': 'صبار', 'tea tree oil': 'زيت شجرة الشاي',
  'rosehip oil': 'زيت ثمر الورد', 'argan oil': 'زيت الأرغان',
  'jojoba oil': 'زيت الجوجوبا', 'castor oil': 'زيت الخروع',
  'shea butter': 'زبدة الشيا', zinc: 'زنك', SPF: 'واقي شمس',
  biotin: 'بيوتين', caffeine: 'كافيين', 'centella asiatica': 'سنتيلا آسياتيكا',
};

const ChipSelect = ({ label, options, selected, onChange, hint, isRTL }) => (
  <div className="col-span-2">
    <label className="text-xs text-secondary mb-1 block">
      {label} {hint && <span className="text-gray-400 font-normal">({hint})</span>}
    </label>
    <div className="flex flex-wrap gap-2 p-3 bg-lightGray rounded-xl min-h-[48px]">
      {options.map(opt => {
        const active = selected.includes(opt);
        const displayLabel = isRTL && AR_LABELS[opt] ? AR_LABELS[opt] : opt;
        return (
          <button key={opt} type="button"
            onClick={() => onChange(active ? selected.filter(s => s !== opt) : [...selected, opt])}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              active ? 'bg-primary text-white' : 'bg-white text-secondary border border-gray-200 hover:border-primary hover:text-primary'
            }`}>
            {displayLabel}
          </button>
        );
      })}
    </div>
  </div>
);

export default ChipSelect;
