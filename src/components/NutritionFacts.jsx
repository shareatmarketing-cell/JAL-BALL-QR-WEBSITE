import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Globe, ChevronRight } from 'lucide-react';

const nutritionData = {
  indiaUK: {
    title: 'INDIA / UK',
    header: 'NUTRITION VALUE PER 100GMS*',
    columns: ['Description', 'Pani Puri Pellets', 'Pudina Paste', 'Mittha Paste', 'Unit'],
    rows: [
      { label: 'Energy',              pellets: '370 (1545)', pudina: '150 (629)',      mittha: '236 (989)',    unit: 'Kcal (KJ)' },
      { label: 'Total Carbohydrates', pellets: '82',         pudina: '31.13',          mittha: '57.61',        unit: 'g' },
      { label: 'Sugar',               pellets: '2.1',        pudina: '5.08',           mittha: '54.8',         unit: 'g' },
      { label: 'Total Dietary Fibre', pellets: '4.1',        pudina: '4.2',            mittha: '2.0',          unit: 'g' },
      { label: 'Total Fat',           pellets: '0.5',        pudina: '1.10',           mittha: '0.1',          unit: 'g' },
      { label: 'Trans Fat',           pellets: '0',          pudina: '0',              mittha: '0',            unit: 'g' },
      { label: 'Saturated Fat',       pellets: '0.2',        pudina: '0.4',            mittha: '0',            unit: 'g' },
      { label: 'Protein',             pellets: '8.9',        pudina: '4.05',           mittha: '1.26',         unit: 'g' },
      { label: 'Sodium (Salt)',        pellets: '310 (0.7)',  pudina: '12890 (12.89)', mittha: '530 (0.53)',   unit: 'mg (g)' },
    ],
    footer: '*Approximate Values',
  },

  usaCanadaGCC: {
    title: 'USA / CANADA / GCC',
    header: 'Nutrition Facts',
    products: [
      {
        name: 'PANI PURI PELLETS',
        servings: '5 servings per container',
        servingSize: 'About 9-11 pcs (23g)',
        calories: '84',
        rows: [
          { label: 'Total Fat',             value: '0g',    dv: '0%',  sub: false },
          { label: 'Saturated Fat',         value: '0g',    dv: '0%',  sub: true  },
          { label: 'Trans Fat',             value: '0g',    dv: '',    sub: true  },
          { label: 'Cholesterol',           value: '0mg',   dv: '0%',  sub: false },
          { label: 'Sodium',               value: '74mg',  dv: '4%',  sub: false },
          { label: 'Total Carbohydrate',    value: '19g',   dv: '7%',  sub: false },
          { label: 'Dietary Fiber',         value: '1g',    dv: '4%',  sub: true  },
          { label: 'Total Sugars',          value: '0g',    dv: '',    sub: true  },
          { label: 'Includes Added Sugars', value: '0g',    dv: '0%',  sub: true  },
          { label: 'Protein',               value: '2.4g',  dv: '',    sub: false },
        ],
        vitamins: [
          { label: 'Vitamin D',  value: '0mcg', dv: '0%' },
          { label: 'Calcium',    value: '18mg', dv: '1%' },
          { label: 'Iron',       value: '1mg',  dv: '5%' },
          { label: 'Potassium',  value: '33mg', dv: '1%' },
        ],
      },
      {
        name: 'PUDINA PASTE',
        servings: '5 servings per container',
        servingSize: 'About 10g',
        calories: '10',
        rows: [
          { label: 'Total Fat',             value: '0g',     dv: '0%',   sub: false },
          { label: 'Saturated Fat',         value: '0g',     dv: '0%',   sub: true  },
          { label: 'Trans Fat',             value: '0g',     dv: '',     sub: true  },
          { label: 'Cholesterol',           value: '0mg',    dv: '0%',   sub: false },
          { label: 'Sodium',               value: '1289mg', dv: '56%',  sub: false },
          { label: 'Total Carbohydrate',    value: '3g',     dv: '1%',   sub: false },
          { label: 'Dietary Fiber',         value: '0g',     dv: '0%',   sub: true  },
          { label: 'Total Sugars',          value: '1g',     dv: '',     sub: true  },
          { label: 'Includes Added Sugars', value: '0g',     dv: '0%',   sub: true  },
          { label: 'Protein',               value: '1g',     dv: '',     sub: false },
        ],
        vitamins: [
          { label: 'Vitamin D',  value: '0mcg',  dv: '0%' },
          { label: 'Calcium',    value: '13mg',  dv: '1%' },
          { label: 'Iron',       value: '0.7mg', dv: '4%' },
          { label: 'Potassium',  value: '18mg',  dv: '0%' },
        ],
      },
      {
        name: 'MITTHA PASTE',
        servings: '5 servings per container',
        servingSize: 'About 25g',
        calories: '25',
        rows: [
          { label: 'Total Fat',             value: '0g',   dv: '0%',   sub: false },
          { label: 'Saturated Fat',         value: '0g',   dv: '0%',   sub: true  },
          { label: 'Trans Fat',             value: '0g',   dv: '',     sub: true  },
          { label: 'Cholesterol',           value: '0mg',  dv: '0%',   sub: false },
          { label: 'Sodium',               value: '53mg', dv: '2%',   sub: false },
          { label: 'Total Carbohydrate',    value: '6g',   dv: '2%',   sub: false },
          { label: 'Dietary Fiber',         value: '0g',   dv: '0%',   sub: true  },
          { label: 'Total Sugars',          value: '6g',   dv: '',     sub: true  },
          { label: 'Includes Added Sugars', value: '5g',   dv: '10%',  sub: true  },
          { label: 'Protein',               value: '0g',   dv: '',     sub: false },
        ],
        vitamins: [
          { label: 'Vitamin D',  value: '0mcg',  dv: '0%' },
          { label: 'Calcium',    value: '5mg',   dv: '0%' },
          { label: 'Iron',       value: '0.2mg', dv: '1%' },
          { label: 'Potassium',  value: '24mg',  dv: '1%' },
        ],
      },
    ],
    footer: '*The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.',
  },

  ausNZ: {
    title: 'AUSTRALIA / NZ',
    header: 'NUTRITION INFORMATION**',
    products: [
      {
        name: 'Pani Puri Pellets',
        servings: 'Serving per package: 5',
        servingSize: 'Serving Size: about 9-11 pcs (24g)',
        rows: [
          { label: 'Energy',         perServing: '308.5 kJ / 73.7 kcal',  per100g: '1544 kJ / 369 kcal' },
          { label: 'Protein',        perServing: '1.8 g',   per100g: '8.9 g'   },
          { label: 'Fat, Total',     perServing: '0.1 g',   per100g: '0.6 g'   },
          { label: '- Saturated',    perServing: '0.0 g',   per100g: '0.0 g',  sub: true },
          { label: 'Carbohydrate',   perServing: '16.4 g',  per100g: '82.0 g'  },
          { label: '- Sugars',       perServing: '0.4 g',   per100g: '2.1 g',  sub: true },
          { label: 'Sodium',         perServing: '62 mg',   per100g: '310 mg'  },
        ],
      },
      {
        name: 'Pudina Paste',
        servings: 'Serving per package: 5',
        servingSize: 'Serving Size: 10g',
        rows: [
          { label: 'Energy',         perServing: '62.37 kJ / 14.9 kcal',  per100g: '629 kJ / 150 kcal' },
          { label: 'Protein',        perServing: '0.4 g',    per100g: '4.0 g'    },
          { label: 'Fat, Total',     perServing: '0.1 g',    per100g: '1.1 g'    },
          { label: '- Saturated',    perServing: '0 g',      per100g: '0 g',     sub: true },
          { label: 'Carbohydrate',   perServing: '3.1 g',    per100g: '31.1 g'   },
          { label: '- Sugars',       perServing: '0.5 g',    per100g: '5.0 g',   sub: true },
          { label: 'Sodium',         perServing: '1289 mg',  per100g: '12890 mg' },
        ],
      },
      {
        name: 'Mittha Paste',
        servings: 'Serving per package: 5',
        servingSize: 'Serving Size: 10g',
        rows: [
          { label: 'Energy',         perServing: '98.78 kJ / 23.6 kcal',  per100g: '989 kJ / 236 kcal' },
          { label: 'Protein',        perServing: '0.1 g',   per100g: '1.3 g'   },
          { label: 'Fat, Total',     perServing: '0 g',     per100g: '0.1 g'   },
          { label: '- Saturated',    perServing: '0 g',     per100g: '0 g',    sub: true },
          { label: 'Carbohydrate',   perServing: '5.8 g',   per100g: '57.6 g'  },
          { label: '- Sugars',       perServing: '5.7 g',   per100g: '54.8 g', sub: true },
          { label: 'Sodium',         perServing: '53 mg',   per100g: '530 mg'  },
        ],
      },
    ],
    footer: '**All values are average quantities.',
  },
};

/* ─────────────── Sub-components ─────────────── */

/* ── Shared FDA-style Nutrition Facts label ── */
function NutritionLabel({ product }) {
  return (
    <div style={{
      fontFamily: "'Times New Roman', Georgia, serif",
      border: '3px solid #111',
      padding: '8px 8px 6px',
      flex: '1 1 240px',
      minWidth: 0,
      backgroundColor: '#fff',
      color: '#111',
    }}>
      {/* Title */}
      <div style={{ borderBottom: '10px solid #111', paddingBottom: '2px', marginBottom: '2px' }}>
        <div style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.5px' }}>Nutrition Facts</div>
      </div>
      {/* Product name */}
      <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', borderBottom: '1px solid #111', paddingBottom: '3px', marginBottom: '3px' }}>
        {product.name}
      </div>
      {/* Servings */}
      <div style={{ borderBottom: '1px solid #111', paddingBottom: '3px', marginBottom: '2px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{product.servings}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.82rem' }}>
          <span>Serving size</span>
          <span>{product.servingSize}</span>
        </div>
      </div>
      {/* Calories */}
      <div style={{ borderBottom: '4px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: '2px', marginBottom: '2px' }}>
        <div>
          <div style={{ fontSize: '0.65rem', fontWeight: 400 }}>Amount per serving</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 900, lineHeight: 1 }}>Calories <span style={{ color: 'in Kcal' }}></span></div>
        </div>
        <div style={{ fontSize: '2.8rem', fontWeight: 900, lineHeight: 1 }}>{product.calories}</div>
      </div>
      {/* % DV header */}
      <div style={{ textAlign: 'right', fontSize: '0.65rem', fontWeight: 700, borderBottom: '1px solid #111', paddingBottom: '2px', marginBottom: '0' }}>
        % Daily Value*
      </div>
      {/* Nutrient rows */}
      <div>
        {product.rows.map((row, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            borderBottom: '1px solid #ccc',
            padding: '2px 0',
            fontSize: '0.75rem',
          }}>
            <span style={{ paddingLeft: row.sub ? '1rem' : 0, fontWeight: row.sub ? 400 : 700 }}>
              {row.label} <span style={{ fontWeight: 400 }}>{row.value}</span>
            </span>
            <span style={{ fontWeight: 700, whiteSpace: 'nowrap', paddingLeft: '4px' }}>{row.dv}</span>
          </div>
        ))}
      </div>
      {/* Vitamins — thick top border */}
      <div style={{ borderTop: '8px solid #111', marginTop: '3px', paddingTop: '2px' }}>
        {product.vitamins.map((vit, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px solid #ccc',
            padding: '2px 0',
            fontSize: '0.75rem',
          }}>
            <span>{vit.label} {vit.value}</span>
            <span style={{ fontWeight: 700 }}>{vit.dv}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── AusNZ uses the same FDA-style label adapted for per-serving / per-100g ── */
function AusNZLabel({ product }) {
  return (
    <div style={{
      fontFamily: "'Times New Roman', Georgia, serif",
      border: '3px solid #111',
      padding: '8px 8px 6px',
      flex: '1 1 240px',
      minWidth: 0,
      backgroundColor: '#fff',
      color: '#111',
    }}>
      {/* Title */}
      <div style={{ borderBottom: '10px solid #111', paddingBottom: '2px', marginBottom: '2px' }}>
        <div style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1 }}>Nutrition Facts</div>
      </div>
      {/* Product name */}
      <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', borderBottom: '1px solid #111', paddingBottom: '3px', marginBottom: '3px' }}>
        {product.name}
      </div>
      {/* Servings */}
      <div style={{ borderBottom: '4px solid #111', paddingBottom: '3px', marginBottom: '2px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{product.servings}</div>
        <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{product.servingSize}</div>
      </div>
      {/* Column headers */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', fontSize: '0.65rem', fontWeight: 700, borderBottom: '1px solid #111', padding: '2px 0' }}>
        <span>Per Serving</span>
        <span>Per 100g</span>
      </div>
      {/* Nutrient rows */}
      <div>
        {product.rows.map((row, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            borderBottom: '1px solid #ccc',
            padding: '2px 0',
            fontSize: '0.75rem',
          }}>
            <span style={{ paddingLeft: row.sub ? '1rem' : 0, fontWeight: row.sub ? 400 : 700 }}>
              {row.label}
            </span>
            <div style={{ display: 'flex', gap: '1rem', whiteSpace: 'nowrap' }}>
              <span style={{ minWidth: '80px', textAlign: 'right' }}>{row.perServing}</span>
              <span style={{ minWidth: '80px', textAlign: 'right', fontWeight: 700 }}>{row.per100g}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── Main Component ─────────────── */

export default function NutritionFacts() {
  const [activeTab, setActiveTab] = useState('indiaUK');

  return (
    <section id="nutrition" style={{
      padding: '6rem 0',
      backgroundColor: 'var(--brand-cream)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.5rem 1rem', backgroundColor: 'rgba(76,175,80,0.1)',
              color: 'var(--brand-green)', borderRadius: '9999px', fontWeight: 700,
              fontSize: '0.875rem', marginBottom: '1rem',
            }}
          >
            <Info size={16} />
            JAL BALLS · HEALTH &amp; NUTRITION
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: 'var(--brand-red)', marginBottom: '1rem' }}
          >
            Jal Balls — Nutritional Facts
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ color: 'var(--gray-600)', maxWidth: '36rem', margin: '0 auto' }}
          >
            Jal Balls complete nutritional breakdown across all regions — Pani Puri Pellets, Pudina Paste &amp; Mittha Paste.
          </motion.p>
        </div>

        {/* Region Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
          {Object.entries(nutritionData).map(([key, data]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                padding: '0.75rem 2rem', borderRadius: '9999px', fontWeight: 700,
                border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                gap: '0.5rem', fontSize: '0.9rem', transition: 'all 0.3s',
                ...(activeTab === key
                  ? { backgroundColor: 'var(--brand-red)', color: 'white', boxShadow: '0 10px 30px rgba(178,34,34,0.2)', transform: 'scale(1.05)' }
                  : { backgroundColor: 'white', color: 'var(--gray-500)' }),
              }}
            >
              <Globe size={18} />
              {data.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >

            {/* ── INDIA / UK — three FDA-style labels ── */}
            {activeTab === 'indiaUK' && (
              <div>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
                  {/* Convert India/UK rows into a per-product label-style card */}
                  {[
                    { name: 'PANI PURI PELLETS', key: 'pellets' },
                    { name: 'PUDINA PASTE',      key: 'pudina'  },
                    { name: 'MITTHA PASTE',       key: 'mittha'  },
                  ].map((prod) => (
                    <div key={prod.key} style={{
                      fontFamily: "'Times New Roman', Georgia, serif",
                      border: '3px solid #111',
                      padding: '8px 8px 6px',
                      flex: '1 1 240px',
                      minWidth: 0,
                      backgroundColor: '#fff',
                      color: '#111',
                    }}>
                      <div style={{ borderBottom: '10px solid #111', paddingBottom: '2px', marginBottom: '2px' }}>
                        <div style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1 }}>Nutrition Facts</div>
                      </div>
                      <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', borderBottom: '1px solid #111', paddingBottom: '3px', marginBottom: '3px' }}>
                        {prod.name}
                      </div>
                      <div style={{ borderBottom: '4px solid #111', paddingBottom: '3px', marginBottom: '2px' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>Per 100g</div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '0.65rem', fontWeight: 700, borderBottom: '1px solid #111', padding: '2px 0' }}>
                        Unit
                      </div>
                      <div>
                        {nutritionData.indiaUK.rows.map((row, i) => (
                          <div key={i} style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                            borderBottom: '1px solid #ccc', padding: '2px 0', fontSize: '0.75rem',
                          }}>
                            <span style={{ fontWeight: 600 }}>{row.label}</span>
                            <div style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap' }}>
                              <span style={{ fontWeight: 700 }}>{row[prod.key]}</span>
                              <span style={{ color: '#666', fontSize: '0.68rem' }}>{row.unit}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: '0.75rem', fontSize: '0.72rem', color: 'var(--gray-500)', fontStyle: 'italic', textAlign: 'center' }}>
                  {nutritionData.indiaUK.footer}
                </p>
              </div>
            )}

            {/* ── USA / CANADA / GCC — three FDA-style labels ── */}
            {activeTab === 'usaCanadaGCC' && (
              <div>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
                  {nutritionData.usaCanadaGCC.products.map((product, i) => (
                    <NutritionLabel key={i} product={product} />
                  ))}
                </div>
                <p style={{ marginTop: '0.75rem', fontSize: '0.7rem', color: 'var(--gray-500)', fontStyle: 'italic', textAlign: 'center' }}>
                  {nutritionData.usaCanadaGCC.footer}
                </p>
              </div>
            )}

            {/* ── AUSTRALIA / NZ — three FDA-style labels ── */}
            {activeTab === 'ausNZ' && (
              <div>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
                  {nutritionData.ausNZ.products.map((product, i) => (
                    <AusNZLabel key={i} product={product} />
                  ))}
                </div>
                <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--gray-500)', fontStyle: 'italic' }}>
                  {nutritionData.ausNZ.footer}
                </p>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Key Highlights strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '3rem', justifyContent: 'center' }}
        >
          {[
            { badge: '8.9g', label: 'Rich in Protein', sub: 'Per 100g (Pellets)', bg: 'rgba(76,175,80,0.1)', badgeBg: 'var(--brand-green)', badgeColor: 'white' },
            { badge: 'Low', label: 'Low Fat Content', sub: 'Guilt-free snacking', bg: 'rgba(255,215,0,0.12)', badgeBg: 'var(--brand-yellow)', badgeColor: 'var(--brand-red)' },
            { badge: '0',   label: 'No Trans Fat',    sub: 'All three products',  bg: 'rgba(178,34,34,0.05)', badgeBg: 'var(--brand-red)', badgeColor: 'white' },
          ].map((h, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem',
              backgroundColor: h.bg, borderRadius: '1rem', flex: '1 1 220px', maxWidth: '340px',
            }}>
              <div style={{
                width: '3rem', height: '3rem', backgroundColor: h.badgeBg, color: h.badgeColor,
                borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '0.8rem', flexShrink: 0,
              }}>
                {h.badge}
              </div>
              <div>
                <p style={{ fontWeight: 700, color: 'var(--gray-800)' }}>{h.label}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>{h.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Did you know */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            marginTop: '1.5rem', padding: '1.5rem 2rem',
            backgroundColor: 'var(--brand-green)', color: 'white',
            borderRadius: '1.5rem', boxShadow: '0 20px 40px rgba(76,175,80,0.2)',
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', zIndex: 10 }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>Did you know?</h4>
            <p style={{ opacity: 0.9, fontSize: '0.95rem' }}>
              Whole wheat provides essential fiber and nutrients that are often lost in processed flours. Jal Balls Pani Puri Pellets contain <strong>4.1g of dietary fibre per 100g</strong> — a wholesome, guilt-free snack!
            </p>
          </div>
          <ChevronRight style={{ position: 'absolute', right: '-1rem', bottom: '-1rem', width: '6rem', height: '6rem', opacity: 0.1 }} />
        </motion.div>

      </div>

      {/* Decorative blobs */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '16rem', height: '16rem', backgroundColor: 'var(--brand-yellow)', opacity: 0.1, borderRadius: '9999px', filter: 'blur(3rem)', marginRight: '-8rem', marginTop: '-8rem' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '24rem', height: '24rem', backgroundColor: 'var(--brand-green)', opacity: 0.1, borderRadius: '9999px', filter: 'blur(3rem)', marginLeft: '-12rem', marginBottom: '-12rem' }} />
    </section>
  );
}
