"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, MessageCircle, MapPin, ChevronDown, ClipboardCheck, ArrowRight } from "lucide-react";
import { CLIENT } from "@/lib/client-data";
import { EASE_OUT_EXPO } from "@/lib/design-system";
import { trackEvent } from "@/lib/analytics";

// ─── Animation variants ──────────────────────────────────────────────────────

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.13, delayChildren: 0.15 },
  },
};

const itemFade = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_OUT_EXPO } },
};

// La opacidad no se ve (la línea sube dentro de un overflow-hidden), pero hace
// que la red de seguridad de globals.css ([style*="opacity:0"]) cubra el H1 si
// el JS no carga. Solo con transform, el H1 quedaba escondido sin JS.
const lineReveal = {
  hidden: { y: "125%", opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.75, ease: EASE_OUT_EXPO } },
};

const credentialSlide = {
  hidden: { opacity: 0, x: 24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: 1.1, ease: EASE_OUT_EXPO },
  },
};

const scrollHintAnim = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, delay: 1.5, ease: EASE_OUT_EXPO },
  },
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(true);

  // El video se reproduce SIEMPRE, también con prefers-reduced-motion: Windows lo
  // activa solo con "Efectos de animación" apagado (típico en PCs optimizadas para
  // rendimiento) y antes eso dejaba el hero congelado en el poster. Reduced-motion
  // apaga las animaciones de entrada (motionProps), no el contenido.
  // Si el navegador bloquea el autoplay, se reintenta en la primera interacción.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const retry = () => {
      el.play().catch(() => {});
      events.forEach((e) => window.removeEventListener(e, retry));
    };
    el.play().catch(() => {
      events.forEach((e) => window.addEventListener(e, retry, { once: true, passive: true }));
    });
    return () => events.forEach((e) => window.removeEventListener(e, retry));
  }, []);

  const motionProps = shouldReduce
    ? { initial: "show", animate: "show" }
    : { initial: "hidden", animate: "show" };

  return (
    <section
      id="inicio"
      aria-label="Sección principal"
      className="relative min-h-screen flex flex-col overflow-hidden"
      // Fallback background: solid wine in case video never loads
      style={{ backgroundColor: "#6C1D45" }}
    >
      {/* ── Video full-bleed background ─────────────────────────────────── */}
      {/* El video (1024×576) se limita al alto de la pantalla: la sección crece
          por el contenido y, estirado a toda su altura, se ampliaba ~1.9× y se
          veía cortado y borroso. Abajo se funde al vino de la sección. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-svh max-h-full overflow-hidden pointer-events-none"
      >
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          onCanPlay={() => setVideoLoaded(true)}
          // El doctor está en el tercio izquierdo del cuadro 16:9: anclamos ahí el
          // recorte para que en pantallas verticales no quede fuera de cuadro.
          className="absolute inset-0 h-full w-full object-cover object-[30%_center]"
          style={{
            opacity: videoLoaded ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, #6C1D45 100%)",
          }}
        />
      </div>

      {/* ── Multi-layer overlay for legibility ──────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(108,29,69,0.55) 0%, rgba(108,29,69,0.35) 35%, rgba(108,29,69,0.50) 65%, rgba(108,29,69,0.82) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 55%, rgba(30,5,18,0.28) 0%, transparent 70%)",
        }}
      />

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col min-h-screen px-4 sm:px-6 lg:px-8">

        {/* Spacer for fixed Navbar (h-16 + top-10 = ~96px) */}
        <div className="h-24 sm:h-28 desk-short:h-24 shrink-0" />

        {/* Main copy — vertically centered in remaining space */}
        <motion.div
          variants={container}
          {...motionProps}
          className="flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto"
        >
          {/* Eyebrow pill — location */}
          <motion.div variants={itemFade} className="mb-5 lg:mb-6 desk-short:mb-4">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase backdrop-blur-sm"
              style={{
                backgroundColor: "rgba(223,208,241,0.18)",
                color: "rgba(245,235,220,0.95)",
                border: "1px solid rgba(245,235,220,0.22)",
              }}
            >
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Cirugía Bariátrica · Trujillo, Perú
            </span>
          </motion.div>

          {/* Promesa core — primera frase que ve el usuario */}
          <motion.p
            variants={itemFade}
            className="text-sm sm:text-base font-semibold tracking-wide mb-4 lg:mb-5 desk-short:mb-3 max-w-2xl"
            style={{ color: "rgba(245,235,220,0.90)" }}
          >
            Dr. Augusto Salazar — cirugía laparoscópica avanzada con respaldo
            médico
          </motion.p>

          {/* H1 — kinetic line-by-line reveal */}
          <h1 className="font-serif text-[2.4rem] min-[380px]:text-[2.8rem] sm:text-6xl lg:text-[5.2rem] xl:text-[6rem] desk-short:text-[4.25rem] font-light leading-[1.1] tracking-tight text-white mb-6 lg:mb-8 desk-short:mb-5">
            <span className="block overflow-hidden pb-[0.18em]">
              <motion.span
                variants={shouldReduce ? itemFade : lineReveal}
                {...motionProps}
                style={
                  shouldReduce
                    ? {}
                    : {
                        display: "block",
                        transition: `transform 0.75s cubic-bezier(${EASE_OUT_EXPO.join(",")}) 0.28s`,
                      }
                }
                className="block"
              >
                Cirugía bariátrica en Trujillo,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] -mt-[0.1em]">
              <motion.span
                variants={shouldReduce ? itemFade : lineReveal}
                {...motionProps}
                className="block italic"
                style={{ color: "rgba(245,235,220,0.85)", transitionDelay: "0.42s" }}
              >
                con evaluación y acompañamiento integral.
              </motion.span>
            </span>
          </h1>

          {/* Subcopy */}
          <motion.p
            variants={itemFade}
            className="text-base sm:text-lg lg:text-xl desk-short:text-lg max-w-lg desk-short:max-w-xl leading-relaxed mb-8 lg:mb-10 desk-short:mb-7"
            style={{ color: "rgba(245,235,220,0.80)" }}
          >
            Cirugía bariátrica y laparoscópica avanzada con un enfoque integral,
            con respaldo médico y personalizado. Con amplia trayectoria en
            cirugía bariátrica en el norte del Perú y +10 años de experiencia
            en cirugía metabólica.
          </motion.p>

          {/* CTA pair */}
          <motion.div
            variants={itemFade}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            {/* Primary — green glow */}
            <motion.a
              href={CLIENT.booking}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                shouldReduce
                  ? {}
                  : {
                      scale: 1.04,
                      boxShadow: "0 0 36px rgba(120,214,75,0.50), 0 0 72px rgba(120,214,75,0.22)",
                    }
              }
              whileTap={shouldReduce ? {} : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-4 text-sm font-semibold"
              style={{
                backgroundColor: "var(--color-cta)",
                color: "#1a3a0a",
                boxShadow: "0 8px 24px rgba(120,214,75,0.30)",
              }}
            >
              {/* Shine sweep on hover */}
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <Calendar className="relative z-10 h-4 w-4" aria-hidden="true" />
              <span className="relative z-10">Agenda tu evaluación hoy</span>
            </motion.a>

            {/* Secondary — outline cream with text swap */}
            <motion.a
              href={CLIENT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
              whileHover={shouldReduce ? {} : { scale: 1.03 }}
              whileTap={shouldReduce ? {} : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="group relative inline-flex h-[54px] items-center justify-center gap-2 overflow-hidden rounded-xl px-7 text-sm font-semibold backdrop-blur-sm"
              style={{
                border: "1.5px solid rgba(245,235,220,0.55)",
                color: "rgba(245,235,220,0.95)",
                backgroundColor: "rgba(245,235,220,0.08)",
              }}
            >
              <span className="relative inline-flex h-full items-center overflow-hidden">
                {/* Ghost — reserva el ancho del texto más largo para evitar shift */}
                <span
                  aria-hidden="true"
                  className="invisible flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar ahora →
                </span>
                {/* Estado normal */}
                <span className="absolute inset-0 flex items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </span>
                {/* Estado hover */}
                <span className="absolute inset-0 flex items-center justify-center gap-2 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Consultar ahora →
                </span>
              </span>
            </motion.a>
          </motion.div>

          {/* Enlace al test — en desktop reemplaza al botón flotante, que se
              oculta en el hero (en mobile el test ya está en la navbar) */}
          <motion.a
            variants={itemFade}
            href="#soy-candidato"
            onClick={() => trackEvent("candidate_test_open", { location: "hero" })}
            className="group mt-5 desk-short:mt-4 hidden md:inline-flex w-fit items-center gap-2 text-sm"
            style={{ color: "rgba(245,235,220,0.78)" }}
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>¿No sabes si eres candidato?</span>
            <span
              className="font-semibold underline decoration-1 underline-offset-4 transition-colors group-hover:text-white"
              style={{ textDecorationColor: "rgba(120,214,75,0.7)", color: "rgba(245,235,220,0.95)" }}
            >
              Responde 3 preguntas
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>

        {/* ── Stats bar — bottom strip above scroll hint ─────────────────── */}
        <motion.div
          variants={itemFade}
          {...motionProps}
          className="max-w-7xl w-full mx-auto mt-10 sm:mt-14 lg:mt-16 pb-20 sm:pb-24"
        >
          <div
            className="inline-flex flex-wrap gap-x-8 gap-y-3 rounded-2xl px-6 py-4 backdrop-blur-sm"
            style={{
              backgroundColor: "rgba(108,29,69,0.45)",
              border: "1px solid rgba(245,235,220,0.15)",
            }}
          >
            {[
              { stat: "+16", label: "años en cirugía\nabdominal" },
              { stat: "+10", label: "años en cirugía\nbariátrica" },
              { stat: "24h", label: "respuesta a tu\nconsulta" },
            ].map(({ stat, label }) => (
              <div key={stat} className="flex items-center gap-3">
                <span
                  className="font-serif text-3xl font-light leading-none"
                  style={{ color: "var(--color-cta)" }}
                >
                  {stat}
                </span>
                <span
                  className="text-[11px] font-medium leading-snug whitespace-pre-line"
                  style={{ color: "rgba(245,235,220,0.75)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Spacer bottom */}
        <div className="h-0 shrink-0" />
      </div>

      {/* ── Credential badge — solo escritorio (en tablet choca con la barra de stats). Se ancla al alto de la pantalla
          (no al de la sección, que varía) para quedar siempre por encima del
          botón flotante de WhatsApp. ─── */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 top-0 h-svh max-h-full z-20 pointer-events-none"
      >
      <motion.div
        variants={credentialSlide}
        {...motionProps}
        className="absolute bottom-36 right-4 sm:right-8 max-w-[220px] sm:max-w-[240px]"
      >
        <div
          className="rounded-2xl p-4 backdrop-blur-md"
          style={{
            backgroundColor: "rgba(108,29,69,0.70)",
            border: "1px solid rgba(245,235,220,0.22)",
          }}
        >
          <div
            className="mb-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
            style={{ backgroundColor: "rgba(120,214,75,0.18)" }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--color-cta)" }}
              aria-hidden="true"
            />
            <span
              className="text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-cta)" }}
            >
              Disponible · Consulta 24h
            </span>
          </div>
          <p className="text-white font-bold text-sm leading-tight">
            Dr. Víctor A. Salazar T.
          </p>
          <p
            className="text-xs mt-0.5 leading-snug"
            style={{ color: "rgba(245,235,220,0.75)" }}
          >
            Cirujano Bariatra · Director HRDT
            <br />
            Clínica Sanna Sánchez Ferrer
          </p>
        </div>
      </motion.div>
      </div>

      {/* ── Scroll hint ─────────────────────────────────────────────────── */}
      <motion.div
        variants={scrollHintAnim}
        initial="hidden"
        animate="show"
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
        style={{ color: "rgba(245,235,220,0.45)" }}
      >
        <span className="text-[10px] font-medium uppercase tracking-widest">
          Scroll
        </span>
        <ChevronDown
          className="h-4 w-4 animate-bounce"
          aria-hidden="true"
        />
      </motion.div>
    </section>
  );
}
