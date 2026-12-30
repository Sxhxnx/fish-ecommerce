import { useState } from 'react';
export default function Navbar({ managementPage = false, cartCount = 0, onCartClick }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="brand" href="/">TIDE <span>&</span> TABLE</a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main navigation">
      {managementPage ? <a href="/">View storefront</a> : <>
        <a href="#categories" onClick={() => setOpen(false)}>Categories</a>
        <a href="#featured" onClick={() => setOpen(false)}>Fresh catch</a>
        <button className="nav-cart" type="button" onClick={() => { setOpen(false); onCartClick(); }}>Cart ({cartCount})</button>
      </>}
      <a href="#store-info" onClick={() => setOpen(false)}>Store info</a>
    </nav>
  </header>;
}
