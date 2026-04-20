import { useState, useEffect, useRef, createContext, useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

// ─────────────────────────────────────────────
// CART CONTEXT
// ─────────────────────────────────────────────
const CartContext = createContext(null);
const useCart = () => useContext(CartContext);

const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const addToCart = (book) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === book.id);
      if (existing) return prev.map((i) => i.id === book.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...book, qty: 1 }];
    });
  };
  const removeFromCart = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const updateQty = (id, delta) => {
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };
  const total = items.reduce((sum, i) => {
    const price = parseInt(String(i.price).replace(/[^\d]/g, ""), 10) || 0;
    return sum + price * i.qty;
  }, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, total, count }}>
      {children}
    </CartContext.Provider>
  );
};

// ─────────────────────────────────────────────
// LUXURY GREEN DESIGN TOKENS
// ─────────────────────────────────────────────
const G = {
  // Backgrounds
  bg: "#080E0A",
  bgDeep: "#050803",
  bgCard: "#0D1610",
  bgCardHover: "#111F14",
  bgMid: "#0F1A11",
  bgSection: "#0B1310",
  // Greens
  emerald: "#2ECC71",
  forest: "#1A7A3C",
  sage: "#4CAF72",
  mint: "#A8E6BF",
  paleGreen: "#D4F5E2",
  darkGreen: "#0D3D1E",
  deepForest: "#071A0E",
  // Gold accents
  gold: "#C9A84C",
  goldLight: "#E8C96B",
  goldPale: "#F0DFA0",
  goldDark: "#8A6B1C",
  // Text
  textPrimary: "#F0FAF4",
  textSecondary: "#8BB89A",
  textMuted: "#4A6B55",
  textGold: "#C9A84C",
  // Borders & Effects
  borderGreen: "rgba(46,204,113,0.15)",
  borderGold: "rgba(201,168,76,0.25)",
  borderSubtle: "rgba(46,204,113,0.08)",
  glowGreen: "rgba(46,204,113,0.25)",
  glowGold: "rgba(201,168,76,0.2)",
  shadowCard: "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(46,204,113,0.08)",
  shadowHover: "0 24px 80px rgba(0,0,0,0.8), 0 0 40px rgba(46,204,113,0.15), 0 0 0 1px rgba(46,204,113,0.2)",
};

// ─────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    body {
      background-color: ${G.bg};
      color: ${G.textPrimary};
      font-family: 'DM Sans', system-ui, sans-serif;
      font-size: 16px;
      line-height: 1.7;
      overflow-x: hidden;
      cursor: none !important;
    }

    * { cursor: none !important; }

    /* Custom scrollbar */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: ${G.bgDeep}; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, ${G.emerald}, ${G.forest}); border-radius: 10px; }

    /* Scroll progress */
    #scroll-progress {
      position: fixed; top: 0; left: 0; height: 2px;
      background: linear-gradient(90deg, ${G.forest}, ${G.emerald}, ${G.goldLight});
      z-index: 9999; transition: width 0.08s linear;
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes floatY {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50%       { transform: translateY(-14px) rotate(1deg); }
    }
    @keyframes marqueeScroll {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes pageSlideIn {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes glowPulse {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50%       { opacity: 0.8; transform: scale(1.05); }
    }
    @keyframes cursorRing {
      0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
      50%       { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes borderGlow {
      0%, 100% { border-color: rgba(46,204,113,0.15); box-shadow: 0 0 0 0 rgba(46,204,113,0); }
      50%       { border-color: rgba(46,204,113,0.4); box-shadow: 0 0 20px rgba(46,204,113,0.15); }
    }
    @keyframes rotateGlow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes particleFloat {
      0%   { transform: translateY(100vh) translateX(0px) scale(0); opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 0.5; }
      100% { transform: translateY(-100px) translateX(60px) scale(1); opacity: 0; }
    }
    @keyframes cartPop {
      0%   { transform: scale(1); }
      40%  { transform: scale(1.4) rotate(-5deg); }
      70%  { transform: scale(0.9); }
      100% { transform: scale(1); }
    }
    @keyframes goldShimmer {
      0%   { background-position: -400% center; }
      100% { background-position: 400% center; }
    }
    @keyframes lineGrow {
      from { width: 0; }
      to   { width: 60px; }
    }
    @keyframes orb {
      0%, 100% { transform: translate(0,0) scale(1); }
      33%       { transform: translate(30px,-20px) scale(1.08); }
      66%       { transform: translate(-20px,15px) scale(0.95); }
    }

    .fade-up    { animation: fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both; }
    .fade-in    { animation: fadeIn 0.6s ease both; }
    .page-enter { animation: pageSlideIn 0.55s cubic-bezier(0.16,1,0.3,1) both; }

    .delay-1 { animation-delay: 0.12s; }
    .delay-2 { animation-delay: 0.26s; }
    .delay-3 { animation-delay: 0.42s; }
    .delay-4 { animation-delay: 0.6s; }
    .delay-5 { animation-delay: 0.8s; }

    /* Book card */
    .book-card {
      transition: transform 0.45s cubic-bezier(0.16,1,0.3,1),
                  box-shadow 0.45s ease,
                  border-color 0.35s ease;
    }
    .book-card:hover {
      transform: translateY(-16px) scale(1.02);
      box-shadow: ${G.shadowHover};
      border-color: rgba(46,204,113,0.25) !important;
    }

    /* Buttons */
    .btn-primary {
      background: linear-gradient(135deg, ${G.forest} 0%, ${G.emerald} 50%, ${G.sage} 100%);
      background-size: 200% 200%;
      color: #fff;
      border: 1px solid rgba(46,204,113,0.4);
      padding: 14px 36px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px; font-weight: 600; letter-spacing: 1.5px;
      text-transform: uppercase;
      border-radius: 2px;
      cursor: none;
      transition: all 0.35s ease;
      text-decoration: none;
      display: inline-block;
      position: relative;
      overflow: hidden;
    }
    .btn-primary::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%);
      transform: translateX(-100%);
      transition: transform 0.5s ease;
    }
    .btn-primary:hover::before { transform: translateX(100%); }
    .btn-primary:hover {
      box-shadow: 0 8px 32px rgba(46,204,113,0.35), 0 0 0 1px rgba(46,204,113,0.5);
      transform: translateY(-2px);
    }

    .btn-gold {
      background: linear-gradient(135deg, ${G.goldDark}, ${G.gold}, ${G.goldLight}, ${G.gold});
      background-size: 300% 100%;
      color: #0D1610;
      border: none;
      padding: 14px 36px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px; font-weight: 600; letter-spacing: 1.5px;
      text-transform: uppercase;
      border-radius: 2px;
      cursor: none;
      animation: goldShimmer 4s linear infinite;
      transition: all 0.35s ease;
      text-decoration: none;
      display: inline-block;
      position: relative;
    }
    .btn-gold:hover {
      box-shadow: 0 8px 32px rgba(201,168,76,0.4);
      transform: translateY(-2px);
    }

    .btn-outline {
      background: transparent;
      color: ${G.emerald};
      border: 1px solid rgba(46,204,113,0.4);
      padding: 13px 34px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px; font-weight: 600; letter-spacing: 1.5px;
      text-transform: uppercase;
      border-radius: 2px;
      cursor: none;
      transition: all 0.35s ease;
      text-decoration: none;
      display: inline-block;
    }
    .btn-outline:hover {
      background: rgba(46,204,113,0.08);
      border-color: ${G.emerald};
      box-shadow: 0 0 20px rgba(46,204,113,0.15), inset 0 0 20px rgba(46,204,113,0.05);
    }

    .btn-cart {
      background: transparent;
      color: ${G.emerald};
      border: 1px solid rgba(46,204,113,0.3);
      padding: 9px 20px;
      font-family: 'DM Sans', sans-serif;
      font-size: 12px; font-weight: 600; letter-spacing: 1px;
      text-transform: uppercase;
      border-radius: 2px;
      cursor: none;
      transition: all 0.3s ease;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-cart:hover {
      background: rgba(46,204,113,0.1);
      border-color: ${G.emerald};
      box-shadow: 0 0 16px rgba(46,204,113,0.2);
    }

    /* Nav */
    .nav-link {
      font-family: 'DM Sans', sans-serif;
      font-size: 13px; font-weight: 500; letter-spacing: 1.8px;
      color: ${G.textSecondary};
      text-decoration: none;
      text-transform: uppercase;
      padding: 6px 0;
      position: relative;
      transition: color 0.3s;
    }
    .nav-link::after {
      content: '';
      position: absolute; bottom: -2px; left: 0;
      width: 0; height: 1px;
      background: linear-gradient(90deg, ${G.emerald}, ${G.gold});
      transition: width 0.35s ease;
    }
    .nav-link:hover  { color: ${G.textPrimary}; }
    .nav-link:hover::after  { width: 100%; }
    .nav-link.active { color: ${G.emerald}; }
    .nav-link.active::after { width: 100%; }

    /* Reveal */
    .reveal {
      opacity: 0; transform: translateY(32px);
      transition: opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1);
    }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    /* FAQ */
    .faq-item {
      border-bottom: 1px solid ${G.borderGreen};
      transition: all 0.3s ease;
    }
    .faq-item:hover { border-bottom-color: rgba(46,204,113,0.3); }
    .faq-question {
      width: 100%; background: none; border: none;
      text-align: left; padding: 28px 0;
      font-family: 'DM Sans', sans-serif;
      font-size: 16px; font-weight: 500;
      color: ${G.textPrimary};
      cursor: none; display: flex; justify-content: space-between; align-items: center;
      transition: color 0.25s;
    }
    .faq-question:hover { color: ${G.emerald}; }
    .faq-answer {
      overflow: hidden;
      transition: max-height 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.35s ease, padding 0.35s ease;
      font-size: 15px; color: ${G.textSecondary}; line-height: 1.85; padding: 0;
    }

    /* Form */
    .fi-input {
      width: 100%;
      background: rgba(13,22,16,0.8);
      border: 1px solid ${G.borderGreen};
      border-radius: 2px;
      padding: 14px 18px;
      font-family: 'DM Sans', sans-serif;
      font-size: 15px; color: ${G.textPrimary};
      outline: none;
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    .fi-input:focus {
      border-color: rgba(46,204,113,0.5);
      box-shadow: 0 0 0 3px rgba(46,204,113,0.08), 0 0 20px rgba(46,204,113,0.1);
    }
    .fi-input::placeholder { color: ${G.textMuted}; }

    /* Filter */
    .filter-btn {
      background: transparent;
      border: 1px solid ${G.borderGreen};
      color: ${G.textSecondary};
      padding: 9px 24px;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px; font-weight: 500; letter-spacing: 1.5px;
      text-transform: uppercase;
      border-radius: 2px;
      cursor: none;
      transition: all 0.3s ease;
    }
    .filter-btn:hover {
      border-color: rgba(46,204,113,0.4);
      color: ${G.textPrimary};
      background: rgba(46,204,113,0.05);
    }
    .filter-btn.active {
      background: rgba(46,204,113,0.1);
      border-color: ${G.emerald};
      color: ${G.emerald};
      box-shadow: 0 0 16px rgba(46,204,113,0.15);
    }

    /* Cart badge */
    .cart-badge {
      position: absolute; top: -5px; right: -5px;
      background: ${G.gold};
      color: #0D1610;
      font-size: 9px; font-weight: 700;
      width: 16px; height: 16px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      animation: cartPop 0.4s ease;
    }

    /* Category card */
    .cat-card {
      transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
      position: relative; overflow: hidden;
    }
    .cat-card::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(46,204,113,0.05), transparent);
      opacity: 0; transition: opacity 0.3s;
    }
    .cat-card:hover::before { opacity: 1; }
    .cat-card:hover {
      transform: translateY(-8px);
      border-color: rgba(46,204,113,0.3) !important;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(46,204,113,0.1) !important;
    }

    /* Decorative line */
    .deco-line {
      width: 60px; height: 1px;
      background: linear-gradient(90deg, ${G.emerald}, transparent);
      display: inline-block;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .hero-title { font-size: clamp(36px, 9vw, 64px) !important; }
      .grid-3 { grid-template-columns: 1fr 1fr !important; }
      .grid-4 { grid-template-columns: 1fr 1fr !important; }
      .hide-mobile { display: none !important; }
      .contact-grid { grid-template-columns: 1fr !important; }
      .about-grid { grid-template-columns: 1fr !important; }
    }
    @media (max-width: 480px) {
      .grid-3, .grid-4 { grid-template-columns: 1fr !important; }
      .hero-cta-row { flex-direction: column !important; align-items: stretch !important; }
      .contact-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

// ─────────────────────────────────────────────
// CUSTOM CURSOR
// ─────────────────────────────────────────────
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };
    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);
    const onEnter = (e) => {
      if (e.target.closest('a,button,.book-card,.cat-card,.filter-btn')) setHovered(true);
    };
    const onLeave = () => setHovered(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    let raf;
    const animRing = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + "px";
        ringRef.current.style.top = ringPos.current.y + "px";
      }
      raf = requestAnimationFrame(animRing);
    };
    raf = requestAnimationFrame(animRing);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div ref={dotRef} style={{
        position: 'fixed', pointerEvents: 'none', zIndex: 99999,
        width: clicked ? 6 : 8, height: clicked ? 6 : 8,
        borderRadius: '50%',
        background: hovered ? G.gold : G.emerald,
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.2s, height 0.2s, background 0.2s',
        boxShadow: `0 0 ${hovered ? 12 : 8}px ${hovered ? G.gold : G.emerald}`,
      }} />
      {/* Ring */}
      <div ref={ringRef} style={{
        position: 'fixed', pointerEvents: 'none', zIndex: 99998,
        width: hovered ? 52 : clicked ? 28 : 36,
        height: hovered ? 52 : clicked ? 28 : 36,
        borderRadius: '50%',
        border: `1px solid ${hovered ? G.gold : G.emerald}`,
        transform: 'translate(-50%, -50%)',
        opacity: hovered ? 0.8 : 0.4,
        transition: 'width 0.35s ease, height 0.35s ease, opacity 0.35s, border-color 0.3s',
        mixBlendMode: 'screen',
      }} />
    </>
  );
};

// ─────────────────────────────────────────────
// AMBIENT PARTICLES
// ─────────────────────────────────────────────
const AmbientParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: 1 + Math.random() * 2,
    duration: `${15 + Math.random() * 20}s`,
    delay: `${Math.random() * 15}s`,
    opacity: 0.1 + Math.random() * 0.2,
    isGold: Math.random() > 0.75,
  }));

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {particles.map((p) => (
        <div key={p.id} style={{
          position: 'absolute', bottom: '-10px', left: p.left,
          width: p.size, height: p.size,
          borderRadius: '50%',
          background: p.isGold ? G.gold : G.emerald,
          opacity: p.opacity,
          animation: `particleFloat ${p.duration} ${p.delay} linear infinite`,
          boxShadow: `0 0 ${p.size * 3}px ${p.isGold ? G.gold : G.emerald}`,
        }} />
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────
// SCROLL PROGRESS
// ─────────────────────────────────────────────
const ScrollProgress = () => {
  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      if (bar) bar.style.width = pct + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div id="scroll-progress" style={{ width: "0%" }} />;
};

// ─────────────────────────────────────────────
// REVEAL HOOK
// ─────────────────────────────────────────────
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
};

// ─────────────────────────────────────────────
// BOOK DATA
// ─────────────────────────────────────────────
const BOOKS = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: "₹350", cover: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300&h=450&fit=crop", desc: "Santiago's magical journey across the Sahara desert chasing a dream that transforms his entire world.", badge: "Classic" },
  { id: 2, title: "Pride and Prejudice", author: "Jane Austen", category: "Fiction", price: "₹299", cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&h=450&fit=crop", desc: "The timeless romance between Elizabeth Bennet and Mr. Darcy — a witty exploration of love and society.", badge: "Literary" },
  { id: 3, title: "The Midnight Library", author: "Matt Haig", category: "Fiction", price: "₹420", cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=450&fit=crop", desc: "Between life and death, Nora discovers a library of infinite lives she could have lived. A story about hope.", badge: "New" },
  { id: 4, title: "Kafka on the Shore", author: "Haruki Murakami", category: "Fiction", price: "₹490", cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=450&fit=crop", desc: "A surreal journey of a runaway boy and an old man who can speak to cats, weaving a dreamlike narrative.", badge: "Bestseller" },
  { id: 5, title: "The Kite Runner", author: "Khaled Hosseini", category: "Fiction", price: "₹380", cover: "https://images.unsplash.com/photo-1529158062015-d8a0e0e4de0a?w=300&h=450&fit=crop", desc: "A moving story of guilt, redemption, and friendship set against the turbulent backdrop of Afghanistan.", badge: "Emotional" },
  { id: 6, title: "Harry Potter", author: "J.K. Rowling", category: "Fantasy", price: "₹499", cover: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=300&h=450&fit=crop", desc: "Harry discovers his magical heritage and steps into a world of wonder, friendship, and dark forces.", badge: "Iconic" },
  { id: 7, title: "The Name of the Wind", author: "Patrick Rothfuss", category: "Fantasy", price: "₹560", cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&h=450&fit=crop", desc: "The legendary story of Kvothe, a gifted young man who grew into the world's most notorious wizard.", badge: "Epic" },
  { id: 8, title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fantasy", price: "₹450", cover: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=300&h=450&fit=crop", desc: "Bilbo Baggins embarks on an unexpected adventure with a wizard and thirteen dwarves.", badge: "Classic" },
  { id: 9, title: "A Court of Thorns", author: "Sarah J. Maas", category: "Fantasy", price: "₹520", cover: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=300&h=450&fit=crop", desc: "A young huntress taken to a magical land of faeries, discovering beauty, danger, and forbidden love.", badge: "Trending" },
  { id: 10, title: "Six of Crows", author: "Leigh Bardugo", category: "Fantasy", price: "₹480", cover: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=300&h=450&fit=crop", desc: "Six dangerous criminals plan an impossible heist in a fantasy city where magic and crime collide.", badge: "Fan Fav" },
  { id: 11, title: "Atomic Habits", author: "James Clear", category: "Non-Fiction", price: "₹449", cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=450&fit=crop", desc: "Small changes, remarkable results — a proven framework for building good habits and breaking bad ones.", badge: "Must Read" },
  { id: 12, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Non-Fiction", price: "₹399", cover: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=300&h=450&fit=crop", desc: "Timeless wisdom on financial literacy and the mindset that separates the wealthy from the rest.", badge: "Finance" },
  { id: 13, title: "Sapiens", author: "Yuval Noah Harari", category: "Non-Fiction", price: "₹520", cover: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=300&h=450&fit=crop", desc: "A bold narrative of humanity's creation — exploring how Homo sapiens came to rule the world.", badge: "Eye-Opening" },
  { id: 14, title: "The Body Keeps the Score", author: "Bessel van der Kolk", category: "Non-Fiction", price: "₹550", cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=450&fit=crop", desc: "A profound exploration of how trauma reshapes mind and body, and pathways to healing.", badge: "Healing" },
  { id: 15, title: "Educated", author: "Tara Westover", category: "Non-Fiction", price: "₹430", cover: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=450&fit=crop", desc: "A remarkable memoir about a woman who educated herself into Cambridge against all odds.", badge: "Memoir" },
  { id: 16, title: "One Piece Vol. 1", author: "Eiichiro Oda", category: "Manga", price: "₹299", cover: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=300&h=450&fit=crop", desc: "Follow Luffy and crew across the Grand Line in the greatest pirate adventure ever drawn.", badge: "Legend" },
  { id: 17, title: "Naruto Vol. 1", author: "Masashi Kishimoto", category: "Manga", price: "₹299", cover: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300&h=450&fit=crop", desc: "A young ninja with a sealed beast inside him dreams of becoming the greatest leader.", badge: "Classic" },
  { id: 18, title: "Attack on Titan Vol. 1", author: "Hajime Isayama", category: "Manga", price: "₹349", cover: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&h=450&fit=crop", desc: "Humanity's last survivors battle giant humanoids in this gripping, dark, unforgettable epic.", badge: "Dark" },
  { id: 19, title: "Demon Slayer Vol. 1", author: "Koyoharu Gotouge", category: "Manga", price: "₹320", cover: "https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=300&h=450&fit=crop", desc: "Tanjiro becomes a demon slayer to save his sister, embarking on a heartfelt, beautiful quest.", badge: "Trending" },
  { id: 20, title: "My Hero Academia", author: "Kōhei Horikoshi", category: "Manga", price: "₹310", cover: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=300&h=450&fit=crop", desc: "In a world of superpowers, a boy born without any dreams of becoming the greatest hero.", badge: "Inspiring" },
];

const SPECIAL_BOOKS = {
  "Rare Fantasy": [
    { id: 101, title: "The Way of Kings", author: "Brandon Sanderson", category: "Rare Fantasy", price: "₹899", cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80", desc: "An epic of staggering scope in a world ravaged by storms, following warriors, scholars, and a young thief.", badge: "Epic" },
    { id: 102, title: "Mistborn: The Final Empire", author: "Brandon Sanderson", category: "Rare Fantasy", price: "₹750", cover: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?w=400&q=80", desc: "A crew of magical thieves plot to overthrow a seemingly immortal tyrant who has ruled for a thousand years.", badge: "Rare" },
    { id: 103, title: "The Eye of the World", author: "Robert Jordan", category: "Rare Fantasy", price: "₹820", cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", desc: "Five youths are suddenly plunged into a world where the Dark One seeks dominion over all creation.", badge: "Classic" },
  ],
  "Self Help": [
    { id: 201, title: "The Power of Now", author: "Eckhart Tolle", category: "Self Help", price: "₹420", cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80", desc: "A guide to spiritual enlightenment, teaching readers to live fully in the present moment.", badge: "Mindful" },
    { id: 202, title: "Can't Hurt Me", author: "David Goggins", category: "Self Help", price: "₹480", cover: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400&q=80", desc: "From poverty and abuse to elite Navy SEAL — a raw story of self-discipline and mental resilience.", badge: "Powerful" },
    { id: 203, title: "The Subtle Art", author: "Mark Manson", category: "Self Help", price: "₹390", cover: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=80", desc: "A counterintuitive approach to living a good life — by learning to care less about more things.", badge: "Trending" },
  ],
  "Manga Comics": [
    { id: 301, title: "Dragon Ball Z Vol. 1", author: "Akira Toriyama", category: "Manga Comics", price: "₹350", cover: "https://images.unsplash.com/photo-1629654291663-b91ad427698f?w=400&q=80", desc: "Goku and friends face increasingly powerful enemies in this action-packed saga.", badge: "OG" },
    { id: 302, title: "Chainsaw Man Vol. 1", author: "Tatsuki Fujimoto", category: "Manga Comics", price: "₹360", cover: "https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?w=400&q=80", desc: "A boy merges with his chainsaw devil to become a devil hunter in a brutal world.", badge: "Wild" },
    { id: 303, title: "Fullmetal Alchemist", author: "Hiromu Arakawa", category: "Manga Comics", price: "₹340", cover: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&q=80", desc: "Two brothers use alchemy to restore their bodies, uncovering a vast conspiracy.", badge: "Masterpiece" },
  ],
  "Rare Manuscripts": [
    { id: 401, title: "Arthashastra — Kautilya", author: "Chanakya", category: "Rare Manuscripts", price: "₹2,200", cover: "https://images.unsplash.com/photo-1588580000645-4562a6d2c839?w=400&q=80", desc: "Ancient Indian treatise on statecraft, economic policy, and military strategy.", badge: "Ancient" },
    { id: 402, title: "The Book of Healing", author: "Avicenna", category: "Rare Manuscripts", price: "₹3,500", cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&q=80", desc: "A philosophical and scientific encyclopedia from medieval Persia.", badge: "Rare" },
    { id: 403, title: "Rigveda — Illustrated", author: "Various Sages", category: "Rare Manuscripts", price: "₹4,800", cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80", desc: "A beautifully illustrated collector's edition of the oldest known Vedic Sanskrit hymns.", badge: "Sacred" },
  ],
  "Children Books": [
    { id: 501, title: "The Very Hungry Caterpillar", author: "Eric Carle", category: "Children Books", price: "₹250", cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80", desc: "A beloved classic about a caterpillar eating its way through the week before becoming a butterfly.", badge: "Beloved" },
    { id: 502, title: "Where the Wild Things Are", author: "Maurice Sendak", category: "Children Books", price: "₹280", cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80", desc: "Max sails to a wild island of monsters and becomes their king in this iconic adventure.", badge: "Classic" },
    { id: 503, title: "Matilda", author: "Roald Dahl", category: "Children Books", price: "₹320", cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80", desc: "A brilliant girl with telekinetic powers outwits neglectful parents and a terrifying headmistress.", badge: "Inspiring" },
  ],
  "Poetry": [
    { id: 601, title: "Milk and Honey", author: "Rupi Kaur", category: "Poetry", price: "₹380", cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80", desc: "Illustrated poetry about survival, love, loss, and femininity that has moved millions.", badge: "Healing" },
    { id: 602, title: "The Prophet", author: "Kahlil Gibran", category: "Poetry", price: "₹320", cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&q=80", desc: "A timeless collection of poetic essays on love, freedom, joy, sorrow, and the mysteries of life.", badge: "Timeless" },
    { id: 603, title: "Gitanjali", author: "Rabindranath Tagore", category: "Poetry", price: "₹290", cover: "https://images.unsplash.com/photo-1588580000645-4562a6d2c839?w=400&q=80", desc: "Nobel Prize-winning devotional poems of remarkable beauty, translated by Tagore himself.", badge: "Nobel" },
  ],
};

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────
const Navbar = () => {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/portfolio", label: "Books" },
    { to: "/help", label: "FAQ" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      padding: solid ? "12px 0" : "20px 0",
      background: solid ? "rgba(8,14,10,0.97)" : "rgba(8,14,10,0.6)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      borderBottom: solid ? `1px solid ${G.borderGreen}` : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{
        maxWidth: "100%", margin: "0 auto", padding: "0 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              position: "absolute", inset: 0, borderRadius: 2,
              border: `1px solid ${G.emerald}`,
              boxShadow: `0 0 12px ${G.glowGreen}`,
            }} />
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, color: G.emerald, lineHeight: 1 }}>F</span>
          </div>
          <div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 700, color: G.textPrimary, letterSpacing: 2 }}>
              FOUND <span style={{ color: G.gold }}>IT</span>
            </span>
            <div style={{ height: 1, background: `linear-gradient(90deg, ${G.emerald}, transparent)`, marginTop: 2 }} />
          </div>
        </Link>

        {/* Center links */}
        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="hide-mobile">
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className={`nav-link${location.pathname === to ? " active" : ""}`}>
              {label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }} className="hide-mobile">
          <Link to="/cart" style={{
            position: "relative", textDecoration: "none",
            display: "flex", alignItems: "center", justifyContent: "center",
            width: 40, height: 40, borderRadius: 2,
            border: `1px solid ${G.borderGreen}`,
            background: "transparent", fontSize: 16,
            color: G.textSecondary,
            transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = G.emerald; e.currentTarget.style.color = G.emerald; e.currentTarget.style.boxShadow = `0 0 16px ${G.glowGreen}`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = G.borderGreen; e.currentTarget.style.color = G.textSecondary; e.currentTarget.style.boxShadow = "none"; }}>
            ◫
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          <Link to="/portfolio" className="btn-primary" style={{ padding: "10px 22px", fontSize: 12 }}>
            Browse
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: `1px solid ${G.borderGreen}`, cursor: "none", padding: "8px 10px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 2 }} className="hide-desktop" aria-label="Toggle menu">
          {[0,1,2].map(i => (
            <div key={i} style={{ width: 20, height: 1, background: G.textPrimary, borderRadius: 1, transition: "all 0.3s",
              transform: mobileOpen && i === 0 ? "rotate(45deg) translateY(5px)" : mobileOpen && i === 2 ? "rotate(-45deg) translateY(-5px)" : "none",
              opacity: mobileOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {mobileOpen && (
        <div style={{
          background: "rgba(8,14,10,0.99)", backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${G.borderGreen}`,
          padding: "24px 48px 32px", display: "flex", flexDirection: "column", gap: 20,
        }}>
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className={`nav-link${location.pathname === to ? " active" : ""}`}>{label}</Link>
          ))}
          <Link to="/cart" className="btn-outline" style={{ textAlign: "center" }}>Cart {count > 0 ? `(${count})` : ""}</Link>
          <Link to="/portfolio" className="btn-primary" style={{ textAlign: "center" }}>Browse Books</Link>
        </div>
      )}
    </nav>
  );
};

// ─────────────────────────────────────────────
// SECTION HEADER
// ─────────────────────────────────────────────
const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <div style={{ marginBottom: 64 }} className="reveal">
    {eyebrow && (
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
        <div className="deco-line" />
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11, fontWeight: 600, letterSpacing: 3,
          color: G.emerald, textTransform: "uppercase",
        }}>
          {eyebrow}
        </span>
      </div>
    )}
    <h2 style={{
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(28px, 4vw, 52px)",
      fontWeight: 400, color: G.textPrimary,
      lineHeight: 1.15, marginBottom: 20,
      letterSpacing: -0.5,
    }}>
      {title}
    </h2>
    {subtitle && (
      <p style={{ fontSize: 16, color: G.textSecondary, maxWidth: 520, lineHeight: 1.85, fontWeight: 300 }}>
        {subtitle}
      </p>
    )}
  </div>
);

// ─────────────────────────────────────────────
// BOOK CARD
// ─────────────────────────────────────────────
const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="book-card reveal" style={{
      background: G.bgCard,
      border: `1px solid ${G.borderGreen}`,
      borderRadius: 4,
      boxShadow: G.shadowCard,
      overflow: "hidden", position: "relative",
    }}>
      {book.badge && (
        <div style={{
          position: "absolute", top: 16, left: 16, zIndex: 2,
          background: "rgba(8,14,10,0.9)",
          border: `1px solid ${G.borderGold}`,
          color: G.gold,
          fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 600,
          letterSpacing: 1.5, textTransform: "uppercase",
          padding: "4px 12px", borderRadius: 1,
        }}>
          {book.badge}
        </div>
      )}

      <div style={{ height: 240, overflow: "hidden", position: "relative" }}>
        <img src={book.cover} alt={book.title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)", display: "block",
          filter: "brightness(0.85) saturate(0.9)",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.filter = "brightness(1) saturate(1)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.filter = "brightness(0.85) saturate(0.9)"; }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(to top, ${G.bgCard} 0%, rgba(13,22,16,0.4) 50%, transparent 100%)`,
        }} />
      </div>

      <div style={{ padding: "22px 24px 26px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{ width: 20, height: 1, background: G.emerald }} />
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 10, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase",
            color: G.emerald,
          }}>
            {book.category}
          </span>
        </div>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20, fontWeight: 600, color: G.textPrimary,
          lineHeight: 1.25, marginBottom: 6,
        }}>
          {book.title}
        </h3>
        <p style={{ fontSize: 12, color: G.textMuted, fontStyle: "italic", marginBottom: 12, letterSpacing: 0.5 }}>
          by {book.author}
        </p>
        <p style={{ fontSize: 13, color: G.textSecondary, lineHeight: 1.75, marginBottom: 22, fontWeight: 300 }}>
          {book.desc}
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${G.borderSubtle}`, paddingTop: 18 }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 24, fontWeight: 600, color: G.gold,
          }}>
            {book.price}
          </span>
          <button className="btn-cart" onClick={handleAdd}
            style={added ? { borderColor: G.emerald, color: G.emerald, background: "rgba(46,204,113,0.1)" } : {}}>
            {added ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// PAGE: CART
// ─────────────────────────────────────────────
const Cart = () => {
  useReveal();
  const { items, removeFromCart, updateQty, total } = useCart();
  const navigate = useNavigate();
  const [ordered, setOrdered] = useState(false);

  const handleCheckout = () => {
    setOrdered(true);
  };

  return (
    <div className="page-enter" style={{ paddingTop: 100, minHeight: "100vh", background: G.bg }}>
      {/* Hero */}
      <section style={{
        background: `linear-gradient(160deg, ${G.bgMid} 0%, ${G.bgDeep} 100%)`,
        borderBottom: `1px solid ${G.borderGreen}`,
        padding: "80px 48px 56px",
      }}>
        <div style={{ maxWidth: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }} className="fade-up">
            <div className="deco-line" />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Your Selection</span>
          </div>
          <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 400, color: G.textPrimary, letterSpacing: -1 }}>
            Shopping Cart
          </h1>
        </div>
      </section>

      <section style={{ maxWidth: "100%", padding: "64px 48px 96px" }}>
        {ordered ? (
          <div className="reveal" style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", padding: "80px 0" }}>
            <div style={{
              width: 96, height: 96, borderRadius: "50%",
              border: `1px solid ${G.emerald}`,
              boxShadow: `0 0 40px ${G.glowGreen}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 40, margin: "0 auto 32px",
              background: "rgba(46,204,113,0.05)",
              animation: "glowPulse 2.5s ease-in-out infinite",
            }}>
              ✓
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 400, color: G.emerald, marginBottom: 20 }}>
              Order Confirmed
            </h2>
            <div style={{ background: G.bgCard, border: `1px solid ${G.borderGold}`, borderRadius: 4, padding: "32px 40px", marginBottom: 32 }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: G.gold, marginBottom: 16, fontStyle: "italic" }}>
                "Your books are on their way to you."
              </p>
              <p style={{ fontSize: 15, color: G.textSecondary, lineHeight: 1.85, marginBottom: 8 }}>
                Thank you for your order! We will review your selection and send you the complete order details — including tracking information, delivery timeline, and invoice — to your registered email within the next few minutes.
              </p>
              <p style={{ fontSize: 13, color: G.textMuted, marginTop: 16 }}>
                Order Total: <span style={{ color: G.gold, fontWeight: 600 }}>₹{total.toLocaleString("en-IN")}</span> &nbsp;·&nbsp; Est. Delivery: 2–5 business days
              </p>
            </div>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => navigate("/")}>Return Home</button>
              <button className="btn-outline" onClick={() => navigate("/portfolio")}>Continue Browsing</button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="reveal" style={{ textAlign: "center", padding: "100px 0" }}>
            <div style={{
              width: 80, height: 80, margin: "0 auto 28px",
              border: `1px solid ${G.borderGreen}`,
              borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 32, background: G.bgCard,
            }}>
              ◫
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: G.textPrimary, marginBottom: 16, fontWeight: 400 }}>
              Your cart is empty
            </h2>
            <p style={{ color: G.textMuted, fontSize: 16, marginBottom: 40, fontWeight: 300 }}>
              Discover a book that calls to you.
            </p>
            <button className="btn-gold" onClick={() => navigate("/portfolio")}>
              Explore Collection
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 48, maxWidth: "100%" }}>
            {/* Items */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32, paddingBottom: 20, borderBottom: `1px solid ${G.borderGreen}` }}>
                <div className="deco-line" />
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.textMuted, textTransform: "uppercase" }}>
                  {items.reduce((s, i) => s + i.qty, 0)} Items Selected
                </span>
              </div>
              {items.map((item, idx) => (
                <div key={item.id} className="reveal" style={{
                  display: "flex", gap: 24, alignItems: "center",
                  padding: "24px 0",
                  borderBottom: `1px solid ${G.borderSubtle}`,
                  transition: "all 0.3s",
                  animationDelay: `${idx * 0.08}s`,
                }}>
                  <img src={item.cover} alt={item.title} style={{
                    width: 72, height: 96, objectFit: "cover",
                    borderRadius: 2, flexShrink: 0,
                    border: `1px solid ${G.borderGreen}`,
                    filter: "brightness(0.9)",
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: G.textPrimary, marginBottom: 4, lineHeight: 1.2 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: 12, color: G.textMuted, fontStyle: "italic", marginBottom: 16, letterSpacing: 0.5 }}>by {item.author}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 16, border: `1px solid ${G.borderGreen}`, borderRadius: 2, padding: "6px 16px" }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ background: "none", border: "none", cursor: "none", fontSize: 18, color: G.textMuted, fontWeight: 300, lineHeight: 1, transition: "color 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.color = G.emerald}
                          onMouseLeave={e => e.currentTarget.style.color = G.textMuted}>−</button>
                        <span style={{ fontWeight: 500, color: G.textPrimary, minWidth: 20, textAlign: "center", fontSize: 15 }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, +1)} style={{ background: "none", border: "none", cursor: "none", fontSize: 18, color: G.textMuted, fontWeight: 300, lineHeight: 1, transition: "color 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.color = G.emerald}
                          onMouseLeave={e => e.currentTarget.style.color = G.textMuted}>+</button>
                      </div>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, color: G.gold, fontSize: 20 }}>
                        {item.price}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{
                    background: "none", border: `1px solid ${G.borderSubtle}`, cursor: "none",
                    fontSize: 14, color: G.textMuted, padding: "8px 10px", borderRadius: 2,
                    transition: "all 0.25s", flexShrink: 0,
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = "#EF4444"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)"; e.currentTarget.style.background = "rgba(239,68,68,0.05)"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = G.textMuted; e.currentTarget.style.borderColor = G.borderSubtle; e.currentTarget.style.background = "none"; }}
                    title="Remove">
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div>
              <div style={{
                background: G.bgCard,
                border: `1px solid ${G.borderGreen}`,
                borderRadius: 4, padding: "36px 32px",
                position: "sticky", top: 110,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, paddingBottom: 24, borderBottom: `1px solid ${G.borderGreen}` }}>
                  <div className="deco-line" />
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.textMuted, textTransform: "uppercase" }}>Order Summary</span>
                </div>
                <div style={{ marginBottom: 20 }}>
                  {items.map(item => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 14, color: G.textSecondary, fontWeight: 300 }}>{item.title} × {item.qty}</span>
                      <span style={{ fontSize: 14, color: G.textPrimary, fontWeight: 500 }}>
                        ₹{(parseInt(String(item.price).replace(/[^\d]/g,""),10) * item.qty).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ height: 1, background: G.borderGreen, marginBottom: 20 }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, color: G.textSecondary }}>Subtotal</span>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 600, color: G.gold }}>
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: G.textMuted, marginBottom: 28, lineHeight: 1.6 }}>
                  Free delivery for orders above ₹499 · Same-day delivery in Mysuru
                </p>
                <button className="btn-gold" onClick={handleCheckout} style={{ width: "100%", textAlign: "center", marginBottom: 12 }}>
                  Confirm Order
                </button>
                <button className="btn-outline" onClick={() => navigate("/portfolio")} style={{ width: "100%", textAlign: "center" }}>
                  Continue Browsing
                </button>
                <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${G.borderSubtle}` }}>
                  <p style={{ fontSize: 12, color: G.textMuted, textAlign: "center", lineHeight: 1.6 }}>
                    🔒 Secure checkout · UPI · Cards · Net Banking
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
const Footer = () => {
  const specialPages = [
    { label: "Rare Fantasy", path: "/category/rare-fantasy" },
    { label: "Self Help", path: "/category/self-help" },
    { label: "Manga Comics", path: "/category/manga-comics" },
    { label: "Rare Manuscripts", path: "/category/rare-manuscripts" },
    { label: "Children Books", path: "/category/children-books" },
    { label: "Poetry", path: "/category/poetry" },
  ];
  return (
    <footer style={{
      background: G.bgDeep,
      borderTop: `1px solid ${G.borderGreen}`,
      padding: "72px 0 32px",
    }}>
      <div style={{ maxWidth: "100%", padding: "0 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 56, marginBottom: 64 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 36, height: 36, borderRadius: 2, border: `1px solid ${G.emerald}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 12px ${G.glowGreen}` }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, color: G.emerald }}>F</span>
              </div>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 700, color: G.textPrimary, letterSpacing: 2 }}>
                FOUND <span style={{ color: G.gold }}>IT</span>
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.85, color: G.textMuted, fontWeight: 300 }}>
              A curated sanctuary for books that matter. Every reader finds their story here.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, marginBottom: 24, textTransform: "uppercase" }}>Navigate</h4>
            {[{label:"Home",path:"/"},{label:"About",path:"/about"},{label:"Services",path:"/services"},{label:"Books",path:"/portfolio"},{label:"Cart",path:"/cart"},{label:"FAQ",path:"/help"},{label:"Contact",path:"/contact"}].map(({label,path}) => (
              <Link key={label} to={path} style={{ display: "block", color: G.textMuted, textDecoration: "none", fontSize: 14, marginBottom: 12, fontWeight: 300, transition: "color 0.25s" }}
                onMouseEnter={e => e.currentTarget.style.color = G.textPrimary}
                onMouseLeave={e => e.currentTarget.style.color = G.textMuted}>{label}</Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, marginBottom: 24, textTransform: "uppercase" }}>Collections</h4>
            {specialPages.map(({label,path}) => (
              <Link key={label} to={path} style={{ display: "block", color: G.textMuted, textDecoration: "none", fontSize: 14, marginBottom: 12, fontWeight: 300, transition: "color 0.25s" }}
                onMouseEnter={e => e.currentTarget.style.color = G.textPrimary}
                onMouseLeave={e => e.currentTarget.style.color = G.textMuted}>{label}</Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, marginBottom: 24, textTransform: "uppercase" }}>Find Us</h4>
            <p style={{ fontSize: 14, color: G.textMuted, lineHeight: 2.1, fontWeight: 300 }}>
              12, Book Lane<br />Mysuru, Karnataka<br />India — 570 001<br /><br />
              <a href="tel:+919876543210" style={{ color: G.gold, textDecoration: "none", fontWeight: 500 }}>+91 98765 43210</a><br />
              <a href="mailto:hello@foundit.in" style={{ color: G.gold, textDecoration: "none", fontWeight: 500 }}>hello@foundit.in</a>
            </p>
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${G.borderSubtle}`, paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: G.textMuted, letterSpacing: 0.5 }}>© 2025 Found It. All rights reserved.</p>
          <p style={{ fontSize: 12, color: G.textMuted, letterSpacing: 1, fontStyle: "italic", fontFamily: "'Cormorant Garamond', serif" }}>
            Open a book. Open a world.
          </p>
        </div>
      </div>
    </footer>
  );
};

// ─────────────────────────────────────────────
// PAGE: HOME
// ─────────────────────────────────────────────
const Home = () => {
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="page-enter">
      {/* HERO */}
      <section style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column",
        alignItems: "flex-start", justifyContent: "center",
        padding: "130px 48px 80px",
        background: G.bgDeep,
        position: "relative", overflow: "hidden",
      }}>
        {/* Ambient orbs */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, rgba(46,204,113,0.06) 0%, transparent 70%)`, animation: "orb 12s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "0%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)`, animation: "orb 16s ease-in-out infinite reverse", pointerEvents: "none" }} />

        {/* Decorative grid lines */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${G.borderSubtle} 1px, transparent 1px), linear-gradient(90deg, ${G.borderSubtle} 1px, transparent 1px)`, backgroundSize: "80px 80px", pointerEvents: "none", opacity: 0.5 }} />

        {/* Vertical line accent */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: `linear-gradient(to bottom, transparent, ${G.emerald}, transparent)`, opacity: 0.4 }} />

        <div style={{ maxWidth: 900, position: "relative", zIndex: 2 }}>
          <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <div className="deco-line" />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Est. 2010 · Mysuru, India</span>
          </div>

          <h1 className="fade-up delay-1 hero-title" style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(52px, 8vw, 110px)",
            fontWeight: 300, color: G.textPrimary,
            lineHeight: 1.0, letterSpacing: -2,
            marginBottom: 8,
          }}>
            Every book
          </h1>
          <h1 className="fade-up delay-2 hero-title" style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(52px, 8vw, 110px)",
            fontWeight: 300,
            lineHeight: 1.0, letterSpacing: -2,
            marginBottom: 40,
            color: "transparent",
            WebkitTextStroke: `1px ${G.emerald}`,
            fontStyle: "italic",
          }}>
            you've been seeking.
          </h1>

          <p className="fade-up delay-3" style={{
            fontSize: "clamp(15px, 1.8vw, 18px)",
            color: G.textSecondary, maxWidth: 500,
            marginBottom: 56, lineHeight: 1.85, fontWeight: 300,
          }}>
            Fiction, Fantasy, Manga, Self-Help, and rare finds — all curated with care for readers who take their reading seriously.
          </p>

          <div className="fade-up delay-4 hero-cta-row" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => navigate("/portfolio")}>Explore Collection</button>
            <button className="btn-outline" onClick={() => navigate("/about")}>Our Story</button>
          </div>
        </div>

        {/* Floating book count */}
        <div className="fade-up delay-5" style={{
          position: "absolute", bottom: 48, right: 48,
          border: `1px solid ${G.borderGold}`,
          padding: "20px 28px", borderRadius: 4,
          background: "rgba(13,22,16,0.6)",
          backdropFilter: "blur(16px)",
        }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 400, color: G.gold, lineHeight: 1 }}>20,000+</p>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.textMuted, textTransform: "uppercase", marginTop: 6 }}>Books Available</p>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 48, left: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ width: 1, height: 60, background: `linear-gradient(to bottom, ${G.emerald}, transparent)`, animation: "glowPulse 2.5s ease-in-out infinite" }} />
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, color: G.textMuted, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: G.darkGreen, borderTop: `1px solid ${G.borderGold}`, borderBottom: `1px solid ${G.borderGold}`, padding: "14px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
        <div style={{ display: "inline-block", animation: "marqueeScroll 20s linear infinite", fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.gold, whiteSpace: "nowrap" }}>
          {Array(8).fill("FICTION  ◆  MANGA  ◆  FANTASY  ◆  SELF-HELP  ◆  POETRY  ◆  RARE FINDS  ◆  CHILDREN  ◆  MANUSCRIPTS  ◆  ").join("")}
        </div>
      </div>

      {/* FEATURED BOOKS */}
      <section style={{ padding: "112px 48px", background: G.bg }}>
        <SectionHeader eyebrow="Featured" title="Books You'll Actually Love" subtitle="Handpicked by our team of passionate readers — one great read at a time." />
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
          {BOOKS.slice(0, 3).map((book) => <BookCard key={book.id} book={book} />)}
        </div>
        <div style={{ marginTop: 56 }} className="reveal">
          <button className="btn-outline" onClick={() => navigate("/portfolio")}>View All Books →</button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding: "96px 48px", background: G.bgMid, borderTop: `1px solid ${G.borderGreen}`, borderBottom: `1px solid ${G.borderGreen}` }}>
        <SectionHeader eyebrow="Genres" title="Find Your Genre" subtitle="Jump straight into the collection that calls to you." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 2 }} className="reveal">
          {[
            { emoji: "🧙", label: "Fantasy", path: "/portfolio" },
            { emoji: "📖", label: "Fiction", path: "/portfolio" },
            { emoji: "◎", label: "Self Help", path: "/category/self-help" },
            { emoji: "⛩", label: "Manga", path: "/category/manga-comics" },
            { emoji: "◉", label: "Manuscripts", path: "/category/rare-manuscripts" },
            { emoji: "✦", label: "Poetry", path: "/category/poetry" },
          ].map(({ emoji, label, path }) => (
            <Link key={label} to={path} className="cat-card" style={{
              textDecoration: "none",
              background: G.bgCard,
              border: `1px solid ${G.borderGreen}`,
              padding: "40px 24px",
              textAlign: "center", display: "block",
            }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{emoji}</div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: G.textPrimary, letterSpacing: 0.5 }}>{label}</p>
              <div style={{ width: 24, height: 1, background: G.emerald, margin: "12px auto 0", transition: "width 0.3s" }} />
            </Link>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: "96px 48px", background: G.bgDeep, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${G.borderSubtle} 1px, transparent 1px)`, backgroundSize: "32px 32px", pointerEvents: "none" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 2, position: "relative" }}>
          {[
            { num: "20,000+", label: "Books Available" },
            { num: "500+", label: "Rare Finds" },
            { num: "15+", label: "Years of Love" },
            { num: "50,000+", label: "Happy Readers" },
          ].map(({ num, label }) => (
            <div key={label} className="reveal" style={{
              textAlign: "center", padding: "48px 24px",
              border: `1px solid ${G.borderGreen}`,
              background: G.bgCard, position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${G.emerald}, transparent)` }} />
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, color: G.gold, marginBottom: 12 }}>{num}</p>
              <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.textMuted, textTransform: "uppercase" }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{ padding: "112px 48px", background: G.bgMid, borderTop: `1px solid ${G.borderGreen}` }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }} className="reveal">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40, justifyContent: "center" }}>
            <div className="deco-line" />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Reader Stories</span>
            <div style={{ width: 60, height: 1, background: `linear-gradient(90deg, transparent, ${G.emerald})` }} />
          </div>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(22px, 3vw, 32px)", color: G.textPrimary, lineHeight: 1.5, marginBottom: 40, fontWeight: 300, textAlign: "center" }}>
            "Found It has completely transformed my reading life. Every recommendation has been spot-on — it's like they just know exactly what I need next."
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: 2, border: `1px solid ${G.borderGold}`, background: `linear-gradient(135deg, ${G.darkGreen}, ${G.bgCard})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: G.gold }}>P</div>
            <div>
              <p style={{ fontWeight: 600, color: G.textPrimary, fontSize: 15 }}>Priya Menon</p>
              <p style={{ fontSize: 12, color: G.textMuted, letterSpacing: 0.5 }}>Avid reader, Bangalore</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// PAGE: ABOUT
// ─────────────────────────────────────────────
const About = () => {
  useReveal();
  return (
    <div className="page-enter" style={{ paddingTop: 100, background: G.bg }}>
      <section style={{ background: G.bgDeep, borderBottom: `1px solid ${G.borderGreen}`, padding: "100px 48px 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, rgba(46,204,113,0.05), transparent 70%)`, pointerEvents: "none" }} />
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div className="deco-line" />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Our Story</span>
        </div>
        <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 300, color: G.textPrimary, lineHeight: 1.05, letterSpacing: -1, maxWidth: 700 }}>
          We exist because<br /><span style={{ color: G.emerald, fontStyle: "italic" }}>of books.</span>
        </h1>
      </section>

      <section style={{ padding: "96px 48px" }}>
        <div className="about-grid reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div className="deco-line" />
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Est. 2010</span>
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, color: G.textPrimary, marginBottom: 24, lineHeight: 1.15 }}>
              Built by readers,<br />for readers.
            </h2>
            <p style={{ fontSize: 16, color: G.textSecondary, lineHeight: 1.9, marginBottom: 20, fontWeight: 300 }}>
              Founded in Mysuru, Found It began as a weekend market stall with fifty hand-curated books. Today we're proud to offer over 20,000 titles spanning every genre, age, and mood.
            </p>
            <p style={{ fontSize: 16, color: G.textSecondary, lineHeight: 1.9, fontWeight: 300 }}>
              We believe a great book is the best gift you can give yourself. Our team of dedicated readers works tirelessly to find the gems worth your time.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            {[
              { icon: "◈", title: "Curated", desc: "Every book selected with care and intent" },
              { icon: "◇", title: "Passionate", desc: "We're readers who happen to sell books" },
              { icon: "◎", title: "Community", desc: "We grow alongside our readers" },
              { icon: "◉", title: "Quality", desc: "No filler — only books worth reading" },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{
                background: G.bgCard, border: `1px solid ${G.borderGreen}`,
                padding: "32px 24px", position: "relative", overflow: "hidden",
                transition: "all 0.35s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(46,204,113,0.3)"; e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.4), 0 0 20px rgba(46,204,113,0.08)`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = G.borderGreen; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, ${G.emerald}, transparent)` }} />
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: G.emerald, marginBottom: 16, lineHeight: 1 }}>{icon}</div>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, color: G.textPrimary, fontSize: 18, marginBottom: 8 }}>{title}</h4>
                <p style={{ fontSize: 13, color: G.textSecondary, lineHeight: 1.7, fontWeight: 300 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// PAGE: SERVICES
// ─────────────────────────────────────────────
const Services = () => {
  useReveal();
  const services = [
    { icon: "◉", title: "Rare Manuscripts", desc: "Authenticated historical manuscripts with provenance documentation. Each piece tells a story centuries in the making.", features: ["Authentication Certificate", "Archival Packaging", "Expert Consultation"] },
    { icon: "⛩", title: "Manga & Comics", desc: "The best selection of Japanese manga and graphic novels, including limited editions, signed volumes, and collector's boxsets.", features: ["First Editions", "Collector's Boxsets", "Import Titles"] },
    { icon: "◈", title: "Personal Curation", desc: "Share your reading mood and our team curates a personalised list tailored exactly to your taste and pace.", features: ["1-on-1 Consultation", "Monthly Curated Boxes", "Reading Clubs"] },
    { icon: "◇", title: "Library Setup", desc: "We help you design and stock a personal home library — from shelving recommendations to genre curation.", features: ["Shelf Planning", "Genre Curation", "Ongoing Support"] },
    { icon: "✦", title: "Events & Workshops", desc: "Monthly literary events — author meet-ups, reading circles, poetry evenings, and children's storytelling sessions.", features: ["Author Meets", "Poetry Evenings", "Kids' Storytelling"] },
    { icon: "◫", title: "Gift Delivery", desc: "Beautiful gift-wrapped book deliveries across India, with a handwritten note option for your special someone.", features: ["Pan-India Delivery", "Gift Wrapping", "Same-Day (Mysuru)"] },
  ];

  return (
    <div className="page-enter" style={{ paddingTop: 100, background: G.bg }}>
      <section style={{ background: G.bgDeep, borderBottom: `1px solid ${G.borderGreen}`, padding: "100px 48px 72px" }}>
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div className="deco-line" />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>What We Offer</span>
        </div>
        <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 300, color: G.textPrimary, lineHeight: 1.05, letterSpacing: -1 }}>
          Services Built<br /><span style={{ color: G.emerald, fontStyle: "italic" }}>Around You</span>
        </h1>
      </section>

      <section style={{ padding: "96px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 2 }}>
          {services.map(({ icon, title, desc, features }, i) => (
            <div key={title} className="reveal" style={{
              background: G.bgCard, border: `1px solid ${G.borderGreen}`,
              padding: "40px 36px", position: "relative", overflow: "hidden",
              transition: "all 0.4s ease",
              animationDelay: `${i * 0.1}s`,
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(46,204,113,0.3)"; e.currentTarget.style.background = G.bgCardHover; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = G.borderGreen; e.currentTarget.style.background = G.bgCard; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, ${G.emerald}, ${G.gold}, transparent)` }} />
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: G.emerald, marginBottom: 24, lineHeight: 1 }}>{icon}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, color: G.textPrimary, marginBottom: 16 }}>{title}</h3>
              <p style={{ fontSize: 14, color: G.textSecondary, lineHeight: 1.85, marginBottom: 28, fontWeight: 300 }}>{desc}</p>
              <div style={{ borderTop: `1px solid ${G.borderGreen}`, paddingTop: 24 }}>
                {features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 16, height: 1, background: G.emerald, flexShrink: 0 }} />
                    <p style={{ fontSize: 13, color: G.textMuted, fontWeight: 400, letterSpacing: 0.5 }}>{f}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// PAGE: PORTFOLIO
// ─────────────────────────────────────────────
const Portfolio = () => {
  useReveal();
  const [active, setActive] = useState("All");
  const categories = ["All", "Fiction", "Fantasy", "Non-Fiction", "Manga"];
  const filtered = active === "All" ? BOOKS : BOOKS.filter((b) => b.category === active);

  const specialLinks = [
    { label: "Rare Fantasy", path: "/category/rare-fantasy" },
    { label: "Self Help", path: "/category/self-help" },
    { label: "Manga Comics", path: "/category/manga-comics" },
    { label: "Rare Manuscripts", path: "/category/rare-manuscripts" },
    { label: "Children Books", path: "/category/children-books" },
    { label: "Poetry", path: "/category/poetry" },
  ];

  return (
    <div className="page-enter" style={{ paddingTop: 100, background: G.bg }}>
      <section style={{ background: G.bgDeep, borderBottom: `1px solid ${G.borderGreen}`, padding: "100px 48px 72px" }}>
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div className="deco-line" />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Our Collection</span>
        </div>
        <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 300, color: G.textPrimary, lineHeight: 1.05, letterSpacing: -1 }}>
          Browse the Full<br /><span style={{ color: G.emerald, fontStyle: "italic" }}>Collection</span>
        </h1>
      </section>

      <section style={{ padding: "64px 48px" }}>
        {/* Filters */}
        <div className="reveal" style={{ display: "flex", gap: 2, justifyContent: "flex-start", flexWrap: "wrap", marginBottom: 40 }}>
          {categories.map((cat) => (
            <button key={cat} className={`filter-btn${active === cat ? " active" : ""}`} onClick={() => setActive(cat)}>{cat}</button>
          ))}
        </div>

        {/* Special collections bar */}
        <div className="reveal" style={{ background: G.bgCard, border: `1px solid ${G.borderGold}`, padding: "20px 28px", display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 48 }}>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, color: G.gold, textTransform: "uppercase", marginRight: 8, whiteSpace: "nowrap" }}>Special Collections</span>
          {specialLinks.map(({ label, path }) => (
            <Link key={label} to={path} style={{
              textDecoration: "none", color: G.textMuted, fontSize: 13, fontWeight: 400,
              padding: "6px 16px", border: `1px solid ${G.borderGreen}`,
              transition: "all 0.25s", letterSpacing: 0.5,
            }}
              onMouseEnter={e => { e.currentTarget.style.color = G.emerald; e.currentTarget.style.borderColor = "rgba(46,204,113,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = G.textMuted; e.currentTarget.style.borderColor = G.borderGreen; }}>
              {label}
            </Link>
          ))}
        </div>

        <div className="grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 2 }}>
          {filtered.map((book) => <BookCard key={book.id} book={book} />)}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontSize: 16, color: G.textMuted, fontStyle: "italic" }}>We're curating this collection. Check back soon.</p>
          </div>
        )}
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// CATEGORY PAGE
// ─────────────────────────────────────────────
const CategoryPage = ({ categoryKey, title, emoji, description }) => {
  useReveal();
  const books = SPECIAL_BOOKS[categoryKey] || [];

  return (
    <div className="page-enter" style={{ paddingTop: 100, background: G.bg }}>
      <section style={{ background: G.bgDeep, borderBottom: `1px solid ${G.borderGreen}`, padding: "100px 48px 72px" }}>
        <div className="fade-up" style={{ fontSize: 48, marginBottom: 20, lineHeight: 1 }}>{emoji}</div>
        <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 300, color: G.textPrimary, lineHeight: 1.05, letterSpacing: -1, marginBottom: 20 }}>
          {title}
        </h1>
        <p className="fade-up delay-3" style={{ fontSize: 16, color: G.textSecondary, maxWidth: 500, fontWeight: 300, lineHeight: 1.85 }}>{description}</p>
      </section>

      <section style={{ padding: "80px 48px" }}>
        {books.length > 0 ? (
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 2 }}>
            {books.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontSize: 16, color: G.textMuted, fontStyle: "italic" }}>We're curating this collection. Check back soon.</p>
          </div>
        )}
        <div style={{ marginTop: 64 }} className="reveal">
          <Link to="/portfolio" className="btn-outline">← Back to All Books</Link>
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// PAGE: HELP
// ─────────────────────────────────────────────
const Help = () => {
  useReveal();
  const [open, setOpen] = useState(null);

  const faqs = [
    { q: "How do I place an order?", a: "Browse our collection in the Books section, click '+ Cart' on any book, and proceed to checkout. We accept UPI, credit cards, debit cards, and net banking across India." },
    { q: "Do you ship outside India?", a: "Yes! We ship internationally to over 40 countries. International orders typically arrive in 10–21 business days. Customs and duties may apply depending on your country." },
    { q: "Are your rare manuscripts authentic?", a: "Every manuscript in our collection is verified by our team of historians and archivists. Each piece comes with a certificate of authenticity and detailed provenance records." },
    { q: "Can I return or exchange a book?", a: "We accept returns within 7 days of delivery for books in undamaged condition. Rare manuscripts and custom orders are non-refundable. Please contact us to initiate a return." },
    { q: "Do you offer gift wrapping?", a: "Absolutely! Our gift delivery service includes beautiful packaging with tissue paper and a handwritten note option — perfect for any occasion." },
    { q: "How can I join your reading club?", a: "Visit our Services page and inquire about our monthly reading club. We host both in-person gatherings in Mysuru and online book discussion circles open to readers worldwide." },
    { q: "Can you recommend books for me?", a: "Yes! Our Personal Recommendations service is available. Visit the Services page or contact us directly — tell us your favourite genres, authors, or recent reads, and our team will curate a custom list." },
    { q: "What are your store hours?", a: "Our Mysuru store is open Monday through Saturday, 10am to 8pm, and Sunday 11am to 6pm. We are closed on national holidays. Online orders are processed 24/7." },
  ];

  return (
    <div className="page-enter" style={{ paddingTop: 100, background: G.bg }}>
      <section style={{ background: G.bgDeep, borderBottom: `1px solid ${G.borderGreen}`, padding: "100px 48px 72px" }}>
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div className="deco-line" />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Help Centre</span>
        </div>
        <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 300, color: G.textPrimary, lineHeight: 1.05, letterSpacing: -1 }}>
          Frequently Asked<br /><span style={{ color: G.emerald, fontStyle: "italic" }}>Questions</span>
        </h1>
      </section>

      <section style={{ maxWidth: 860, margin: "0 auto", padding: "88px 48px" }}>
        <div>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item reveal"
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
            >
              <button className="faq-question">
                <span>{faq.q}</span>
                <span style={{
                  fontSize: 18, color: G.emerald, transition: "transform 0.35s, color 0.25s",
                  transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  lineHeight: 1, flexShrink: 0, marginLeft: 16,
                }}>+</span>
              </button>
              <div className="faq-answer" style={{ maxHeight: open === i ? 300 : 0, opacity: open === i ? 1 : 0, paddingBottom: open === i ? 28 : 0 }}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal" style={{ marginTop: 72, background: G.bgCard, border: `1px solid ${G.borderGold}`, padding: "48px 40px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, ${G.gold}, transparent)` }} />
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: G.textPrimary, marginBottom: 16, fontWeight: 400 }}>Still have questions?</h3>
          <p style={{ fontSize: 15, color: G.textSecondary, marginBottom: 28, lineHeight: 1.75, fontWeight: 300 }}>Our team is always happy to help — just write to us.</p>
          <Link to="/contact" className="btn-primary">Contact Us →</Link>
        </div>
      </section>
    </div>
  );
};
// ─────────────────────────────────────────────
// PAGE: CONTACT
// ─────────────────────────────────────────────
const Contact = () => {
  useReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="page-enter" style={{ paddingTop: 100, background: G.bg }}>
      <section style={{ background: G.bgDeep, borderBottom: `1px solid ${G.borderGreen}`, padding: "100px 48px 72px" }}>
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div className="deco-line" />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>Get In Touch</span>
        </div>
        <h1 className="fade-up delay-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 300, color: G.textPrimary, lineHeight: 1.05, letterSpacing: -1 }}>
          Say Hello
        </h1>
      </section>

      <section style={{ padding: "96px 48px" }}>
        <div className="contact-grid reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 72, alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(24px, 2.5vw, 36px)", fontWeight: 400, color: G.textPrimary, marginBottom: 48, lineHeight: 1.2 }}>
              We'd love to hear from you.
            </h2>
            {[
              { label: "Address", value: "12, Book Lane\nMysuru, Karnataka\nIndia — 570 001" },
              { label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
              { label: "Email", value: "hello@foundit.in", href: "mailto:hello@foundit.in" },
              { label: "Hours", value: "Mon–Sat: 10am–8pm\nSun: 11am–6pm" },
            ].map(({ label, value, href }) => (
              <div key={label} style={{ marginBottom: 36 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <div style={{ width: 20, height: 1, background: G.emerald }} />
                  <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, color: G.emerald, textTransform: "uppercase" }}>{label}</p>
                </div>
                {href ? (
                  <a href={href} style={{ fontSize: 16, color: G.textSecondary, textDecoration: "none", whiteSpace: "pre-line", fontWeight: 300, lineHeight: 1.8, display: "block", transition: "color 0.25s" }}
                    onMouseEnter={e => e.currentTarget.style.color = G.gold}
                    onMouseLeave={e => e.currentTarget.style.color = G.textSecondary}>{value}</a>
                ) : (
                  <p style={{ fontSize: 16, color: G.textSecondary, whiteSpace: "pre-line", fontWeight: 300, lineHeight: 1.8 }}>{value}</p>
                )}
              </div>
            ))}
          </div>

          <div style={{ background: G.bgCard, border: `1px solid ${G.borderGreen}`, padding: "48px 44px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, ${G.emerald}, ${G.gold}, transparent)` }} />
            {sent ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", border: `1px solid ${G.emerald}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 24px", background: "rgba(46,204,113,0.05)", boxShadow: `0 0 24px ${G.glowGreen}` }}>✓</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: G.emerald, marginBottom: 16, fontWeight: 400 }}>Message Sent</h3>
                <p style={{ fontSize: 15, color: G.textSecondary, lineHeight: 1.75, fontWeight: 300 }}>We'll be in touch within one business day. Happy reading!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 400, color: G.textPrimary, marginBottom: 36 }}>Send us a message</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                  <div>
                    <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, color: G.textMuted, display: "block", marginBottom: 10, textTransform: "uppercase" }}>Name</label>
                    <input className="fi-input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                  </div>
                  <div>
                    <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, color: G.textMuted, display: "block", marginBottom: 10, textTransform: "uppercase" }}>Email</label>
                    <input className="fi-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                  </div>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, color: G.textMuted, display: "block", marginBottom: 10, textTransform: "uppercase" }}>Subject</label>
                  <input className="fi-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Book inquiry..." required />
                </div>
                <div style={{ marginBottom: 32 }}>
                  <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, color: G.textMuted, display: "block", marginBottom: 10, textTransform: "uppercase" }}>Message</label>
                  <textarea className="fi-input" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Write your message here..." required style={{ resize: "vertical" }} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: "100%", textAlign: "center" }}>Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────
// PAGE WRAPPER
// ─────────────────────────────────────────────
const PageWrapper = ({ children }) => {
  const location = useLocation();
  const [display, setDisplay] = useState(children);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    setOpacity(0);
    const t = setTimeout(() => {
      setDisplay(children);
      setOpacity(1);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 200);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <div style={{ opacity, transition: "opacity 0.2s ease" }}>
      {display}
    </div>
  );
};

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
const App = () => (
  <Router>
    <CartProvider>
      <GlobalStyle />
      <CustomCursor />
      <AmbientParticles />
      <ScrollProgress />
      <Navbar />
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/help" element={<Help />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/category/rare-fantasy" element={<CategoryPage categoryKey="Rare Fantasy" title="Rare Fantasy" emoji="🧙" description="Epic, immersive fantasy worlds — limited editions and hard-to-find titles for the dedicated fantasy reader." />} />
          <Route path="/category/self-help" element={<CategoryPage categoryKey="Self Help" title="Self Help" emoji="◎" description="Books that challenge, inspire, and gently push you to become the best version of yourself." />} />
          <Route path="/category/manga-comics" element={<CategoryPage categoryKey="Manga Comics" title="Manga & Comics" emoji="⛩" description="The finest manga from Japan and beyond — from classics to the latest hits." />} />
          <Route path="/category/rare-manuscripts" element={<CategoryPage categoryKey="Rare Manuscripts" title="Rare Manuscripts" emoji="◉" description="Authenticated historical manuscripts, illustrated editions, and rare archival treasures from across the ages." />} />
          <Route path="/category/children-books" element={<CategoryPage categoryKey="Children Books" title="Children's Books" emoji="◇" description="Beautiful, imaginative books that spark wonder and build love for reading." />} />
          <Route path="/category/poetry" element={<CategoryPage categoryKey="Poetry" title="Poetry" emoji="✦" description="Words that move you. From modern voices to timeless classics — poetry for every feeling and season." />} />
        </Routes>
      </PageWrapper>
      <Footer />
    </CartProvider>
  </Router>
);

export default App;