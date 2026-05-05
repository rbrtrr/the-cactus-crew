"use client";

import { useEffect, useMemo, useState } from "react";
import { Inter, Sora } from "next/font/google";
import styles from "./page.module.css";

const navFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nav",
});

const displayFont = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const INSTAGRAM_LINK = "https://www.instagram.com/the.cactuss.crew/";
const WHATSAPP_LINK =
  "https://wa.me/526865969861?text=Hola%20The%20Cactus%20Crew%2C%20quiero%20hacer%20un%20pedido";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=The%20Cactus%20Crew%20Mexicali";
const MAP_EMBED =
  "https://www.google.com/maps?q=The%20Cactus%20Crew%20Mexicali&output=embed";

const bowls = [
  {
    name: "Cactus Bowl",
    tag: "Fresh signature",
    text: "Base fresca, proteína, toppings coloridos y salsas con mucho sabor.",
    price: "$189",
  },
  {
    name: "Taco Bowl",
    tag: "Crew favorite",
    text: "Inspiración mexicana con arroz, frijol, maíz, guacamole y proteína.",
    price: "$179",
  },
  {
    name: "Teriyaki Bowl",
    tag: "Sweet & savory",
    text: "Una mezcla ligera con veggies, proteína y toque teriyaki.",
    price: "$185",
  },
];

const values = [
  "Healthy bowls",
  "Fresh toppings",
  "Fast pickup",
  "Colorful food",
  "Mexicali flavor",
  "Made to order",
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBowl, setActiveBowl] = useState(0);

  const floatingItems = useMemo(
    () => ["AVOCADO", "RICE", "CORN", "SALSA", "GREENS", "PROTEIN"],
    []
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveBowl((current) => (current === bowls.length - 1 ? 0 : current + 1));
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.isVisible);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    const elements = document.querySelectorAll("[data-reveal]");
    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <main className={`${styles.page} ${navFont.variable} ${displayFont.variable}`}>
      <header className={styles.header}>
        <a href="#inicio" className={styles.logo} onClick={closeMenu}>
        <img
            src="/logo-cactus-crew.png"
            alt="The Cactus Crew"
            className={styles.logoImage}
        />
        </a>
        <button
          type="button"
          className={`${styles.mobileMenuButton} ${
            mobileMenuOpen ? styles.mobileMenuButtonOpen : ""
          }`}
          onClick={() => setMobileMenuOpen((current) => !current)}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`${styles.headerRight} ${
            mobileMenuOpen ? styles.headerRightOpen : ""
          }`}
        >
          <nav className={styles.nav}>
            <a href="#menu" onClick={closeMenu}>
              Menú
            </a>
            <a href="#experiencia" onClick={closeMenu}>
              Experiencia
            </a>
            <a href="#ubicacion" onClick={closeMenu}>
              Ubicación
            </a>
            <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </nav>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className={styles.orderBtn}
            onClick={closeMenu}
          >
            Ordenar
          </a>
        </div>
      </header>

      <section id="inicio" className={styles.hero}>
        <div className={styles.heroNoise} />

        <div className={styles.heroContent}>
          <p className={`${styles.kicker} ${styles.loadFade}`}>Healthy bowls · Mexicali</p>

          <h1 className={`${styles.heroTitle} ${styles.loadFade} ${styles.delay1}`}>
            Fresh bowls
            <span>with desert energy.</span>
          </h1>

          <p className={`${styles.heroText} ${styles.loadFade} ${styles.delay2}`}>
            Bowls frescos, coloridos y hechos para antojos reales. Una experiencia
            rápida, limpia y visualmente fuerte para comer bien sin hacerlo aburrido.
          </p>

          <div className={`${styles.heroActions} ${styles.loadFade} ${styles.delay3}`}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className={styles.primaryBtn}>
              Pedir por WhatsApp
            </a>

            <a href="#menu" className={styles.secondaryBtn}>
              Ver bowls
            </a>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.bowlOrb}>
            <div className={styles.bowlTop}>
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className={styles.bowlBase} />
          </div>

          {floatingItems.map((item, index) => (
            <span key={item} className={`${styles.floatTag} ${styles[`float${index + 1}`]}`}>
              {item}
            </span>
          ))}
        </div>

        <div className={styles.heroBottom}>
          <span>Fresh</span>
          <span>Colorful</span>
          <span>Made to order</span>
        </div>
      </section>

      <section className={styles.marqueeSection}>
        <div className={styles.marqueeTrack}>
          {[...values, ...values].map((value, index) => (
            <span key={`${value}-${index}`}>{value}</span>
          ))}
        </div>
      </section>

      <section id="menu" className={styles.menuSection}>
        <div className={styles.sectionHeader}>
          <span className={`${styles.kickerDark} ${styles.revealText}`} data-reveal>
            Menu preview
          </span>

          <h2 className={styles.revealText} data-reveal>
            Bowls que se ven bien, saben fresco y se sienten completos.
          </h2>

          <p className={styles.revealText} data-reveal>
            Dejar estos cards como demo y después cambiar nombres, precios y fotos reales.
            La página ya se siente completa solo falta todo lo que es material visual final.
          </p>
        </div>

        <div className={styles.bowlGrid}>
          {bowls.map((bowl, index) => (
            <article
              key={bowl.name}
              className={`${styles.bowlCard} ${
                activeBowl === index ? styles.bowlCardActive : ""
              }`}
              onMouseEnter={() => setActiveBowl(index)}
            >
              <div className={styles.cardImagePlaceholder}>
                <div className={styles.miniBowl}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className={styles.cardContent}>
                <span>{bowl.tag}</span>
                <h3>{bowl.name}</h3>
                <p>{bowl.text}</p>

                <div className={styles.cardFooter}>
                  <strong>{bowl.price}</strong>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                    Pedir
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experiencia" className={styles.splitSection}>
        <div className={styles.splitVisual}>
          <div className={styles.posterCard}>
            <span>01</span>
            <h3>Cactus Crew Bowl System</h3>
            <p>Base + proteína + toppings + salsa + crunch.</p>
          </div>

          <div className={styles.posterCircle}>FRESH</div>
        </div>

        <div className={styles.splitCopy}>
          <span className={`${styles.kickerDark} ${styles.revealText}`} data-reveal>
            Brand experience
          </span>

          <h2 className={styles.revealText} data-reveal>
            Una estética fresca, desértica y moderna.
          </h2>

          <p className={styles.revealText} data-reveal>
            La idea visual mezcla tonos verdes de cactus, crema cálido, naranja quemado
            y negro suave. Se siente saludable, juvenil y con suficiente personalidad
            para destacar.
          </p>

          <div className={styles.processList}>
            <div className={styles.revealText} data-reveal>
              <strong>01</strong>
              <span>Elige tu base</span>
            </div>

            <div className={styles.revealText} data-reveal>
              <strong>02</strong>
              <span>Agrega proteína</span>
            </div>

            <div className={styles.revealText} data-reveal>
              <strong>03</strong>
              <span>Termina con toppings</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.quoteSection}>
        <div className={styles.quoteWrap}>
          <p className={`${styles.quoteText} ${styles.revealText}`} data-reveal>
            “TEXTO RECREATIVO TEXTO RECREATIVO TEXTO RECREATIVO TEXTO RECREATIVO 
            TEXTO RECREATIVO ”
          </p>

          <span className={`${styles.quoteSource} ${styles.revealText}`} data-reveal>
            — THE CACTUS CREW
          </span>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <article>
          <span>01</span>
          <h3>Food shots</h3>
          <p>Espacio para fotos de bowls, close-ups y toppings.</p>
        </article>

        <article>
          <span>02</span>
          <h3>Behind the bowl</h3>
          <p>Espacio para proceso, cocina, ingredientes y equipo.</p>
        </article>

        <article>
          <span>03</span>
          <h3>Social proof</h3>
          <p>Espacio para reviews, stories y contenido de clientes.</p>
        </article>
      </section>

      <section id="ubicacion" className={styles.locationSection}>
        <div className={styles.mapCard}>
          <iframe
            title="The Cactus Crew ubicación"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className={styles.locationCopy}>
          <span className={`${styles.kickerDark} ${styles.revealText}`} data-reveal>
            Visit us
          </span>

          <h2 className={styles.revealText} data-reveal>
            Ordena, recoge o cae por tu bowl.
          </h2>

          <p className={styles.revealText} data-reveal>
            The Cactus Crew · Mexicali, B.C.  
            <br />
            Lunes a sábado · 11:00 AM — 8:00 PM
          </p>

          <div className={styles.locationActions}>
            <a href={MAP_LINK} target="_blank" rel="noreferrer" className={styles.primaryBtn}>
              Abrir Maps
            </a>

            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className={styles.secondaryBtnDark}>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
        <span className={styles.footerLogoCircle}>
            <img
            src="/logo-cactus-crew.png"
            alt="The Cactus Crew"
            className={styles.footerLogoIcon}
            />
        </span>

        <strong>THE CACTUS CREW</strong>
        </div>
        <div className={styles.footerColumn}>
          <h4>Navegación</h4>
          <a href="#inicio">Inicio</a>
          <a href="#menu">Menú</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#ubicacion">Ubicación</a>
        </div>

        <div className={styles.footerColumn}>
          <h4>Contacto</h4>
          <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            (686) 596 9861
          </a>
          <p>Healthy bowls · Mexicali</p>
        </div>
      </footer>
    </main>
  );
}
