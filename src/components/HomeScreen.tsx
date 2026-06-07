import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  MapPin, 
  ChevronRight, 
  ShoppingBag, 
  Sparkles, 
  Tv, 
  Clock, 
  Plus, 
  Minus, 
  Zap,
  ArrowLeft,
  X,
  Star,
  Check,
  ArrowRight,
  Home
} from 'lucide-react';
import { TransformationSlider } from './TransformationSlider';
import { MysteryWheel } from './MysteryWheel';

export const HomeScreen: React.FC = () => {
  const {
    categories,
    products,
    cart,
    cartCount,
    user,
    setScreen,
    setSelectedProductId,
    addToCart,
    removeFromCart,
    activeTheme,
    switchTheme,
    toggleChat,
    isSubscribed,
    setIsSubscribed,
    selectedCategory,
    setSelectedCategory
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  const [currentPlaceholderIdx, setCurrentPlaceholderIdx] = useState(0);
  const [prevPlaceholderIdx, setPrevPlaceholderIdx] = useState(0);
  const [placeholderAnimating, setPlaceholderAnimating] = useState(false);
  const placeholders = [
    "Search coffee, brown eggs, paneer...",
    "Search fresh paneer...",
    "Search organic brown eggs...",
    "Search Amul pasteurised butter...",
    "Search pure cow ghee...",
    "Search idli dosa batter...",
    "Search healthy organic oats...",
    "Search Lipton green tea...",
    "Search dairy milk silk..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevPlaceholderIdx(currentPlaceholderIdx);
      setCurrentPlaceholderIdx((prev) => (prev + 1) % placeholders.length);
      setPlaceholderAnimating(true);
      setTimeout(() => {
        setPlaceholderAnimating(false);
      }, 450);
    }, 3000);
    return () => clearInterval(interval);
  }, [currentPlaceholderIdx]);

  // Theme cycling: cycle to next theme on arrow click
  const themeOrder: Array<'fit_journey' | 'late_night' | 'brunch_feast'> = ['fit_journey', 'late_night', 'brunch_feast'];
  const handleNextTheme = () => {
    const currentIndex = themeOrder.indexOf(activeTheme.id);
    const nextIndex = (currentIndex + 1) % themeOrder.length;
    switchTheme(themeOrder[nextIndex]);
  };

  // Filter products by active theme
  const themeProducts = products.filter(p => activeTheme.primaryProductIds.includes(p.id));

  // Filter products by search query
  const searchFilteredProducts = searchQuery.trim() 
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())))
    : [];

  // Filter products by selected category
  const categoryProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : [];

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setScreen('pdp');
  };

  // Stepper quantity mapping
  const getProductQuantity = (productId: string) => {
    const item = cart.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  // Categories visual configuration (giving them emoji icons & warm gradients)
  const categoryMeta: Record<string, { emoji: string; color: string }> = {
    'Bread, Eggs & Paneer': { emoji: '🥚', color: '#fff9e6' },
    'Cold Drinks & Juices': { emoji: '🥤', color: '#e3f2fd' },
    'Snacks & Munchies': { emoji: '🍿', color: '#fff3e0' },
    'Breakfast & Instant Food': { emoji: '🍜', color: '#ede7f6' },
    'Sweet Tooth': { emoji: '🍫', color: '#fce4ec' },
    'Bakery & Biscuits': { emoji: '🍪', color: '#efebe9' },
    'Tea & Coffee': { emoji: '☕', color: '#efebe9' },
    'Atta, Rice & Dal': { emoji: '🌾', color: '#fbe9e7' },
    'Masala, Oil & More': { emoji: '🌶️', color: '#fbe9e7' },
    'Sauces & Spreads': { emoji: '🍯', color: '#fffde7' },
    'Organic & Healthy Living': { emoji: '🥗', color: '#e8f5e9' },
    'Baby Care': { emoji: '🍼', color: '#e1f5fe' },
    'Pharma & Wellness': { emoji: '💊', color: '#f3e5f5' },
    'Cleaning Essentials': { emoji: '🧼', color: '#e0f2f1' },
    'Home & Office': { emoji: '📓', color: '#eceff1' },
    'Personal Care': { emoji: '🧴', color: '#f3e5f5' }
  };

  return (
    <div className="home-container animate-fade-in no-scrollbar">
      {/* Top Banner Address / Delivery Countdown */}
      <div className="home-top-bar glass">
        {selectedCategory ? (
          <div className="category-top-nav" style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
            <button 
              className="back-arrow-btn" 
              onClick={() => setSelectedCategory(null)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--primary-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                padding: '4px',
                marginLeft: '-4px'
              }}
            >
              <ArrowLeft size={22} />
            </button>
            <span className="category-top-title" style={{ fontFamily: 'var(--font-title)', fontSize: '15px', fontWeight: 800, color: 'var(--text-dark)' }}>
              {selectedCategory}
            </span>
          </div>
        ) : (
          <>
            <div className="location-section" onClick={() => setSelectedCategory(null)}>
              <MapPin size={18} className="location-pin" />
              <div className="location-text">
                <span className="location-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Delivering to Mylapore
                  {isSubscribed && (
                    <span 
                      style={{ 
                        background: 'linear-gradient(45deg, #ffd700, #ffa500)', 
                        color: '#332200', 
                        fontSize: '8px', 
                        fontWeight: 900, 
                        padding: '1px 5px', 
                        borderRadius: '20px', 
                        boxShadow: '0 0 5px rgba(255,215,0,0.4)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '2px'
                      }}
                      title="Thangam Gold Member"
                    >
                      👑 GOLD
                    </span>
                  )}
                </span>
                <span className="location-address">{user?.address || '14, Luz Church Road'}</span>
              </div>
              <ChevronRight size={14} className="location-arrow" />
            </div>
            <div className="delivery-time-badge">
              <Clock size={12} className="time-badge-icon" />
              <span>15 MINS</span>
            </div>
          </>
        )}
      </div>

      {/* Main Scroll Content */}
      <div className="home-scroll-content no-scrollbar">
        {/* Search Bar Input */}
        <div className="search-section">
          <div className="search-bar-wrapper">
            <Search size={18} className="search-icon" />
            {searchQuery ? (
              <input 
                type="text" 
                placeholder="" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedCategory(null);
                }}
                className="home-search-input"
                autoFocus
              />
            ) : (
              <div className="search-placeholder-area" onClick={() => {
                const inp = document.querySelector('.home-search-input-hidden') as HTMLInputElement;
                if (inp) { inp.style.display = 'block'; inp.focus(); }
              }}>
                {/* Outgoing text: slides upward and fades out */}
                {placeholderAnimating && (
                  <div className="placeholder-slide-wrapper exit-up" key={`prev-${prevPlaceholderIdx}`}>
                    <span className="placeholder-text">{placeholders[prevPlaceholderIdx]}</span>
                  </div>
                )}
                {/* Incoming text: enters from below sliding upward */}
                <div className={`placeholder-slide-wrapper ${placeholderAnimating ? 'enter-up' : ''}`} key={`curr-${currentPlaceholderIdx}`}>
                  <span className="placeholder-text">{placeholders[currentPlaceholderIdx]}</span>
                </div>
                <input 
                  type="text" 
                  value=""
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedCategory(null);
                  }}
                  className="home-search-input home-search-input-ghost"
                />
              </div>
            )}
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* View Mode Router */}
        {searchQuery.trim() ? (
          /* ================= SEARCH RESULTS VIEW ================= */
          <div className="search-grid-container animate-scale-in">
            <div className="section-header">
              <h3 className="section-title">Search Results ({searchFilteredProducts.length})</h3>
              <button className="clear-link-btn" onClick={() => setSearchQuery('')}>
                Clear Search
              </button>
            </div>
            
            {searchFilteredProducts.length === 0 ? (
              <div className="no-search-results">
                <p>No matches found at Thangam Stores. Try searching "onion", "coffee" or "coriander"!</p>
                
                <h4 className="trending-title">Trending Searches</h4>
                <div className="trending-tags-row">
                  <button onClick={() => setSearchQuery('rice')} className="trending-tag">India Gate Rice</button>
                  <button onClick={() => setSearchQuery('coffee')} className="trending-tag">Nescafe Coffee</button>
                  <button onClick={() => setSearchQuery('soap')} className="trending-tag">Lux Soap</button>
                  <button onClick={() => setSearchQuery('paneer')} className="trending-tag">Milky Mist Paneer</button>
                </div>
              </div>
            ) : (
              <div className="products-listing-grid">
                {searchFilteredProducts.map(prod => {
                  const qty = getProductQuantity(prod.id);
                  return (
                    <div key={prod.id} className="listing-prod-card animate-scale-in">
                      <div className="listing-image-wrapper" onClick={() => handleProductClick(prod.id)}>
                        <img src={prod.image} alt={prod.name} />
                        <span className="listing-rating-tag"><Star size={10} fill="#d8a848" color="#d8a848" /> {prod.rating}</span>
                      </div>
                      <div className="listing-info">
                        <span className="listing-weight">{prod.weight}</span>
                        <h4 className="listing-title" onClick={() => handleProductClick(prod.id)}>{prod.name}</h4>
                        <div className="listing-footer">
                          <div className="listing-price-box">
                            <span className="listing-price">₹{prod.price}</span>
                            <div className="listing-price-trends">
                              <span className="listing-strike">₹{prod.originalPrice}</span>
                              {prod.priceTrend && prod.priceTrend.direction !== 'stable' && (
                                <span className={`trend-badge ${prod.priceTrend.direction}`}>
                                  {prod.priceTrend.direction === 'down' ? '↓' : '↑'} {prod.priceTrend.percentage}%
                                </span>
                              )}
                            </div>
                          </div>
                          {qty > 0 ? (
                            <div className="stepper-container listing-stepper">
                              <button className="stepper-btn" onClick={() => removeFromCart(prod.id)}>
                                <Minus size={10} />
                              </button>
                              <span className="stepper-value">{qty}</span>
                              <button className="stepper-btn" onClick={() => addToCart(prod.id)}>
                                <Plus size={10} />
                              </button>
                            </div>
                          ) : (
                            <button onClick={() => addToCart(prod.id)} className="listing-add-btn">
                              ADD
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : selectedCategory ? (
          /* ================= CATEGORY BROWSE VIEW ================= */
          <div className="category-browse-container animate-scale-in">
            
            <div className="category-browse-header glass">
              <span className="cat-browse-emoji">
                {categoryMeta[selectedCategory]?.emoji || '🛒'}
              </span>
              <div>
                <h2>{selectedCategory}</h2>
                <p>{categoryProducts.length} Premium items in stock</p>
              </div>
            </div>

            {(selectedCategory === 'Atta, Rice & Dal' || selectedCategory === 'Masala, Oil & More') && (
              <div className="wholesale-market-ticker animate-fade-in">
                <span className="wholesale-dot"></span>
                <p>⚖️ <strong>Koyambedu Wholesale Index:</strong> Staples & Oil dynamic pricing updated at 6:00 AM today.</p>
              </div>
            )}

            {categoryProducts.length === 0 ? (
              <div className="empty-category">
                <p>No products loaded in this category yet. Ask AI chatbot for quick stocking details!</p>
                <button className="btn-primary" onClick={() => toggleChat(true)}>Ask Assistant</button>
              </div>
            ) : (
              <div className="products-listing-grid">
                {categoryProducts.map(prod => {
                  const qty = getProductQuantity(prod.id);
                  return (
                    <div key={prod.id} className="listing-prod-card animate-scale-in">
                      <div className="listing-image-wrapper" onClick={() => handleProductClick(prod.id)}>
                        <img src={prod.image} alt={prod.name} />
                        <span className="listing-rating-tag"><Star size={10} fill="#d8a848" color="#d8a848" /> {prod.rating}</span>
                      </div>
                      <div className="listing-info">
                        <span className="listing-weight">{prod.weight}</span>
                        <h4 className="listing-title" onClick={() => handleProductClick(prod.id)}>{prod.name}</h4>
                        <div className="listing-footer">
                          <div className="listing-price-box">
                            <span className="listing-price">₹{prod.price}</span>
                            <div className="listing-price-trends">
                              <span className="listing-strike">₹{prod.originalPrice}</span>
                              {prod.priceTrend && prod.priceTrend.direction !== 'stable' && (
                                <span className={`trend-badge ${prod.priceTrend.direction}`}>
                                  {prod.priceTrend.direction === 'down' ? '↓' : '↑'} {prod.priceTrend.percentage}%
                                </span>
                              )}
                            </div>
                          </div>
                          {qty > 0 ? (
                            <div className="stepper-container listing-stepper">
                              <button className="stepper-btn" onClick={() => removeFromCart(prod.id)}>
                                <Minus size={10} />
                              </button>
                              <span className="stepper-value">{qty}</span>
                              <button className="stepper-btn" onClick={() => addToCart(prod.id)}>
                                <Plus size={10} />
                              </button>
                            </div>
                          ) : (
                            <button onClick={() => addToCart(prod.id)} className="listing-add-btn">
                              ADD
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* ================= MAIN HOME VIEW ================= */
          <>
            {/* VIP Neon-Gold Styled Poster */}
            {isSubscribed ? (
              <div className="vip-neon-poster active animate-slide-up">
                <div className="neon-glow-bg"></div>
                <div className="vip-poster-header">
                  <span className="vip-gold-pill">👑 THANGAM GOLD MEMBER</span>
                  <span className="vip-status-glow">ACTIVE VIP CLUB</span>
                </div>
                <h2 className="vip-title">Welcome to the Inner Circle! 🎉</h2>
                <p className="vip-description">
                  Enjoy your exclusive premium benefits: unlimited free delivery on all orders above ₹99, 3x spins on the Golden Wheel of Wonder with 6-hour refreshes, and flat 10% extra member savings on checkout!
                </p>
                <div className="vip-benefits-grid">
                  <div className="vip-benefit-tag">🚚 Free Delivery Active</div>
                  <div className="vip-benefit-tag">🎡 3x Spins (6h Resets)</div>
                  <div className="vip-benefit-tag">💰 Flat 10% Extra Off</div>
                </div>
                <div className="vip-action-row">
                  <span className="vip-joined-date">Membership Active</span>
                  <button className="vip-cancel-btn" onClick={() => setIsSubscribed(false)}>
                    Deactivate VIP
                  </button>
                </div>
              </div>
            ) : (
              <div className="vip-neon-poster animate-slide-up">
                <div className="neon-glow-bg"></div>
                <div className="vip-poster-header">
                  <span className="vip-gold-pill">✨ THANGAM VIP GOLD</span>
                  <span className="vip-price-tag">Just ₹15/mo</span>
                </div>
                <h2 className="vip-title">Unlock Thangam Golden Wonder!</h2>
                <p className="vip-description">
                  Supercharge your shopping experience. Get unlimited free delivery, exclusive discounts, and become a VIP on our IPL Mystery Wheel with 3x more spins and 6-hourly refreshes!
                </p>
                <div className="vip-benefits-list">
                  <div className="vip-benefit-item">
                    <Check size={14} className="check-icon" />
                    <span><strong>FREE Delivery</strong> on all orders above ₹99</span>
                  </div>
                  <div className="vip-benefit-item">
                    <Check size={14} className="check-icon" />
                    <span><strong>3x Spins</strong> on the Golden Wheel of Wonder (9 total)</span>
                  </div>
                  <div className="vip-benefit-item">
                    <Check size={14} className="check-icon" />
                    <span><strong>6-hour refresh</strong> timer on the Golden Wheel instead of weekly</span>
                  </div>
                  <div className="vip-benefit-item">
                    <Check size={14} className="check-icon" />
                    <span><strong>Flat 10% Extra Discount</strong> on provisions</span>
                  </div>
                </div>
                <div className="vip-action-row">
                  <button 
                    className="vip-subscribe-btn" 
                    onClick={() => {
                      addToCart('sub-gold-membership');
                      setScreen('cart');
                    }}
                  >
                    ⚡ Join VIP Club & Add to Cart (₹15)
                  </button>
                  <span className="vip-badge-saving">Billed Monthly</span>
                </div>
              </div>
            )}

            {/* Categories Section */}
            <div className="section-container">
              <div className="section-header">
                <h3 className="section-title">Shop by Category</h3>
                <span className="section-subtitle">Select a category to browse products</span>
              </div>
              <div className="category-grid">
                {categories.map((cat) => {
                  const meta = categoryMeta[cat] || { emoji: '🛒', color: '#f5f5f5' };
                  return (
                    <div 
                      key={cat} 
                      className="home-category-card"
                      style={{ background: meta.color }}
                      onClick={() => setSelectedCategory(cat)} // Now opens category products browse!
                    >
                      <span className="cat-emoji">{meta.emoji}</span>
                      <span className="cat-name">{cat}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Feature A: Story-Driven Video Merchandising */}
            <div className="section-container video-merchandising-section">
              <div className="section-header">
                <div className="section-title-with-icon">
                  <Tv size={18} className="title-icon-live" />
                  <h3 className="section-title">Thangam Living Stories</h3>
                </div>
              </div>

              <div className="video-card-wrapper">
                <div 
                  className="video-card glass"
                  onClick={() => {
                    const shelf = document.querySelector('.theme-products-shelf');
                    if (shelf) {
                      shelf.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  <div className="video-overlay-gradient"></div>
                  {/* High-quality themed lifestyle photo */}
                  <img 
                    src={activeTheme.posterUrl} 
                    alt={activeTheme.title}
                    className="story-video"
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                  
                  <div className="video-info-overlay">
                    <span className="story-theme-badge">{activeTheme.tagline}</span>
                    <h4 className="story-title">{activeTheme.title}</h4>
                    <p className="story-desc">{activeTheme.description}</p>
                  </div>
                </div>

                {/* Big Right Arrow to cycle themes */}
                <button 
                  className="theme-cycle-arrow" 
                  onClick={(e) => { e.stopPropagation(); handleNextTheme(); }}
                  title="Next theme"
                >
                  <ArrowRight size={28} strokeWidth={2.5} />
                </button>
              </div>

              {/* Fitness Transformation Slider (Fit Journey Theme Only) */}
              {activeTheme.id === 'fit_journey' && (
                <div style={{ margin: '8px 0 16px 0' }} className="animate-slide-up">
                  <TransformationSlider 
                    title="Thangam Fit Swap Transformation"
                    subtitle="Double tap your fitness goals!"
                    description="Drag the slider to see how local Chennai neighbors swapped processed foods for organic oats, green tea, raw seeds, and roasted almonds to achieve their target weight! Click to browse health foods."
                    onClick={() => {
                      const shelf = document.querySelector('.theme-products-shelf');
                      if (shelf) {
                        shelf.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  />
                </div>
              )}

              {/* IPL Mystery Wheel of Wonder (Late Night Theme Only) */}
              {activeTheme.id === 'late_night' && (
                <div style={{ margin: '8px 0 16px 0' }} className="animate-scale-in">
                  <MysteryWheel />
                </div>
              )}

              {/* Curated Theme Product Shelf */}
              <div className="theme-products-shelf">
                <h4 className="shelf-title">Curated Selection</h4>
                <div className="theme-products-scroll no-scrollbar">
                  {themeProducts.map((prod) => {
                    const qty = getProductQuantity(prod.id);
                    return (
                      <div key={prod.id} className="theme-prod-card animate-scale-in">
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          className="theme-prod-img" 
                          onClick={() => handleProductClick(prod.id)}
                        />
                        <div className="theme-prod-details">
                          <h5 className="theme-prod-name" onClick={() => handleProductClick(prod.id)}>
                            {prod.name}
                          </h5>
                          <span className="theme-prod-weight">{prod.weight}</span>
                          <div className="theme-prod-footer">
                            <div className="theme-prod-price-row">
                              <span className="theme-price">₹{prod.price}</span>
                              <span className="theme-strike">₹{prod.originalPrice}</span>
                            </div>
                            {qty > 0 ? (
                              <button 
                                className="theme-add-btn added"
                                onClick={() => addToCart(prod.id)}
                              >
                                +{qty}
                              </button>
                            ) : (
                              <button 
                                className="theme-add-btn"
                                onClick={() => addToCart(prod.id)}
                              >
                                <Plus size={10} /> ADD
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>



            {/* High Conversion Banner: Delivery Trust */}
            <div className="delivery-trust-banner glass">
              <Zap size={20} className="trust-zap" />
              <div className="trust-text">
                <strong>Mylapore Neighborhood Trust Guarantee</strong>
                <span>Freshness certified or 100% money back instantly.</span>
              </div>
            </div>
          </>
        )}
        
        {/* Extra spacing at bottom to avoid nav overlapping */}
        <div style={{ height: '130px' }}></div>
      </div>



      {/* Bottom Navigation Bar */}
      <div className="bottom-nav-bar glass">
        <button className="nav-item active" onClick={() => { setSelectedCategory(null); setSearchQuery(''); setScreen('home'); }}>
          <Home size={20} />
          <span>Home</span>
        </button>

        <button className="nav-item nav-ai-item" onClick={() => toggleChat(true)}>
          <div className="nav-ai-glow"></div>
          <Sparkles size={22} className="ai-icon" />
          <span>Ask AI Assistant</span>
        </button>
        <button className="nav-item cart-nav-item" onClick={() => setScreen('cart')}>
          <div className="cart-badge-container">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge-dot">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </button>
      </div>

      <style>{`
        .home-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #fbfbfa;
          height: 100%;
          position: relative;
        }

        .home-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-light);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .location-section {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .location-pin {
          color: var(--primary-color);
        }

        .location-text {
          display: flex;
          flex-direction: column;
        }

        .location-title {
          font-family: var(--font-title);
          font-size: 13px;
          font-weight: 700;
          color: var(--text-dark);
        }

        .location-address {
          font-size: 10px;
          color: var(--text-muted);
          max-width: 180px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .location-arrow {
          color: var(--text-light);
        }

        .delivery-time-badge {
          background: var(--accent-light);
          color: var(--accent-dark);
          padding: 6px 10px;
          border-radius: var(--radius-sm);
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 10px;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 4px;
          border: 1px solid rgba(216, 168, 72, 0.2);
        }

        .home-scroll-content {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .search-section {
          position: relative;
        }

        .search-bar-wrapper {
          display: flex;
          align-items: center;
          background: #f4f6f4;
          border-radius: var(--radius-md);
          padding: 0 16px;
          border: 1.5px solid transparent;
          transition: all var(--transition-fast);
        }

        .search-bar-wrapper:focus-within {
          border-color: var(--primary-color);
          background: white;
          box-shadow: 0 0 0 3px var(--primary-glow);
        }

        .search-icon {
          color: var(--text-light);
        }

        .search-placeholder-area {
          flex: 1;
          position: relative;
          height: 44px;
          overflow: hidden;
          cursor: text;
          display: flex;
          align-items: center;
        }

        .home-search-input-ghost {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: text;
        }

        .placeholder-slide-wrapper {
          position: absolute;
          left: 10px;
          width: calc(100% - 10px);
          transform: translateY(0);
          opacity: 1;
        }

        /* Old text exits upward */
        .placeholder-slide-wrapper.exit-up {
          animation: placeholderExitUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        /* New text enters from below */
        .placeholder-slide-wrapper.enter-up {
          animation: placeholderEnterUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes placeholderExitUp {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-110%);
            opacity: 0;
          }
        }

        @keyframes placeholderEnterUp {
          0% {
            transform: translateY(110%);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .placeholder-text {
          font-size: 13px;
          color: var(--text-light);
          font-family: var(--font-body);
          white-space: nowrap;
          pointer-events: none;
        }

        .home-search-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 10px;
          font-size: 13px;
          outline: none;
          color: var(--text-dark);
          font-family: var(--font-body);
        }

        .clear-search-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .clear-link-btn {
          background: transparent;
          border: none;
          color: var(--primary-color);
          font-weight: 700;
          font-size: 11px;
          cursor: pointer;
        }

        /* Wholesale market rate ticker */
        .wholesale-market-ticker {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--accent-light);
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          border: 1.5px solid rgba(216, 168, 72, 0.2);
          margin-top: 4px;
        }

        .wholesale-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #2e7d32;
          animation: float 2s infinite ease-in-out;
        }

        .wholesale-market-ticker p {
          font-size: 10px;
          color: var(--accent-dark);
          line-height: 1.3;
        }

        /* Listing Product Grid styles for search & category browse */
        .products-listing-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-top: 14px;
        }

        .listing-prod-card {
          background: white;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-medium);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          display: flex;
          flex-direction: column;
        }

        .listing-image-wrapper {
          position: relative;
          height: 120px;
          width: 100%;
          background: #fafafa;
          cursor: pointer;
        }

        .listing-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .listing-rating-tag {
          position: absolute;
          bottom: 8px;
          left: 8px;
          background: rgba(255, 255, 255, 0.9);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 9px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 2px;
          border: 1.5px solid var(--border-light);
        }

        .listing-info {
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          justify-content: space-between;
        }

        .listing-weight {
          font-size: 9px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .listing-title {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-dark);
          line-height: 1.3;
          height: 32px;
          overflow: hidden;
          cursor: pointer;
        }

        .listing-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
        }

        .listing-price-box {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .listing-price {
          font-size: 13px;
          font-weight: 750;
          color: var(--text-dark);
          font-family: var(--font-title);
        }

        .listing-price-trends {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .trend-badge {
          font-size: 8px;
          font-weight: 850;
          padding: 1px 4px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .trend-badge.down {
          background: #e6f7e8;
          color: #2e7d32;
        }

        .trend-badge.up {
          background: #ffebee;
          color: #c62828;
        }

        .listing-strike {
          font-size: 9px;
          text-decoration: line-through;
          color: var(--text-light);
        }

        .listing-add-btn {
          border: 1.5px solid var(--primary-color);
          background: transparent;
          color: var(--primary-color);
          font-weight: 700;
          font-size: 10px;
          padding: 6px 16px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .listing-add-btn:active {
          background: var(--primary-color);
          color: white;
        }

        .listing-stepper {
          width: 80px;
          height: 30px;
        }

        /* Category Browse styles */
        .category-browse-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-bottom: 120px;
        }

        .back-to-categories-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-weight: 600;
          font-size: 12px;
          cursor: pointer;
          align-self: flex-start;
        }

        .category-browse-header {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px;
          border-radius: var(--radius-lg);
          background: white;
          border: 1.5px solid var(--border-medium);
        }

        .cat-browse-emoji {
          font-size: 32px;
        }

        .category-browse-header h2 {
          font-family: var(--font-title);
          font-size: 16px;
          font-weight: 800;
          color: var(--text-dark);
        }

        .category-browse-header p {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .empty-category {
          padding: 40px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .empty-category p {
          font-size: 12px;
          color: var(--text-muted);
          max-width: 240px;
          line-height: 1.4;
        }

        /* Search Results Empty */
        .no-search-results {
          padding: 30px 10px;
          text-align: center;
        }

        .no-search-results p {
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 24px;
        }

        .trending-title {
          font-family: var(--font-title);
          font-size: 12px;
          font-weight: 700;
          color: var(--text-dark);
          text-align: left;
          margin-bottom: 10px;
        }

        .trending-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-start;
        }

        .trending-tag {
          border: 1px solid var(--border-medium);
          background: white;
          padding: 8px 14px;
          border-radius: 100px;
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .trending-tag:active {
          background: var(--accent-light);
          color: var(--accent-dark);
          border-color: var(--accent-color);
        }

        .subscription-banner {
          background: linear-gradient(135deg, #162a45 0%, #0c1524 100%);
          border-radius: var(--radius-lg);
          padding: 18px;
          color: white;
          border: 1px solid rgba(255, 215, 0, 0.25);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
          position: relative;
          overflow: hidden;
          transition: all var(--transition-slow);
        }

        .subscription-banner::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .subscription-banner.active {
          background: linear-gradient(135deg, #1e3c2f 0%, #0c1a13 100%);
          border-color: #ffd700;
          box-shadow: 0 4px 20px rgba(255, 215, 0, 0.15);
        }

        .sub-badge-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .sub-badge {
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #332200;
          font-size: 8px;
          font-weight: 900;
          padding: 3px 8px;
          border-radius: 4px;
          letter-spacing: 0.8px;
          box-shadow: 0 2px 5px rgba(255,215,0,0.3);
        }

        .sub-active-status {
          font-size: 9px;
          font-weight: 800;
          color: #10b981;
          letter-spacing: 0.5px;
        }

        .sub-title {
          font-family: var(--font-title);
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 6px;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .sub-tagline {
          font-size: 11px;
          opacity: 0.9;
          line-height: 1.45;
          margin-bottom: 14px;
        }

        .sub-action-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .sub-btn {
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #332200;
          border: none;
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 11px;
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: 0 3px 8px rgba(255,215,0,0.2);
        }

        .sub-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(255,215,0,0.4);
        }

        .sub-btn:active {
          transform: translateY(0);
        }

        .sub-btn.active {
          background: rgba(255, 255, 255, 0.15);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.4);
          box-shadow: none;
        }

        .sub-btn.active:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #f87171;
          border-color: #ef4444;
        }

        .sub-offers {
          font-family: var(--font-title);
          font-size: 10px;
          font-weight: 800;
          color: #ffd700;
          letter-spacing: 0.5px;
        }

        .section-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }

        .section-title {
          font-family: var(--font-title);
          font-size: 16px;
          font-weight: 700;
          color: var(--text-dark);
        }

        .section-subtitle {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }

        .home-category-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 10px 4px;
          border-radius: var(--radius-md);
          border: 1px solid rgba(13, 92, 58, 0.04);
          cursor: pointer;
          transition: all var(--transition-fast);
          min-height: 76px;
        }

        .home-category-card:active {
          transform: scale(0.92);
        }

        .cat-emoji {
          font-size: 20px;
          margin-bottom: 4px;
        }

        .cat-name {
          font-size: 9px;
          font-weight: 700;
          color: var(--text-dark);
          text-align: center;
          line-height: 1.2;
          max-width: 72px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .video-merchandising-section {
          background: #ffffff;
          border-radius: var(--radius-lg);
          padding: 16px;
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
        }

        .video-card-wrapper {
          position: relative;
        }

        .section-title-with-icon {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .title-icon-live {
          color: #ef4444;
          animation: float 2s infinite ease-in-out;
        }

        .theme-toggle-btn {
          border: none;
          background: var(--accent-light);
          color: var(--accent-dark);
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 11px;
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          cursor: pointer;
        }

        .video-card {
          height: 200px;
          border-radius: var(--radius-md);
          overflow: hidden;
          position: relative;
          background: #000;
          margin-bottom: 12px;
          cursor: pointer;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .video-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.15);
        }

        .theme-cycle-arrow {
          position: absolute;
          right: -2px;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 72px;
          border: none;
          border-radius: 8px 0 0 8px;
          background: linear-gradient(135deg, rgba(13, 92, 58, 0.85), rgba(13, 92, 58, 0.65));
          backdrop-filter: blur(8px);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: -3px 0 12px rgba(0,0,0,0.25);
        }

        .theme-cycle-arrow:hover {
          background: linear-gradient(135deg, rgba(13, 92, 58, 0.95), rgba(216, 168, 72, 0.8));
          width: 50px;
          box-shadow: -4px 0 18px rgba(0,0,0,0.35);
        }

        .theme-cycle-arrow:active {
          transform: translateY(-50%) scale(0.92);
        }

        .theme-cycle-arrow svg {
          filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
          transition: transform 0.2s ease;
        }

        .theme-cycle-arrow:hover svg {
          transform: translateX(3px);
        }

        .video-overlay-gradient {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(0deg, rgba(13, 92, 58, 0.9) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.2) 100%);
          z-index: 2;
          pointer-events: none;
        }

        .story-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.8;
        }

        .video-info-overlay {
          position: absolute;
          bottom: 12px;
          left: 12px;
          right: 12px;
          z-index: 3;
          color: white;
        }

        .story-theme-badge {
          font-size: 8px;
          font-weight: 800;
          color: var(--accent-color);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .story-title {
          font-family: var(--font-title);
          font-size: 13px;
          font-weight: 700;
          margin-top: 2px;
        }

        .story-desc {
          font-size: 9px;
          opacity: 0.85;
          margin-top: 2px;
          line-height: 1.3;
        }

        .theme-products-shelf {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .shelf-title {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .theme-products-scroll {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .theme-prod-card {
          flex-shrink: 0;
          width: 120px;
          background: #fafbf9;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-medium);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .theme-prod-img {
          width: 100%;
          height: 70px;
          object-fit: cover;
          cursor: pointer;
        }

        .theme-prod-details {
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          justify-content: space-between;
        }

        .theme-prod-name {
          font-size: 10px;
          font-weight: 600;
          color: var(--text-dark);
          line-height: 1.2;
          height: 24px;
          overflow: hidden;
          cursor: pointer;
        }

        .theme-prod-weight {
          font-size: 8px;
          color: var(--text-muted);
        }

        .theme-prod-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 4px;
        }

        .theme-prod-price-row {
          display: flex;
          flex-direction: column;
        }

        .theme-price {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-dark);
        }

        .theme-strike {
          font-size: 8px;
          text-decoration: line-through;
          color: var(--text-light);
        }

        .theme-add-btn {
          border: none;
          background: var(--primary-color);
          color: white;
          font-size: 8px;
          font-weight: 700;
          padding: 4px 8px;
          border-radius: var(--radius-xs);
          cursor: pointer;
        }

        .theme-add-btn.added {
          background: var(--accent-color);
          color: var(--text-dark);
        }

        .delivery-trust-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          border-radius: var(--radius-md);
          background: var(--accent-light);
          border: 1px solid rgba(216, 168, 72, 0.15);
        }

        .trust-zap {
          color: var(--accent-color);
          fill: var(--accent-color);
        }

        .trust-text {
          display: flex;
          flex-direction: column;
          font-size: 10px;
        }

        .trust-text strong {
          color: var(--text-dark);
        }

        .trust-text span {
          color: var(--text-muted);
          margin-top: 2px;
        }

        .bottom-nav-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 64px;
          display: flex;
          justify-content: space-around;
          align-items: center;
          border-top: 1px solid var(--border-light);
          z-index: 100;
          background: var(--bg-glass);
        }

        .nav-item {
          background: transparent;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          color: var(--text-light);
          cursor: pointer;
          font-size: 9px;
          font-weight: 600;
          width: 60px;
          transition: color var(--transition-fast);
        }

        .nav-item.active {
          color: var(--primary-color);
        }

        .nav-ai-item {
          position: relative;
          margin-top: -20px;
        }

        .ai-icon {
          color: var(--accent-color);
          fill: var(--accent-color);
          z-index: 3;
          animation: float 3s infinite ease-in-out;
        }

        .nav-ai-glow {
          position: absolute;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--primary-color);
          z-index: 1;
          box-shadow: 0 0 15px var(--primary-glow);
          border: 2px solid var(--accent-color);
        }

        .nav-ai-item span {
          z-index: 3;
          color: var(--accent-color) !important;
          font-weight: 700;
          margin-top: 18px;
        }

        .cart-badge-container {
          position: relative;
        }

        .cart-badge-dot {
          position: absolute;
          top: -4px;
          right: -8px;
          background: #ef4444;
          color: white;
          font-size: 8px;
          font-weight: 800;
          border-radius: 50%;
          width: 14px;
          height: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Modal styling */
        .modal-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 1002;
          display: flex;
          align-items: flex-end;
        }

        .modal-content {
          width: 100%;
          border-top-left-radius: var(--radius-lg);
          border-top-right-radius: var(--radius-lg);
          background: white;
          padding: 20px;
          border-top: 1px solid var(--primary-color);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .modal-header h3 {
          font-family: var(--font-title);
          font-size: 16px;
          font-weight: 700;
        }

        .modal-close {
          border: none;
          background: transparent;
          font-size: 18px;
          cursor: pointer;
          color: var(--text-light);
        }

        .modal-subtitle {
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 16px;
        }

        .modal-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .theme-option-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-medium);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .theme-option-card:active {
          transform: scale(0.97);
        }

        .theme-option-card.active {
          border-color: var(--primary-color);
          background: var(--primary-glow);
        }

        .theme-opt-emoji {
          font-size: 24px;
        }

        .theme-opt-info h4 {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-dark);
        }

                /* VIP Neon-Gold Poster styling */
        .vip-neon-poster {
          background: radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.2), transparent 60%), linear-gradient(135deg, #181510 0%, #0a0805 100%);
          position: relative;
          border-radius: var(--radius-lg);
          padding: 22px;
          border: 2px solid #ffd700;
          box-shadow: 0 0 25px rgba(255, 215, 0, 0.25), inset 0 0 20px rgba(255, 215, 0, 0.1);
          overflow: hidden;
          margin-bottom: 16px;
          color: white !important;
          transition: all var(--transition-slow);
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-height: 250px; /* Force minimum height to prevent squishing */
          animation: gold-glow-breathe 4s infinite alternate ease-in-out;
        }

        .vip-neon-poster.active {
          border-color: #00ff88;
          box-shadow: 0 0 25px rgba(0, 255, 136, 0.35), inset 0 0 20px rgba(0, 255, 136, 0.1);
          animation: green-glow-breathe 4s infinite alternate ease-in-out;
          min-height: 190px;
        }

        @keyframes gold-glow-breathe {
          0% {
            border-color: #ffd700;
            box-shadow: 0 0 15px rgba(255, 215, 0, 0.2), inset 0 0 10px rgba(255, 215, 0, 0.05);
          }
          100% {
            border-color: #ff9900;
            box-shadow: 0 0 30px rgba(255, 153, 0, 0.5), inset 0 0 20px rgba(255, 153, 0, 0.2);
          }
        }

        @keyframes green-glow-breathe {
          0% {
            border-color: #00ff88;
            box-shadow: 0 0 15px rgba(0, 255, 136, 0.2), inset 0 0 10px rgba(0, 255, 136, 0.05);
          }
          100% {
            border-color: #00ffa2;
            box-shadow: 0 0 30px rgba(0, 255, 162, 0.5), inset 0 0 20px rgba(0, 255, 162, 0.2);
          }
        }

        .neon-glow-bg {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at 75% 25%, rgba(255, 215, 0, 0.15) 0%, transparent 60%);
          pointer-events: none;
        }

        .vip-neon-poster.active .neon-glow-bg {
          background: radial-gradient(circle at 75% 25%, rgba(0, 255, 136, 0.15) 0%, transparent 60%);
        }

        .vip-poster-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .vip-gold-pill {
          background: linear-gradient(90deg, #ffd700, #ff8c00);
          color: #111;
          font-weight: 950;
          font-size: 9.5px;
          padding: 5px 14px;
          border-radius: 50px;
          box-shadow: 0 0 15px rgba(255, 215, 0, 0.4);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .vip-price-tag {
          font-size: 15px;
          font-weight: 900;
          color: #ffd700;
          text-shadow: 0 0 10px rgba(255, 215, 0, 0.4);
        }

        .vip-status-glow {
          font-size: 9.5px;
          color: #00ff88;
          font-weight: 900;
          letter-spacing: 0.8px;
          text-shadow: 0 0 10px rgba(0, 255, 136, 0.45);
        }

        .vip-title {
          font-family: var(--font-title);
          font-size: 21px;
          font-weight: 900;
          color: white !important;
          margin-bottom: 2px;
          text-shadow: 0 2px 5px rgba(0,0,0,0.7);
        }

        .vip-description {
          font-size: 11px;
          line-height: 1.55;
          opacity: 0.9;
          margin-bottom: 4px;
        }

        .vip-benefits-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 8px;
        }

        .vip-benefit-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 11px;
        }

        .vip-benefit-item .check-icon {
          color: #ffd700;
          flex-shrink: 0;
          margin-top: 2px;
          filter: drop-shadow(0 0 4px rgba(255, 215, 0, 0.5));
        }

        .vip-benefit-item strong {
          color: white;
        }

        .vip-benefits-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 6px;
        }

        .vip-benefit-tag {
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 750;
          color: #f8fafc;
        }

        .vip-subscribe-btn {
          background: linear-gradient(90deg, #ffd700 0%, #ff8c00 100%);
          color: #111;
          font-family: var(--font-title);
          font-weight: 900;
          font-size: 12.5px;
          border: none;
          padding: 12px 24px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: 0 4px 18px rgba(255, 215, 0, 0.35);
          animation: gold-btn-pulse 2s infinite ease-in-out;
        }

        @keyframes gold-btn-pulse {
          0% { box-shadow: 0 4px 18px rgba(255, 215, 0, 0.35); transform: scale(1); }
          50% { box-shadow: 0 6px 25px rgba(255, 215, 0, 0.55); transform: scale(1.02); }
          100% { box-shadow: 0 4px 18px rgba(255, 215, 0, 0.35); transform: scale(1); }
        }

        .vip-subscribe-btn:hover {
          transform: translateY(-1px);
        }

        .vip-subscribe-btn:active {
          transform: translateY(0);
        }

        .vip-badge-saving {
          font-size: 9px;
          color: #cbd5e1;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .vip-joined-date {
          font-size: 10px;
          color: #94a3b8;
        }

        .vip-cancel-btn {
          background: transparent;
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #f87171;
          font-size: 10px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: var(--radius-xs);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .vip-cancel-btn:hover {
          background: rgba(239, 68, 68, 0.08);
          border-color: #ef4444;
          color: #ef4444;
        }
      `}</style>
    </div>
  );
};
