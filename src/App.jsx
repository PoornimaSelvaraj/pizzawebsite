import React, { useEffect, useMemo, useState } from "react";

const pizzaSlides = [
  {
    name: "Classic Margherita",
    subtitle: "Freshly baked with mozzarella cheese, juicy tomatoes and fresh basil.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=90",
    background: "linear-gradient(135deg, #3b0715, #9e1835, #4b081c)",
    accent: "#ffb4bd",
    label: "FRESH TOMATO • MOZZARELLA • BASIL • CHEESE"
  },
  {
    name: "Pepperoni Pizza",
    subtitle: "A delicious combination of spicy pepperoni, creamy cheese and fresh herbs.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=90",
    background: "linear-gradient(135deg, #382000, #a76a0a, #3d2100)",
    accent: "#ffe0a0",
    label: "PEPPERONI • CHEESE • TOMATO • HERBS"
  },
  {
    name: "Mushroom Cheese",
    subtitle: "Golden crust, rich cheese and fresh mushrooms in every bite.",
    image: "https://images.unsplash.com/photo-1571066811602-716837d681de?auto=format&fit=crop&w=1200&q=90",
    background: "linear-gradient(135deg, #481900, #b94c0b, #552000)",
    accent: "#ffd0a0",
    label: "MUSHROOM • CHEDDAR • MOZZARELLA • HERBS"
  },
  {
    name: "BBQ Chicken Pizza",
    subtitle: "A rich and smoky BBQ chicken pizza made for every food lover.",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1200&q=90",
    background: "linear-gradient(135deg, #280a18, #8d1d42, #37091e)",
    accent: "#ffc0d0",
    label: "BBQ CHICKEN • CHEESE • TOMATO • SPICES"
  },
  {
    name: "Veggie Supreme",
    subtitle: "Fresh vegetables, colourful toppings and cheesy goodness in every bite.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1200&q=90",
    background: "linear-gradient(135deg, #35200d, #82602d, #39210e)",
    accent: "#f5d99b",
    label: "CAPSICUM • OLIVES • TOMATO • ONION"
  }
];

const menuPizzas = [
  ...pizzaSlides,
  {
    name: "Four Cheese Pizza",
    subtitle: "A delicious blend of mozzarella, cheddar, parmesan and creamy cheese.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1200&q=90"
  }
];

const ingredientImages = {
  "Classic Margherita": "tomota.png",
  "Pepperoni Pizza": "mozzarella.png",
  "Mushroom Cheese": "mushroom.png",
  "BBQ Chicken Pizza": "tomota.png",
  "Veggie Supreme": "carrot.png"
};

function App() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // LOADER: "loading" -> "leaving" -> "done"
  const [phase, setPhase] = useState("loading");
  const [progress, setProgress] = useState(0);

  const current = pizzaSlides[active];
  const currentIngredient = ingredientImages[current.name];
  const loaded = phase !== "loading";

  // random sparkles for loader (created once)
  const sparkles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: 40 + Math.random() * 60,
        size: 2 + Math.random() * 3,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 3
      })),
    []
  );

  // progress counter 0 -> 100
  useEffect(() => {
    const start = performance.now();
    const total = 2800;
    let raf;

    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / total) * 100));
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("leaving"), 250);
        setTimeout(() => setPhase("done"), 1150);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // lock scroll while loader is visible
  useEffect(() => {
    document.body.style.overflow = phase === "done" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const nextSlide = () => setActive((prev) => (prev + 1) % pizzaSlides.length);
  const previousSlide = () =>
    setActive((prev) => (prev - 1 + pizzaSlides.length) % pizzaSlides.length);

  // auto slide starts only after loader
  useEffect(() => {
    if (!loaded) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % pizzaSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [loaded]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src =
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=90";
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Great+Vibes&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        html {
          scroll-behavior: smooth;
          -webkit-text-size-adjust: 100%;
        }

        body {
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
          background: #3b0715;
        }

        img {
          max-width: 100%;
        }

        button, a {
          font-family: inherit;
        }

        button {
          cursor: pointer;
        }

        /* ================= LOADER ================= */

        .loader {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: radial-gradient(ellipse at 50% 45%, #2a0610 0%, #12030a 60%, #080206 100%);
          transition: opacity .9s ease, visibility .9s ease, transform .9s ease;
        }

        .loader.leaving {
          opacity: 0;
          visibility: hidden;
          transform: scale(1.06);
          pointer-events: none;
        }

        .loader-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 1px;
          background: linear-gradient(to bottom, transparent, rgba(255,211,107,.35), transparent);
          animation: linePulse 2.4s ease-in-out infinite;
        }

        .loader-sparkle {
          position: absolute;
          border-radius: 50%;
          background: #ffd36b;
          box-shadow: 0 0 8px #ffd36b;
          opacity: 0;
          animation-name: sparkleFloat;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .loader-center {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 20px;
          animation: loaderIn 1s ease both;
        }

        .loader-logo {
          position: relative;
          width: 92px;
          height: 92px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 26px;
        }

        .loader-logo::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: #ffd36b;
          border-left-color: #ffd36b;
          animation: rotateRing 1.6s linear infinite;
        }

        .loader-logo::after {
          content: "";
          position: absolute;
          inset: 10px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,90,40,.28), transparent 70%);
          animation: glowPulse 2s ease-in-out infinite;
        }

        .loader-emoji {
          position: relative;
          z-index: 2;
          font-size: 38px;
          filter: drop-shadow(0 0 12px rgba(255,120,40,.7));
          animation: emojiBeat 1.6s ease-in-out infinite;
        }

        .loader-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(26px, 7vw, 36px);
          font-weight: 700;
          letter-spacing: 2px;
          color: #fff4e8;
        }

        .loader-tagline {
          margin-top: 8px;
          font-family: 'Great Vibes', cursive;
          font-size: clamp(20px, 5vw, 24px);
          color: #ffd36b;
          letter-spacing: 1px;
        }

        .loader-bar {
          width: 150px;
          height: 2px;
          margin-top: 26px;
          border-radius: 4px;
          background: rgba(255,255,255,.12);
          overflow: hidden;
        }

        .loader-bar span {
          display: block;
          height: 100%;
          background: linear-gradient(90deg, #ffb347, #ffd36b);
          box-shadow: 0 0 10px #ffd36b;
          transition: width .1s linear;
        }

        .loader-percent {
          margin-top: 12px;
          font-size: 11px;
          letter-spacing: 3px;
          color: rgba(255,255,255,.6);
          font-weight: 600;
        }

        /* ================= PAGE ================= */

        .pizza-page {
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          position: relative;
          overflow: hidden;
          color: #fff;
          background: ${current.background};
          transition: background 1s ease;
        }

        .pizza-page::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse at 50% 65%, rgba(255,255,255,.10), transparent 42%),
            radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.06), transparent 45%);
        }

        .navbar {
          height: 78px;
          padding: 0 5.5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 30;
          border-bottom: 1px solid rgba(255,255,255,.09);
          background: rgba(0,0,0,.08);
        }

        .brand {
          color: #fff;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          font-weight: 700;
          letter-spacing: .5px;
          white-space: nowrap;
          text-decoration: none;
        }

        .brand span {
          color: ${current.accent};
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 42px;
        }

        .nav-links a {
          color: rgba(255,255,255,.88);
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          transition: .3s;
          cursor: pointer;
        }

        .nav-links a:hover {
          color: ${current.accent};
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .login-btn {
          background: rgba(255,255,255,.13);
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 30px;
          padding: 10px 23px;
          color: white;
          font-size: 11px;
          font-weight: 700;
          transition: .3s;
        }

        .login-btn:hover {
          background: rgba(255,255,255,.25);
        }

        .order-btn {
          border: none;
          background: #ffd36b;
          color: #44200b;
          padding: 11px 22px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 800;
          transition: .3s;
          white-space: nowrap;
        }

        .order-btn:hover {
          transform: translateY(-3px);
          background: #fff0b5;
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 26px;
          line-height: 1;
          padding: 4px 6px;
        }

        .hero {
          min-height: calc(100vh - 78px);
          min-height: calc(100dvh - 78px);
          position: relative;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 46px 20px 0;
          isolation: isolate;
        }

        .hero-content {
          position: relative;
          z-index: 5;
          max-width: 650px;
          animation: textAppear .8s ease;
        }

        .eyebrow {
          font-size: 10px;
          letter-spacing: 5px;
          font-weight: 700;
          color: ${current.accent};
          margin-bottom: 14px;
        }

        .hero h1 {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(43px, 5.5vw, 68px);
          font-weight: 400;
          line-height: 1.15;
          color: #fff4e8;
          text-shadow: 0 4px 20px rgba(0,0,0,.2);
        }

        .hero-description {
          max-width: 480px;
          margin: 13px auto 0;
          color: rgba(255,255,255,.78);
          font-size: 12px;
          line-height: 1.9;
          letter-spacing: .4px;
        }

        .pizza-stage {
          position: absolute;
          left: 50%;
          bottom: -350px;
          transform: translateX(-50%);
          width: min(760px, 90vw);
          aspect-ratio: 1;
          z-index: 2;
          animation: pizzaAppear 1s ease;
        }

        .outer-ring {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(255,255,255,.23);
          border-radius: 50%;
        }

        .middle-ring {
          position: absolute;
          inset: 28px;
          border: 1px dashed rgba(255,255,255,.38);
          border-radius: 50%;
          animation: rotateRing 45s linear infinite;
        }

        .inner-ring {
          position: absolute;
          inset: 65px;
          border: 1px solid rgba(255,255,255,.17);
          border-radius: 50%;
        }

        .orbit-text {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          animation: rotateRing 55s linear infinite;
        }

        .orbit-text text {
          fill: rgba(255,255,255,.85);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 5px;
        }

        .pizza-photo {
          position: absolute;
          width: 68%;
          height: 68%;
          left: 16%;
          top: 16%;
          object-fit: cover;
          border-radius: 50%;
          border: 10px solid rgba(255,231,190,.85);
          box-shadow:
            0 0 0 8px rgba(255,255,255,.07),
            0 25px 70px rgba(0,0,0,.38);
          animation: photoAppear .8s ease;
        }

        .slider-arrow {
          width: 43px;
          height: 43px;
          position: absolute;
          top: 63%;
          z-index: 10;
          border: 1px solid rgba(255,255,255,.42);
          color: white;
          border-radius: 50%;
          background: rgba(255,255,255,.08);
          font-size: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: .3s;
        }

        .slider-arrow:hover {
          background: white;
          color: #6a1b25;
          transform: scale(1.12);
        }

        .arrow-left {
          left: 12%;
        }

        .arrow-right {
          right: 12%;
        }

        .slide-count {
          position: absolute;
          bottom: 27px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 15;
          display: flex;
          gap: 9px;
        }

        .slide-dot {
          width: 7px;
          height: 7px;
          border: none;
          border-radius: 20px;
          background: rgba(255,255,255,.4);
          transition: .3s;
        }

        .slide-dot.active {
          width: 25px;
          background: ${current.accent};
        }

        .ingredient-decoration {
          position: absolute;
          z-index: 12;
          width: clamp(145px, 19vw, 230px);
          height: clamp(125px, 17vw, 205px);
          top: 18px;
          opacity: 1;
          pointer-events: none;
          animation: ingredientFloat 4s ease-in-out infinite;
        }

        .ingredient-decoration-left {
          left: 2%;
          animation-delay: .5s;
        }

        .ingredient-decoration-right {
          right: 2%;
          animation-delay: 0s;
        }

        .ingredient-decoration img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 10px 18px rgba(0,0,0,.3));
        }

        .floating-label {
          position: absolute;
          z-index: 5;
          bottom: 55px;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255,255,255,.7);
          font-size: 9px;
          letter-spacing: 4px;
          white-space: nowrap;
        }

        .side-info {
          position: absolute;
          bottom: 40px;
          left: 5%;
          z-index: 12;
          font-size: 10px;
          letter-spacing: 2px;
          color: rgba(255,255,255,.6);
        }

        .side-info.right {
          left: auto;
          right: 5%;
        }

        .mobile-order {
          display: none;
        }

        .content-section {
          position: relative;
          z-index: 3;
          padding: 80px 8%;
          background: #fffaf4;
          color: #33251e;
          text-align: center;
        }

        .content-section h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 4vw, 43px);
          margin-bottom: 15px;
        }

        .content-section h2 span {
          color: #d94a27;
        }

        .content-section > p {
          max-width: 600px;
          margin: 0 auto 30px;
          color: #81736a;
          font-size: 14px;
          line-height: 1.8;
        }

        .menu-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          max-width: 1050px;
          margin: 35px auto 0;
        }

        .menu-card {
          background: white;
          padding: 14px;
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(0,0,0,.07);
          text-align: left;
          transition: .3s;
        }

        .menu-card:hover {
          transform: translateY(-7px);
        }

        .menu-card img {
          width: 100%;
          height: 190px;
          display: block;
          object-fit: cover;
          border-radius: 12px;
        }

        .menu-card h3 {
          font-family: 'Playfair Display', serif;
          margin: 14px 0 7px;
          font-size: 18px;
        }

        .menu-card p {
          color: #887a70;
          font-size: 12px;
          line-height: 1.6;
        }

        .about-section {
          position: relative;
          z-index: 3;
          padding: 85px 8%;
          background: #f7eee5;
          color: #33251e;
        }

        .about-container {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
        }

        .about-image {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 22px;
          box-shadow: 0 15px 40px rgba(0,0,0,.13);
        }

        .about-text {
          text-align: left;
        }

        .about-small {
          color: #d94a27;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 4px;
          margin-bottom: 13px;
        }

        .about-text h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 45px);
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .about-text h2 span {
          color: #d94a27;
        }

        .about-text p {
          color: #81736a;
          font-size: 14px;
          line-height: 2;
          margin-bottom: 15px;
        }

        .about-btn {
          margin-top: 15px;
          padding: 13px 25px;
          border: none;
          border-radius: 30px;
          background: #d94a27;
          color: white;
          font-size: 11px;
          font-weight: 800;
          transition: .3s;
        }

        .about-btn:hover {
          background: #a92d17;
          transform: translateY(-3px);
        }

        .contact-info {
          font-size: 14px;
          line-height: 2;
          color: #76675d;
        }

        .contact-info strong {
          color: #d94a27;
        }

        .footer {
          position: relative;
          z-index: 3;
          background: #211a16;
          color: white;
          text-align: center;
          padding: 25px 15px;
          font-size: 12px;
        }

        /* ================= KEYFRAMES ================= */

        @keyframes loaderIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes linePulse {
          0%, 100% { opacity: .25; }
          50%      { opacity: .8; }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: .5; transform: scale(.9); }
          50%      { opacity: 1; transform: scale(1.1); }
        }

        @keyframes emojiBeat {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.12); }
        }

        @keyframes sparkleFloat {
          0%   { opacity: 0; transform: translateY(0) scale(.6); }
          30%  { opacity: 1; }
          100% { opacity: 0; transform: translateY(-90px) scale(1.2); }
        }

        @keyframes ingredientFloat {
          0%, 100% { transform: translateY(0) rotate(8deg); }
          50%      { transform: translateY(-12px) rotate(3deg); }
        }

        @keyframes rotateRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        @keyframes textAppear {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes pizzaAppear {
          from { opacity: 0; transform: translateX(-50%) scale(.88); }
          to   { opacity: 1; transform: translateX(-50%) scale(1); }
        }

        @keyframes pizzaAppearMobile {
          from { opacity: 0; transform: scale(.9); }
          to   { opacity: 1; transform: scale(1); }
        }

        @keyframes photoAppear {
          from { opacity: .4; transform: scale(.9); }
          to   { opacity: 1; transform: scale(1); }
        }

        /* ================= RESPONSIVE ================= */

        @media (min-width: 1500px) {
          .pizza-stage {
            width: 850px;
            bottom: -390px;
          }

          .hero {
            padding-top: 65px;
          }
        }

        @media (max-width: 900px) {
          .nav-links {
            gap: 22px;
          }

          .pizza-stage {
            width: 680px;
            bottom: -290px;
          }

          .arrow-left {
            left: 7%;
          }

          .arrow-right {
            right: 7%;
          }

          .content-section {
            padding: 65px 5%;
          }

          .menu-cards {
            grid-template-columns: repeat(2, 1fr);
          }

          .about-container {
            gap: 30px;
          }

          .about-image {
            height: 340px;
          }
        }

        /* ---------- MOBILE ---------- */
        @media (max-width: 600px) {
          .navbar {
            height: 64px;
            padding: 0 16px;
          }

          .brand {
            font-size: 20px;
          }

          .menu-toggle {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 64px;
            left: 0;
            width: 100%;
            flex-direction: column;
            align-items: flex-start;
            gap: 0;
            padding: 0 7%;
            background: rgba(35,5,15,.97);
            backdrop-filter: blur(8px);
            max-height: 0;
            overflow: hidden;
            transition: max-height .35s ease, padding .35s ease;
          }

          .nav-links.open {
            max-height: 300px;
            padding: 8px 7% 16px;
          }

          .nav-links a {
            padding: 14px 0;
            width: 100%;
            font-size: 13px;
            border-bottom: 1px solid rgba(255,255,255,.12);
          }

          .nav-actions {
            gap: 8px;
          }

          .login-btn {
            display: none;
          }

          .order-btn {
            padding: 9px 14px;
            font-size: 10px;
          }

          /* HERO */
          .hero {
            min-height: calc(100vh - 64px);
            min-height: calc(100dvh - 64px);
            padding: 96px 18px 0;
            overflow: hidden;
            justify-content: flex-start;
          }

          .hero-content {
            order: 1;
            max-width: 340px;
          }

          .eyebrow {
            font-size: 8px;
            letter-spacing: 3px;
            margin-bottom: 10px;
          }

          .hero h1 {
            font-size: clamp(40px, 12vw, 54px);
            line-height: 1.1;
          }

          .hero-description {
            font-size: 11px;
            max-width: 300px;
            line-height: 1.7;
            margin-top: 10px;
          }

          /* pizza = big circle, only top half visible */
          /* pizza now sits in normal flow -> never overlaps text */
          .pizza-stage {
            order: 3;
            position: relative;
            left: auto;
            bottom: auto;
            transform: none;
            width: 120vw;
            max-width: none;
            flex-shrink: 0;
            margin-top: auto;
            margin-bottom: -56vw;
            animation: pizzaAppearMobile 1s ease;
          }

          .pizza-photo {
            border-width: 6px;
          }

          .middle-ring {
            inset: 18px;
          }

          .inner-ring {
            inset: 42px;
          }

          .orbit-text text {
            font-size: 14px;
            letter-spacing: 3px;
          }

          /* arrows sit on the visible part of the pizza */
          .slider-arrow {
            width: 36px;
            height: 36px;
            font-size: 18px;
            top: auto;
            bottom: 18vw;
            background: rgba(0,0,0,.35);
            backdrop-filter: blur(4px);
          }

          .arrow-left {
            left: 12px;
          }

          .arrow-right {
            right: 12px;
          }

          /* corner ingredients */
          .ingredient-decoration {
            width: 90px;
            height: 80px;
            top: 6px;
          }

          .ingredient-decoration-left {
            left: -8px;
          }

          .ingredient-decoration-right {
            right: -8px;
          }

          .floating-label,
          .side-info {
            display: none;
          }

          .mobile-order {
            display: block;
            order: 2;
            position: relative;
            z-index: 15;
            margin: 22px 0 28px;
            border: none;
            background: #ffd36b;
            color: #44200b;
            border-radius: 30px;
            padding: 12px 26px;
            font-size: 10px;
            font-weight: 800;
            white-space: nowrap;
            box-shadow: 0 8px 22px rgba(0,0,0,.35);
          }

          .slide-count {
            bottom: 14px;
          }

          /* SECTIONS */
          .content-section {
            padding: 55px 6%;
          }

          .content-section > p {
            font-size: 13px;
          }

          .menu-cards {
            grid-template-columns: 1fr;
            gap: 18px;
            margin-top: 25px;
          }

          .menu-card img {
            height: 210px;
          }

          .about-section {
            padding: 55px 6%;
          }

          .about-container {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .about-image {
            height: 250px;
          }

          .about-text {
            text-align: center;
          }

          .about-text h2 {
            font-size: 32px;
          }

          .about-text p {
            line-height: 1.8;
          }

          .contact-info {
            font-size: 13px;
          }

          .loader-logo {
            width: 80px;
            height: 80px;
          }
        }

        @media (max-width: 380px) {
          .hero {
            padding-top: 88px;
          }

          .hero h1 {
            font-size: 38px;
          }

          .hero-description {
            font-size: 10px;
          }

          .ingredient-decoration {
            width: 85px;
            height: 80px;
          }

          .brand {
            font-size: 18px;
          }
        }

        @media (max-height: 650px) and (min-width: 601px) {
          .hero {
            padding-top: 22px;
            min-height: 572px;
          }

          .pizza-stage {
            width: 550px;
            bottom: -280px;
          }

          .hero h1 {
            font-size: 48px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .loader-logo::before,
          .middle-ring,
          .orbit-text,
          .ingredient-decoration {
            animation: none;
          }
        }
      `}</style>

      {/* ================= LOADER ================= */}
      {phase !== "done" && (
        <div className={`loader ${phase === "leaving" ? "leaving" : ""}`}>
          <div className="loader-line"></div>

          {sparkles.map((s) => (
            <span
              key={s.id}
              className="loader-sparkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`
              }}
            />
          ))}

          <div className="loader-center">
            <div className="loader-logo">
              <span className="loader-emoji">🍕</span>
            </div>

            <div className="loader-title">Pizza Palace</div>
            <div className="loader-tagline">Crafting Delicious Moments</div>

            <div className="loader-bar">
              <span style={{ width: `${progress}%` }}></span>
            </div>

            <div className="loader-percent">{progress}%</div>
          </div>
        </div>
      )}

      {/* ================= PAGE ================= */}
      <main className="pizza-page">
        <header className="navbar">
          <a href="#home" className="brand">
            Pizza <span>Palace.</span>
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>

          <div className="nav-actions">
            <button className="login-btn">Login</button>

            <button className="order-btn" onClick={() => scrollToSection("menu")}>
              Order Now ↗
            </button>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </header>

        <section className="hero" id="home">
          {loaded && (
            <>
              {/* LEFT INGREDIENT PNG */}
              <div className="ingredient-decoration ingredient-decoration-left">
                <img
                  key={`left-${currentIngredient}`}
                  src={`${import.meta.env.BASE_URL}${currentIngredient}`}
                  alt={`${current.name} ingredient decoration`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.style.visibility = "hidden";
                    console.error(`${currentIngredient} not found. Place it inside public folder.`);
                  }}
                />
              </div>

              {/* RIGHT INGREDIENT PNG */}
              <div className="ingredient-decoration ingredient-decoration-right">
                <img
                  key={`right-${currentIngredient}`}
                  src={`${import.meta.env.BASE_URL}${currentIngredient}`}
                  alt={`${current.name} ingredient decoration`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.style.visibility = "hidden";
                    console.error(`${currentIngredient} not found. Place it inside public folder.`);
                  }}
                />
              </div>

              <div className="hero-content" key={active}>
                <div className="eyebrow">PIZZA PALACE · FRESHLY BAKED</div>

                <h1>{current.name}</h1>

                <p className="hero-description">
                  {current.subtitle}
                  <br />
                  Experience happiness in every delicious slice.
                </p>
              </div>

              <div className="pizza-stage" key={`stage-${active}`}>
                <div className="outer-ring"></div>
                <div className="middle-ring"></div>
                <div className="inner-ring"></div>

                <svg className="orbit-text" viewBox="0 0 760 760">
                  <defs>
                    <path
                      id="pizzaOrbit"
                      d="M 380,380 m -315,0 a 315,315 0 1,1 630,0 a 315,315 0 1,1 -630,0"
                    />
                  </defs>

                  <text>
                    <textPath href="#pizzaOrbit">
                      {current.label} · {current.label} ·
                    </textPath>
                  </text>
                </svg>

                <img
                  className="pizza-photo"
                  src={current.image}
                  alt={current.name}
                  onError={handleImageError}
                />
              </div>

              <button
                className="slider-arrow arrow-left"
                onClick={previousSlide}
                aria-label="Previous pizza"
              >
                ‹
              </button>

              <button
                className="slider-arrow arrow-right"
                onClick={nextSlide}
                aria-label="Next pizza"
              >
                ›
              </button>

              <div className="floating-label">
                HANDCRAFTED WITH LOVE · MADE FRESH EVERY DAY
              </div>

              <div className="side-info">01 — 05 / PIZZA COLLECTION</div>
              <div className="side-info right">TASTE THE DIFFERENCE</div>

              <button className="mobile-order" onClick={() => scrollToSection("menu")}>
                EXPLORE OUR PIZZAS ↗
              </button>

              <div className="slide-count">
                {pizzaSlides.map((slide, index) => (
                  <button
                    key={slide.name}
                    className={`slide-dot ${active === index ? "active" : ""}`}
                    onClick={() => setActive(index)}
                    aria-label={`Show ${slide.name}`}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        <section className="content-section" id="menu">
          <h2>Our <span>Pizza Menu</span></h2>

          <p>
            Discover our freshly prepared pizzas, made with delicious
            ingredients and rich flavours.
          </p>

          <div className="menu-cards">
            {menuPizzas.map((pizza) => (
              <article className="menu-card" key={pizza.name}>
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  loading="lazy"
                  onError={handleImageError}
                />

                <h3>{pizza.name}</h3>
                <p>{pizza.subtitle}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-container">
            <img
              className="about-image"
              src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1000&q=90"
              alt="Freshly prepared pizza"
              loading="lazy"
              onError={handleImageError}
            />

            <div className="about-text">
              <div className="about-small">OUR STORY</div>

              <h2>
                About <span>Pizza Palace</span>
              </h2>

              <p>
                Welcome to Pizza Palace, where every pizza is made with
                passion, freshness and love. We believe great food brings
                people together and creates beautiful memories.
              </p>

              <p>
                From our crispy golden crust to our rich cheese and fresh
                toppings, every slice is carefully prepared to give you
                a delicious experience.
              </p>

              <button className="about-btn" onClick={() => scrollToSection("menu")}>
                EXPLORE OUR MENU ↗
              </button>
            </div>
          </div>
        </section>

        <section className="content-section" id="contact">
          <h2>Contact <span>Us</span></h2>

          <div className="contact-info">
            <p><strong>Location:</strong> Tamil Nadu, India</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Email:</strong> hello@pizzapalace.com</p>
            <p><strong>Opening Hours:</strong> 10:00 AM - 10:00 PM</p>
          </div>
        </section>

        <footer className="footer">
          © 2026 Pizza Palace. All Rights Reserved.
        </footer>
      </main>
    </>
  );
}

export default App;