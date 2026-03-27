/*
 * DESIGN: Tennessee Cabin Warmth
 * Colors: Dark Brown #3d3428 (oklch 0.26), Gold #a08c5b (oklch 0.60), Cream #faf8f4
 * Fonts: Playfair Display (headings), Lora (body, 18px min)
 * ADA: skip link, ARIA labels, focus rings, semantic HTML, min 44px touch targets
 */

import { useState, useEffect, useRef } from "react";
import { menuCategories, hours } from "@/lib/menuData";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fnlogo-removebg_1bd9059b.png";
// Real business photos — warm-graded
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-seating-with-person_94997def.png";
const INTERIOR_MENU_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-interior-menu_969be107.jpg";
const INTERIOR_SOUR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-interior-sour_4b15b9ec.jpg";
const INTERIOR_MERCH_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-interior-merch_12ac45f8.jpg";
const SPRING_MENU_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-spring-menu_53289b1b.jpg";
const STOREFRONT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-seating-enhanced_667c53e9.jpg";
const DRINKS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-interior-menu_969be107.jpg";
const SHAKES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/93694548/o6EweUK9sDth8wvgG4wGjw/fn-interior-sour_4b15b9ec.jpg";
const ORDER_URL = "https://foothills-nutrition-maryville.cloveronline.com/menu/all";
const FACEBOOK_URL = "https://www.facebook.com/p/Foothills-Nutrition-61569730843122/";
const INSTAGRAM_URL = "https://www.instagram.com/foothillsnutrition/";
const TIKTOK_URL = "https://www.tiktok.com/@foothillsnutritiontn";

// Scroll reveal hook
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function RevealDiv({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

// Pine tree SVG divider
function PineDivider({ inverted = false }: { inverted?: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        padding: "0.5rem 0",
        transform: inverted ? "scaleX(-1)" : undefined,
      }}
    >
      <div style={{ flex: 1, height: "1px", background: "oklch(0.60 0.07 75 / 0.4)" }} />
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M16 2L22 12H18L24 22H19L22 28H10L13 22H8L14 12H10L16 2Z" fill="oklch(0.60 0.07 75)" />
      </svg>
      <div style={{ flex: 1, height: "1px", background: "oklch(0.60 0.07 75 / 0.4)" }} />
    </div>
  );
}

// Navigation
function Navbar({ onOrderClick }: { onOrderClick: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Drinks", href: "#drinks" },
    { label: "Menu", href: "#menu" },
    { label: "About Us", href: "#about" },
    { label: "Hours & Location", href: "#location" },
  ];

  return (
    <>
      {/* Logo overflows above the header — needs overflow:visible on header */}
      <header
        role="banner"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "white",
          boxShadow: scrolled ? "0 2px 16px oklch(0.26 0.025 55 / 0.12)" : "0 1px 0 oklch(0.88 0.02 75)",
          transition: "box-shadow 0.3s ease",
          overflow: "visible",
        }}
      >
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 1rem", overflow: "visible" }}>
          {/* Logo — overflows header when not scrolled, shrinks on scroll */}
          <a
            href="#home"
            aria-label="Foothills Nutrition — Go to homepage"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              flexShrink: 0,
              /* Push logo upward so it overflows the header */
              marginTop: scrolled ? "0" : "-28px",
              transition: "margin-top 0.4s cubic-bezier(0.4,0,0.2,1)",
              zIndex: 101,
              position: "relative",
            }}
          >
            <img
              src={LOGO_URL}
              alt="Foothills Nutrition logo"
              style={{
                height: scrolled ? "64px" : "120px",
                width: scrolled ? "64px" : "120px",
                objectFit: "contain",
                transition: "height 0.4s cubic-bezier(0.4,0,0.2,1), width 0.4s cubic-bezier(0.4,0,0.2,1)",
                filter: "drop-shadow(0 2px 8px oklch(0.26 0.025 55 / 0.18))",
              }}
            />
          </a>

          {/* Desktop Nav */}
          <nav role="navigation" aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <div style={{ display: "flex", gap: "0.25rem" }} className="hidden-mobile">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold hidden-mobile"
              style={{ padding: "0.625rem 1.25rem", fontSize: "0.95rem" }}
              aria-label="Order online at Foothills Nutrition (opens in new tab)"
            >
              Order Online
            </a>
            {/* Mobile hamburger */}
            <button
              className="show-mobile"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open navigation menu"
              style={{
                background: "none",
                border: "2px solid oklch(0.26 0.025 55)",
                borderRadius: "4px",
                padding: "0.5rem",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                minWidth: "44px",
                minHeight: "44px",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ display: "block", width: "22px", height: "2px", background: "oklch(0.26 0.025 55)" }} />
              <span style={{ display: "block", width: "22px", height: "2px", background: "oklch(0.26 0.025 55)" }} />
              <span style={{ display: "block", width: "22px", height: "2px", background: "oklch(0.26 0.025 55)" }} />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu */}
      <nav
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <img src={LOGO_URL} alt="Foothills Nutrition" style={{ height: "56px", width: "56px", objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            style={{
              background: "none",
              border: "2px solid oklch(0.98 0.01 80 / 0.5)",
              borderRadius: "4px",
              color: "white",
              padding: "0.5rem",
              cursor: "pointer",
              fontSize: "1.25rem",
              minWidth: "44px",
              minHeight: "44px",
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "1rem" }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 0",
                borderBottom: "1px solid oklch(0.98 0.01 80 / 0.15)",
                display: "block",
                minHeight: "44px",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{ marginTop: "1rem", justifyContent: "center" }}
          onClick={() => setMenuOpen(false)}
          aria-label="Order online (opens in new tab)"
        >
          Order Online
        </a>
        <div style={{ marginTop: "auto", paddingTop: "2rem" }}>
          <p style={{ color: "oklch(0.98 0.01 80 / 0.7)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
            536 East Broadway Ave.<br />Maryville, TN 37804
          </p>
          <a href="tel:+18652401026" style={{ color: "oklch(0.60 0.07 75)", fontWeight: 600, textDecoration: "none", fontSize: "1rem" }}>
            (865) 240-1026
          </a>
        </div>
      </nav>

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Welcome to Foothills Nutrition"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "60% center",
        }}
      />
      {/* Overlay — light enough to see image, dark enough for text contrast */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(105deg, oklch(0.98 0.01 80 / 0.92) 0%, oklch(0.97 0.01 80 / 0.82) 45%, oklch(1 0 0 / 0.30) 100%)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "160px", paddingBottom: "80px" }}>
        <div style={{ maxWidth: "680px" }}>
          {/* Badge */}
          <div
            className="animate-fade-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "oklch(0.60 0.07 75 / 0.12)",
              border: "1px solid oklch(0.60 0.07 75 / 0.4)",
              borderRadius: "9999px",
              padding: "0.375rem 1rem",
              marginBottom: "1.5rem",
              color: "oklch(0.45 0.07 75)",
              fontSize: "0.9rem",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
            }}
          >
            <span aria-hidden="true">🌲</span>
            Downtown Maryville, Tennessee
          </div>

          {/* Heading */}
          <h1
            className="animate-fade-up animate-delay-100"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              lineHeight: 1.1,
              color: "oklch(0.26 0.025 55)",
              marginBottom: "1.25rem",
            }}
          >
            Fuel Your Day<br />
            <span style={{ color: "oklch(0.60 0.07 75)" }}>the Foothills Way</span>
          </h1>

          {/* Subheading */}
          <p
            className="animate-fade-up animate-delay-200"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "1.2rem",
              lineHeight: 1.7,
              color: "oklch(0.35 0.025 55)",
              marginBottom: "2rem",
              maxWidth: "520px",
            }}
          >
            Serving loaded teas, meal replacement shakes, and specialty drinks crafted with care in the heart of Downtown Maryville. Healthy never tasted so good.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-fade-up animate-delay-300"
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a
              href="#menu"
              className="btn-gold"
              aria-label="View our full drink menu"
            >
              View Our Menu
            </a>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark"
              aria-label="Order online (opens in new tab)"
            >
              Order Online
            </a>
          </div>

          {/* Quick stats */}
          <div
            className="animate-fade-up animate-delay-400"
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "3rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { value: "30+", label: "Loaded Tea Flavors" },
              { value: "11+", label: "Specialty Teas" },
              { value: "12+", label: "Boost Drinks" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.75rem", color: "oklch(0.60 0.07 75)" }}>
                  {stat.value}
                </div>
                <div style={{ fontFamily: "'Lora', serif", fontSize: "0.9rem", color: "oklch(0.45 0.025 55)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// About / Welcome Section
function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{ padding: "5rem 0", background: "white" }}
    >
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>
          {/* Image */}
          <RevealDiv>
            <div style={{ position: "relative" }}>
              <img
                src={STOREFRONT_IMG}
                alt="Cozy seating area inside Foothills Nutrition with high-top tables and large windows"
                style={{
                  width: "100%",
                  height: "420px",
                  objectFit: "cover",
                  borderRadius: "0.5rem",
                  boxShadow: "0 12px 40px oklch(0.26 0.025 55 / 0.15)",
                }}
              />
              {/* Decorative corner accent */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-12px",
                  left: "-12px",
                  width: "80px",
                  height: "80px",
                  border: "3px solid oklch(0.60 0.07 75)",
                  borderRadius: "4px",
                  pointerEvents: "none",
                }}
              />
            </div>
          </RevealDiv>

          {/* Text */}
          <RevealDiv delay={150}>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "oklch(0.60 0.07 75)", fontSize: "0.95rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                Our Story
              </p>
              <h2
                id="about-heading"
                className="section-title"
                style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", marginBottom: "1.5rem" }}
              >
                A Little Spot with a Whole Lot of Heart
              </h2>
              <PineDivider />
              <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ fontFamily: "'Lora', serif", fontSize: "1.05rem", color: "oklch(0.35 0.025 55)", lineHeight: 1.8 }}>
                  Nestled in the heart of Downtown Maryville, Foothills Nutrition is your go-to spot for delicious, health-conscious drinks that keep you energized and feeling your best.
                </p>
                <p style={{ fontFamily: "'Lora', serif", fontSize: "1.05rem", color: "oklch(0.35 0.025 55)", lineHeight: 1.8 }}>
                  From vibrant loaded teas bursting with flavor to creamy meal replacement shakes and immunity-boosting drinks, everything we make is crafted with quality ingredients and a whole lot of Southern hospitality.
                </p>
                <p style={{ fontFamily: "'Lora', serif", fontSize: "1.05rem", color: "oklch(0.35 0.025 55)", lineHeight: 1.8 }}>
                  Whether you're fueling up before a workout, replacing a meal on the go, or just treating yourself to something refreshing — we've got you covered. Stop by and get your daily dose of happy!
                </p>
              </div>
              <div style={{ marginTop: "2rem" }}>
                <a href="#location" className="btn-gold">
                  Find Us
                </a>
              </div>
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  );
}

// Drinks Overview Section
function DrinksSection() {
  const categories = [
    {
      title: "Loaded Teas",
      price: "From $8",
      description: "200mg caffeine, zero sugar, thermogenic fat burner with vitamins B6 & B12. Over 30 flavors to choose from!",
      icon: "🍵",
      img: INTERIOR_MENU_IMG,
      imgAlt: "Foothills Nutrition interior showing the full menu board on the wood-paneled wall",
      highlight: "Most Popular",
    },
    {
      title: "Specialty Teas",
      price: "From $9",
      description: "115mg caffeine, 17g whey protein, 100 calories. Perfect post-workout with collagen & biotin for hair, skin & nails.",
      icon: "✨",
      img: null,
      imgAlt: null,
      highlight: "High Protein",
    },
    {
      title: "Meal Replacement Shakes",
      price: "From $9",
      description: "Dairy free, 24–27g plant-based protein, low sugar & low carb. A delicious, nutritious meal in a cup.",
      icon: "🥤",
      img: INTERIOR_SOUR_IMG,
      imgAlt: "Foothills Nutrition interior with sour menu board and merchandise display",
      highlight: "Dairy Free",
    },
    {
      title: "Boost Drinks",
      price: "From $9",
      description: "Zero caffeine, zero sugar. Packed with Zinc, Echinacea & Vitamin C. Great for immunity & gut health.",
      icon: "⚡",
      img: null,
      imgAlt: null,
      highlight: "Caffeine Free",
    },
  ];

  return (
    <section
      id="drinks"
      aria-labelledby="drinks-heading"
      className="cream-band"
      style={{ padding: "5rem 0" }}
    >
      <div className="container">
        <RevealDiv>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "oklch(0.60 0.07 75)", fontSize: "0.95rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              What We Serve
            </p>
            <h2
              id="drinks-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                color: "oklch(0.26 0.025 55)",
                marginBottom: "1rem",
              }}
            >
              Something for Everyone
            </h2>
            <p style={{ fontFamily: "'Lora', serif", fontSize: "1.1rem", color: "oklch(0.45 0.025 55)", maxWidth: "560px", margin: "0 auto" }}>
              Healthy, delicious, and made to order. Every drink is crafted with quality ingredients and a smile.
            </p>
          </div>
        </RevealDiv>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {categories.map((cat, i) => (
            <RevealDiv key={cat.title} delay={i * 100}>
              <article
                className="drink-card"
                style={{ overflow: "hidden", height: "100%" }}
                aria-label={`${cat.title} — ${cat.highlight}`}
              >
                {cat.img && (
                  <div style={{ height: "200px", overflow: "hidden" }}>
                    <img
                      src={cat.img}
                      alt={cat.imgAlt || cat.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </div>
                )}
                {!cat.img && (
                  <div
                    aria-hidden="true"
                    style={{
                      height: "120px",
                      background: "linear-gradient(135deg, oklch(0.26 0.025 55) 0%, oklch(0.35 0.025 55) 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "3rem",
                    }}
                  >
                    {cat.icon}
                  </div>
                )}
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem", color: "oklch(0.26 0.025 55)" }}>
                      {cat.title}
                    </h3>
                    <span
                      style={{
                        background: "oklch(0.60 0.07 75 / 0.12)",
                        color: "oklch(0.45 0.07 75)",
                        fontSize: "0.75rem",
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                        padding: "0.2rem 0.6rem",
                        borderRadius: "9999px",
                        whiteSpace: "nowrap",
                        border: "1px solid oklch(0.60 0.07 75 / 0.3)",
                      }}
                    >
                      {cat.highlight}
                    </span>
                  </div>
                  <p style={{ fontFamily: "'Lora', serif", fontSize: "0.95rem", color: "oklch(0.45 0.025 55)", lineHeight: 1.7, marginBottom: "1rem" }}>
                    {cat.description}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="price-badge">{cat.price}</span>
                    <a
                      href="#menu"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        color: "oklch(0.60 0.07 75)",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}
                      aria-label={`See all ${cat.title} on the menu`}
                    >
                      See Menu →
                    </a>
                  </div>
                </div>
              </article>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

// Full Menu Section
function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("loaded-teas");
  const [searchQuery, setSearchQuery] = useState("");

  const currentCategory = menuCategories.find((c) => c.id === activeCategory)!;
  const filteredItems = currentCategory.items.filter((item) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      (item.flavors && item.flavors.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q))
    );
  });

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      style={{ padding: "5rem 0", background: "white" }}
    >
      <div className="container">
        <RevealDiv>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "oklch(0.60 0.07 75)", fontSize: "0.95rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Full Menu
            </p>
            <h2
              id="menu-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                color: "oklch(0.26 0.025 55)",
                marginBottom: "1rem",
              }}
            >
              Our Drink Menu
            </h2>
            <p style={{ fontFamily: "'Lora', serif", fontSize: "1.05rem", color: "oklch(0.45 0.025 55)", maxWidth: "520px", margin: "0 auto 1.5rem" }}>
              Browse all our drinks and find your new favorite. Order online or stop in — we'd love to see you!
            </p>
            {/* Search */}
            <div style={{ maxWidth: "400px", margin: "0 auto" }}>
              <label htmlFor="menu-search" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0,0,0,0)" }}>
                Search menu items
              </label>
              <input
                id="menu-search"
                type="search"
                placeholder="Search drinks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search menu items"
                style={{
                  width: "100%",
                  padding: "0.75rem 1.25rem",
                  border: "2px solid oklch(0.88 0.02 75)",
                  borderRadius: "9999px",
                  fontFamily: "'Lora', serif",
                  fontSize: "1rem",
                  color: "oklch(0.26 0.025 55)",
                  outline: "none",
                  transition: "border-color 0.2s",
                  background: "white",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "oklch(0.60 0.07 75)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "oklch(0.88 0.02 75)")}
              />
            </div>
          </div>
        </RevealDiv>

        {/* Category Tabs */}
        <RevealDiv delay={100}>
          <div
            role="tablist"
            aria-label="Menu categories"
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: "2.5rem",
            }}
          >
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                aria-controls={`tabpanel-${cat.id}`}
                id={`tab-${cat.id}`}
                className={`category-pill ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => { setActiveCategory(cat.id); setSearchQuery(""); }}
              >
                <span aria-hidden="true" style={{ marginRight: "0.35rem" }}>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </RevealDiv>

        {/* Category description */}
        <RevealDiv delay={150}>
          <div
            style={{
              background: "oklch(0.98 0.01 80)",
              border: "1px solid oklch(0.88 0.02 75)",
              borderLeft: "4px solid oklch(0.60 0.07 75)",
              borderRadius: "0.5rem",
              padding: "1rem 1.5rem",
              marginBottom: "2rem",
            }}
            role="note"
            aria-label={`About ${currentCategory.label}`}
          >
            <p style={{ fontFamily: "'Lora', serif", fontSize: "0.95rem", color: "oklch(0.35 0.025 55)", margin: 0 }}>
              <strong style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.26 0.025 55)" }}>{currentCategory.icon} {currentCategory.label}:</strong>{" "}
              {currentCategory.description}
            </p>
          </div>
        </RevealDiv>

        {/* Menu Items Grid */}
        <div
          id={`tabpanel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
        >
          {filteredItems.length === 0 ? (
            <p style={{ textAlign: "center", fontFamily: "'Lora', serif", color: "oklch(0.45 0.025 55)", padding: "3rem 0" }}>
              No items found for "{searchQuery}". Try a different search.
            </p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
              {filteredItems.map((item, i) => (
                <article
                  key={item.name}
                  className="drink-card"
                  style={{ padding: "1.25rem" }}
                  aria-label={`${item.name}, ${item.price}`}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", color: "oklch(0.26 0.025 55)", flex: 1, paddingRight: "0.5rem" }}>
                      {item.name}
                    </h3>
                    <span className="price-badge" style={{ whiteSpace: "nowrap" }}>{item.price}</span>
                  </div>
                  {item.flavors && (
                    <p style={{ fontFamily: "'Lora', serif", fontSize: "0.9rem", color: "oklch(0.55 0.025 55)", fontStyle: "italic", marginBottom: "0.25rem" }}>
                      {item.flavors}
                    </p>
                  )}
                  {item.description && (
                    <p style={{ fontFamily: "'Lora', serif", fontSize: "0.9rem", color: "oklch(0.45 0.025 55)", lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Order CTA */}
        <RevealDiv delay={200}>
          <div style={{ textAlign: "center", marginTop: "3rem", padding: "2.5rem", background: "oklch(0.98 0.01 80)", borderRadius: "0.75rem", border: "1px solid oklch(0.88 0.02 75)" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.26 0.025 55)", marginBottom: "0.5rem" }}>
              Ready to order?
            </p>
            <p style={{ fontFamily: "'Lora', serif", fontSize: "1rem", color: "oklch(0.45 0.025 55)", marginBottom: "1.5rem" }}>
              Order online for pickup, or stop by and we'll make it fresh for you!
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                aria-label="Order online at Foothills Nutrition (opens in new tab)"
              >
                Order Online
              </a>
              <a href="tel:+18652401026" className="btn-outline-dark" aria-label="Call us at (865) 240-1026">
                Call Us: (865) 240-1026
              </a>
            </div>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}

// Wood Band CTA
function WoodCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="wood-band"
      style={{ padding: "5rem 0", textAlign: "center" }}
    >
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <RevealDiv>
          <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "oklch(0.60 0.07 75)", fontSize: "0.95rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Have You Gotten Your Daily Dose of Happy?
          </p>
          <h2
            id="cta-heading"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              color: "white",
              marginBottom: "1.25rem",
            }}
          >
            Stop By & Grab a Tea!
          </h2>
          <p style={{ fontFamily: "'Lora', serif", fontSize: "1.1rem", color: "oklch(0.85 0.01 80)", maxWidth: "520px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
            It's not JUST for loaded teas — but mostly. Come in, say hi, and let us make something delicious for you. We're here Monday through Sunday!
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#location" className="btn-gold" aria-label="See our hours and location">
              See Our Hours
            </a>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
              aria-label="Order online (opens in new tab)"
            >
              Order Ahead Online
            </a>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}

// Hours & Location Section
function LocationSection() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="cream-band"
      style={{ padding: "5rem 0" }}
    >
      <div className="container">
        <RevealDiv>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "oklch(0.60 0.07 75)", fontSize: "0.95rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Come Visit Us
            </p>
            <h2
              id="location-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                color: "oklch(0.26 0.025 55)",
              }}
            >
              Hours & Location
            </h2>
          </div>
        </RevealDiv>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
          {/* Hours */}
          <RevealDiv>
            <div style={{ background: "white", borderRadius: "0.75rem", padding: "2rem", boxShadow: "0 4px 20px oklch(0.26 0.025 55 / 0.08)", border: "1px solid oklch(0.88 0.02 75)" }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.26 0.025 55)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span aria-hidden="true">🕐</span> Store Hours
              </h3>
              <dl>
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="hours-row"
                    style={{
                      background: h.day === today ? "oklch(0.60 0.07 75 / 0.08)" : undefined,
                      padding: h.day === today ? "0.5rem 0.75rem" : "0.5rem 0",
                      borderRadius: h.day === today ? "0.375rem" : undefined,
                      margin: h.day === today ? "0 -0.75rem" : undefined,
                    }}
                  >
                    <dt className="hours-day" style={{ color: h.day === today ? "oklch(0.60 0.07 75)" : undefined }}>
                      {h.day}
                      {h.day === today && (
                        <span
                          style={{
                            marginLeft: "0.5rem",
                            fontSize: "0.7rem",
                            background: "oklch(0.60 0.07 75)",
                            color: "white",
                            padding: "0.1rem 0.4rem",
                            borderRadius: "9999px",
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 700,
                          }}
                          aria-label="Today"
                        >
                          Today
                        </span>
                      )}
                    </dt>
                    <dd className="hours-time">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </RevealDiv>

          {/* Address & Contact */}
          <RevealDiv delay={150}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {/* Address card */}
              <div style={{ background: "white", borderRadius: "0.75rem", padding: "2rem", boxShadow: "0 4px 20px oklch(0.26 0.025 55 / 0.08)", border: "1px solid oklch(0.88 0.02 75)" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.26 0.025 55)", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span aria-hidden="true">📍</span> Find Us
                </h3>
                <address style={{ fontStyle: "normal" }}>
                  <p style={{ fontFamily: "'Lora', serif", fontSize: "1.05rem", color: "oklch(0.35 0.025 55)", lineHeight: 1.8 }}>
                    <strong style={{ color: "oklch(0.26 0.025 55)", fontFamily: "'Playfair Display', serif" }}>Foothills Nutrition</strong><br />
                    536 East Broadway Ave.<br />
                    Maryville, TN 37804
                  </p>
                </address>
                <a
                  href="https://maps.google.com/?q=536+East+Broadway+Ave+Maryville+TN+37804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  style={{ marginTop: "1rem", fontSize: "0.9rem", padding: "0.625rem 1.25rem" }}
                  aria-label="Get directions to Foothills Nutrition on Google Maps (opens in new tab)"
                >
                  Get Directions
                </a>
              </div>

              {/* Phone & Email */}
              <div style={{ background: "white", borderRadius: "0.75rem", padding: "2rem", boxShadow: "0 4px 20px oklch(0.26 0.025 55 / 0.08)", border: "1px solid oklch(0.88 0.02 75)" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.26 0.025 55)", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span aria-hidden="true">📞</span> Contact Us
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <a
                    href="tel:+18652401026"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: "1.25rem",
                      color: "oklch(0.60 0.07 75)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                    aria-label="Call Foothills Nutrition at (865) 240-1026"
                  >
                    (865) 240-1026
                  </a>
                  <a
                    href="mailto:Thefoothillsnutrition@gmail.com"
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: "1rem",
                      color: "oklch(0.45 0.025 55)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                    aria-label="Email Foothills Nutrition"
                  >
                    Thefoothillsnutrition@gmail.com
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div style={{ background: "white", borderRadius: "0.75rem", padding: "2rem", boxShadow: "0 4px 20px oklch(0.26 0.025 55 / 0.08)", border: "1px solid oklch(0.88 0.02 75)" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.26 0.025 55)", marginBottom: "1rem" }}>
                  Follow Along
                </h3>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: "oklch(0.26 0.025 55)",
                      textDecoration: "none",
                      padding: "0.5rem 1rem",
                      border: "2px solid oklch(0.88 0.02 75)",
                      borderRadius: "0.375rem",
                      transition: "all 0.2s",
                      minHeight: "44px",
                    }}
                    aria-label="Follow Foothills Nutrition on Facebook (opens in new tab)"
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "oklch(0.60 0.07 75)"; e.currentTarget.style.color = "oklch(0.60 0.07 75)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "oklch(0.88 0.02 75)"; e.currentTarget.style.color = "oklch(0.26 0.025 55)"; }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: "oklch(0.26 0.025 55)",
                      textDecoration: "none",
                      padding: "0.5rem 1rem",
                      border: "2px solid oklch(0.88 0.02 75)",
                      borderRadius: "0.375rem",
                      transition: "all 0.2s",
                      minHeight: "44px",
                    }}
                    aria-label="Follow Foothills Nutrition on Instagram (opens in new tab)"
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "oklch(0.60 0.07 75)"; e.currentTarget.style.color = "oklch(0.60 0.07 75)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "oklch(0.88 0.02 75)"; e.currentTarget.style.color = "oklch(0.26 0.025 55)"; }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    Instagram
                  </a>
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: "oklch(0.26 0.025 55)",
                      textDecoration: "none",
                      padding: "0.5rem 1rem",
                      border: "2px solid oklch(0.88 0.02 75)",
                      borderRadius: "0.375rem",
                      transition: "all 0.2s",
                      minHeight: "44px",
                    }}
                    aria-label="Follow Foothills Nutrition on TikTok (opens in new tab)"
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "oklch(0.60 0.07 75)"; e.currentTarget.style.color = "oklch(0.60 0.07 75)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "oklch(0.88 0.02 75)"; e.currentTarget.style.color = "oklch(0.26 0.025 55)"; }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/></svg>
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: "oklch(0.26 0.025 55)",
        color: "oklch(0.85 0.01 80)",
        padding: "3rem 0 1.5rem",
      }}
    >
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}>
          {/* Brand */}
          <div>
            <img
              src={LOGO_URL}
              alt="Foothills Nutrition"
              style={{ height: "88px", width: "88px", objectFit: "contain", marginBottom: "1rem", filter: "brightness(0) invert(1) drop-shadow(0 2px 6px oklch(0 0 0 / 0.3))" }}
            />
            <p style={{ fontFamily: "'Lora', serif", fontSize: "0.95rem", lineHeight: 1.7, color: "oklch(0.75 0.01 80)", maxWidth: "240px" }}>
              Healthy drinks crafted with care in Downtown Maryville, TN. Your daily dose of happy!
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation">
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem", color: "oklch(0.60 0.07 75)", marginBottom: "1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { label: "Home", href: "#home" },
                { label: "Our Drinks", href: "#drinks" },
                { label: "Full Menu", href: "#menu" },
                { label: "About Us", href: "#about" },
                { label: "Hours & Location", href: "#location" },
                { label: "Order Online", href: ORDER_URL, external: true },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: "0.95rem",
                      color: "oklch(0.75 0.01 80)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                      display: "inline-block",
                      minHeight: "32px",
                      lineHeight: "32px",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.60 0.07 75)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.75 0.01 80)")}
                    aria-label={link.external ? `${link.label} (opens in new tab)` : link.label}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem", color: "oklch(0.60 0.07 75)", marginBottom: "1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Contact
            </h3>
            <address style={{ fontStyle: "normal", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <p style={{ fontFamily: "'Lora', serif", fontSize: "0.95rem", color: "oklch(0.75 0.01 80)", lineHeight: 1.7 }}>
                536 East Broadway Ave.<br />
                Maryville, TN 37804
              </p>
              <a
                href="tel:+18652401026"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", color: "oklch(0.60 0.07 75)", textDecoration: "none" }}
                aria-label="Call Foothills Nutrition"
              >
                (865) 240-1026
              </a>
              <a
                href="mailto:Thefoothillsnutrition@gmail.com"
                style={{ fontFamily: "'Lora', serif", fontSize: "0.9rem", color: "oklch(0.65 0.01 80)", textDecoration: "none" }}
                aria-label="Email Foothills Nutrition"
              >
                Thefoothillsnutrition@gmail.com
              </a>
            </address>
          </div>

          {/* Hours Summary */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem", color: "oklch(0.60 0.07 75)", marginBottom: "1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Hours
            </h3>
            <dl style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              {hours.map((h) => (
                <div key={h.day} style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <dt style={{ fontFamily: "'Lora', serif", fontSize: "0.9rem", color: "oklch(0.75 0.01 80)", fontWeight: 600 }}>{h.day.slice(0, 3)}</dt>
                  <dd style={{ fontFamily: "'Lora', serif", fontSize: "0.9rem", color: "oklch(0.65 0.01 80)" }}>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid oklch(0.98 0.01 80 / 0.12)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p style={{ fontFamily: "'Lora', serif", fontSize: "0.85rem", color: "oklch(0.55 0.01 80)" }}>
            © {new Date().getFullYear()} Foothills Nutrition. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            {[
              { href: FACEBOOK_URL, label: "Facebook", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
              { href: INSTAGRAM_URL, label: "Instagram", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
              { href: TIKTOK_URL, label: "TikTok", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/></svg> },
            ].map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "oklch(0.55 0.01 80)",
                  transition: "color 0.2s",
                  display: "flex",
                  alignItems: "center",
                  minWidth: "32px",
                  minHeight: "32px",
                  justifyContent: "center",
                }}
                aria-label={`${social.label} (opens in new tab)`}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.60 0.07 75)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.55 0.01 80)")}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Photo Gallery Section
function PhotoGallery() {
  const photos = [
    { src: INTERIOR_MENU_IMG, alt: "Foothills Nutrition full menu board on warm wood-paneled wall with product display", caption: "Our Full Menu" },
    { src: INTERIOR_SOUR_IMG, alt: "Sour menu chalkboard and merchandise shelves inside Foothills Nutrition", caption: "Seasonal Specials" },
    { src: INTERIOR_MERCH_IMG, alt: "Local trucker hats and merchandise on rustic wood shelves at Foothills Nutrition", caption: "Local Gear & Gifts" },
    { src: SPRING_MENU_IMG, alt: "Spring menu chalkboard with seasonal drink names at Foothills Nutrition", caption: "Spring Menu" },
  ];

  return (
    <section
      aria-labelledby="gallery-heading"
      style={{ padding: "5rem 0", background: "oklch(1 0 0)" }}
    >
      <div className="container">
        <RevealDiv>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "oklch(0.60 0.07 75)", fontSize: "0.95rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Inside the Shop
            </p>
            <h2
              id="gallery-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                color: "oklch(0.26 0.025 55)",
                marginBottom: "0.75rem",
              }}
            >
              Come See Us in Maryville
            </h2>
            <PineDivider />
          </div>
        </RevealDiv>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
          role="list"
          aria-label="Photos of Foothills Nutrition interior"
        >
          {photos.map((photo, i) => (
            <RevealDiv key={photo.src} delay={i * 80}>
              <figure
                role="listitem"
                style={{
                  margin: 0,
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  boxShadow: "0 6px 24px oklch(0.26 0.025 55 / 0.10)",
                  border: "1px solid oklch(0.88 0.02 75)",
                  background: "oklch(0.97 0.01 80)",
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "240px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                <figcaption
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "oklch(0.45 0.025 55)",
                    padding: "0.75rem 1rem",
                    textAlign: "center",
                    letterSpacing: "0.03em",
                  }}
                >
                  {photo.caption}
                </figcaption>
              </figure>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* ADA: Skip to main content */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onOrderClick={() => {}} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <DrinksSection />
        <MenuSection />
        <WoodCTA />
        <PhotoGallery />
        <LocationSection />
      </main>

      <Footer />
    </>
  );
}
