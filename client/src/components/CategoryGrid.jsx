export const categories = ['Fresh Fish', 'Shellfish', 'Prawns', 'Crab'];
export default function CategoryGrid() {
  return <section id="categories" className="section reveal-on-scroll"><div className="section-heading"><p className="eyebrow">EXPLORE THE RANGE</p><h2>Seafood, simply sorted.</h2></div>
    <div className="category-grid">{categories.map((category, index) => <div className="category" key={category}><span className="category-number">0{index + 1}</span><h3>{category}</h3></div>)}</div>
  </section>;
}
