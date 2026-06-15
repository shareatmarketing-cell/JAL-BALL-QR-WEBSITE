import { useState } from 'react';
import './Nutrition.css';

const accordionData = [
  {
    title: "Puri Pellets",
    subtitle: "Ready-to-fry semolina balls",
    ingredients: "Semolina (Sooji/Rava), Refined Wheat Flour, Water, Salt, Edible Vegetable Oil (contains Soy)",
    nutrition: [
      { label: "Energy", value: "365 kcal / 100g" },
      { label: "Protein", value: "8.2g" },
      { label: "Carbohydrates", value: "72g" },
      { label: "Fat", value: "4.5g" },
      { label: "Sodium", value: "480mg" },
    ],
  },
  {
    title: "Mint Paste",
    subtitle: "Mint · Coriander · Chilli concentrate",
    ingredients: "Fresh Mint Leaves, Coriander (Dhania), Green Chilli, Ginger, Black Salt (Kala Namak), Cumin (Jeera), Dried Mango Powder (Amchur), Citric Acid, Salt, Preservatives (INS 211)",
    nutrition: [
      { label: "Energy", value: "48 kcal / 100g" },
      { label: "Protein", value: "3.1g" },
      { label: "Carbohydrates", value: "7.2g" },
      { label: "Fat", value: "1.2g" },
      { label: "Sodium", value: "1240mg" },
    ],
  },
  {
    title: "Mittha Paste",
    subtitle: "Dates · Tamarind sweet-tangy sauce",
    ingredients: "Tamarind Pulp, Dates (Khajoor), Jaggery, Dry Ginger Powder, Cumin (Roasted), Black Salt, Red Chilli Powder, Asafoetida (Hing), Salt, Preservatives (INS 211)",
    nutrition: [
      { label: "Energy", value: "186 kcal / 100g" },
      { label: "Protein", value: "1.8g" },
      { label: "Carbohydrates", value: "44g" },
      { label: "Fat", value: "0.4g" },
      { label: "Sodium", value: "620mg" },
    ],
  },
];

function AccordionItem({ item, isOpen, onToggle, index }) {
  return (
    <div className={`nutrition__item ${isOpen ? 'nutrition__item--open' : ''}`}>
      <button
        className="nutrition__trigger"
        aria-expanded={isOpen}
        aria-controls={`nutrition-panel-${index}`}
        id={`nutrition-trigger-${index}`}
        onClick={onToggle}
      >
        <div className="nutrition__trigger-info">
          <span className="nutrition__trigger-title">{item.title}</span>
          <span className="nutrition__trigger-sub">{item.subtitle}</span>
        </div>
        <div className={`nutrition__chevron ${isOpen ? 'nutrition__chevron--open' : ''}`} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      <div
        id={`nutrition-panel-${index}`}
        role="region"
        aria-labelledby={`nutrition-trigger-${index}`}
        className="nutrition__panel"
        hidden={!isOpen}
      >
        <div className="nutrition__panel-inner">
          <div className="nutrition__ingredients">
            <h4 className="nutrition__sub-heading">Ingredients</h4>
            <p className="nutrition__ingredients-text">{item.ingredients}</p>
          </div>
          <div className="nutrition__facts">
            <h4 className="nutrition__sub-heading">Nutritional Info (per 100g)</h4>
            <table className="nutrition__table" aria-label={`Nutrition facts for ${item.title}`}>
              <tbody>
                {item.nutrition.map((row, i) => (
                  <tr key={i} className="nutrition__row">
                    <td className="nutrition__row-label">{row.label}</td>
                    <td className="nutrition__row-value">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Nutrition() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="nutrition" aria-labelledby="nutrition-title">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">Transparency First</span>
          <h2 id="nutrition-title" className="section-title">Ingredients &amp; Nutrition</h2>
          <p className="section-subtitle">
            We believe in full transparency. Here's exactly what goes into each component of your Jal Balls kit.
          </p>
        </div>

        <div className="nutrition__accordion" data-aos="fade-up" data-aos-delay="100" role="list">
          {accordionData.map((item, i) => (
            <AccordionItem
              key={i}
              index={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        <div className="nutrition__allergen" role="note" data-aos="fade-up" data-aos-delay="200">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p>
            <strong>Allergen Notice:</strong> Contains <strong>Wheat Gluten</strong> (Puri Pellets).
            Manufactured in a facility that processes Soy and Sesame products. Not suitable for individuals
            with gluten intolerance or Coeliac disease.
          </p>
        </div>
      </div>
    </section>
  );
}
