import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import FlashSales from './components/sections/FlashSales';
import BrowseByCategory from './components/sections/BrowseByCategory';
import BestSelling from './components/sections/BestSelling';
import PromoBanner from './components/sections/PromoBanner';
import ExploreProducts from './components/sections/ExploreProducts';
import NewArrival from './components/sections/NewArrival';
import TrustBadges from './components/sections/TrustBadges';
import CartDrawer from './components/ui/CartDrawer';
import WishlistDrawer from './components/ui/WishlistDrawer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const addToCart = (product) => setCartItems(prev => [...prev, product]);

  const removeFromCart = (idx) => setCartItems(prev => prev.filter((_, i) => i !== idx));

  const toggleWishlist = (product) => setWishlistItems(prev =>
    prev.find(p => p.id === product.id)
      ? prev.filter(p => p.id !== product.id)
      : [...prev, product]
  );

  const sectionProps = { addToCart, toggleWishlist, wishlistItems };

  return (
    <div className="app">
      <TopBar />
      <Header
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
        onCartClick={() => setCartOpen(true)}
        onWishlistClick={() => setWishlistOpen(true)}
      />
      <main>
        <HeroSection />
        <FlashSales {...sectionProps} />
        <BrowseByCategory />
        <BestSelling {...sectionProps} />
        <PromoBanner />
        <ExploreProducts {...sectionProps} />
        <NewArrival />
        <TrustBadges />
      </main>
      <Footer />

      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
        />
      )}
      {wishlistOpen && (
        <WishlistDrawer
          wishlistItems={wishlistItems}
          onClose={() => setWishlistOpen(false)}
          onRemove={toggleWishlist}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;
