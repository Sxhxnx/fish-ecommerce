export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title"><div className="hero-copy">
    <p className="eyebrow">TIDE & TABLE · SEAFOOD MARKET</p>
    <h1 id="hero-title">From the coast <em>to your kitchen.</em></h1>
    <p>Explore a straightforward selection of fish and seafood for the meals you love to make.</p>
    <a className="primary-button" href="#featured">Browse the catch <span aria-hidden="true">↗</span></a>
  </div><div className="hero-visual"><img src="/images/seafood-hero.png" alt="Fresh fish, prawns, mussels and crab arranged on a market counter" /></div></section>;
}
