import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Cada año tiene un array `images: []`. Cada item puede ser:
 *   - String:  "images/3.1.jpg"                                                (rellena el cuadro recortando bordes)
 *   - Objeto:  { src: "images/collage1.png", fit: "contain" }                  (collages: muestra la imagen entera)
 *              { src: "images/2.1.jpg", position: "center top" }               (retratos: ancla arriba, no corta la cara)
 *              { src: "images/3.1.jpg", fit: "cover", position: "50% 20%" }    (control fino con %)
 *
 * Valores de `fit`:      "cover" (default) recorta para llenar · "contain" muestra completa con marco rosa
 * Valores de `position`: "center" (default) · "top" · "bottom" · "left" · "right" · "center top" · "50% 20%" · etc.
 *
 * Las fotos viven en `public/images/`. Si una foto no existe, se ve el placeholder rosa.
 */
const years = [
  { age: 1,  images: [{ src: "images/collage1.png", fit: "contain" }], title: "Un año",       text: "Tus primeros pasos llenaron la casa de risas y caídas con cosquillas." },
  { age: 2,  images: ["images/collage2.png"],                                title: "Dos años",     text: "Aprendiste a decir 'te amo' antes que cualquier otra palabra." },
  { age: 3,  images: ["images/collage3.png"],                                title: "Tres años",    text: "Vestidos de princesa, coronas de papel y un mundo entero por descubrir." },
  { age: 4,  images: [{ src: "images/collage4.png", position: "center 10%" }], title: "Cuatro años",  text: "Cantabas todo el día, aunque inventaras la mitad de la letra." },
  { age: 5,  images: ["images/collage5.png"],                                title: "Cinco años",   text: "Tu primer día de clases. Te despediste sin llorar y nosotros lloramos por ti." },
  { age: 6,  images: ["images/6.1.jpeg"],                                title: "Seis años",    text: "Empezaste a leer y nada en este mundzo volvió a estar fuera de tu alcance." },
  { age: 7,  images: ["images/7.1.jpeg"],                                title: "Siete años",   text: "El año de las bicicletas, las rodillas raspadas y los sueños sin freno." },
  { age: 8,  images: ["images/collage8.png"],                                title: "Ocho años",    text: "Dibujabas familias enteras con corazones en el cielo." },
  { age: 9,  images: ["images/collage9.png"],                                title: "Nueve años",   text: "Descubriste tus pasiones y empezaste a brillar con luz propia." },
  { age: 10, images: ["images/collage10.png"],                               title: "Diez años",    text: "Una década completa siendo lo más lindo que nos pasó en la vida." },
  { age: 11, images: [{ src: "images/collage11.png", position: "center 15%" }], title: "Once años",    text: "Empezaste a tomar tus propias decisiones — y nos enorgulleciste cada vez." },
  { age: 12, images: [{ src: "images/collage12.png", position: "center 15%" }], title: "Doce años",    text: "Ya no eras una niña, pero todavía nos buscabas para los abrazos importantes." },
  { age: 13, images: ["images/collage13.png"],                               title: "Trece años",   text: "El año en que tu sonrisa cambió, pero tu corazón siguió siendo igual de enorme." },
  { 
    age: 14, 
    images: [{ 
      type: "split", 
      video: "images/video14.mp4", 
      collage: "images/collage14.png" 
    }], 
    title: "Catorce años", 
    text: "Te miramos y entendimos: la mujer que estás por ser nos va a deslumbrar." 
  },
];

// Normaliza string -> { src, fit, position }
const normalize = (img) =>
  typeof img === "string"
    ? { src: img, fit: "cover", position: "center" }
    : { fit: "cover", position: "center", ...img };

// Aplanamos: cada imagen es un slide propio (5s c/u). Años sin imágenes muestran 1 slide con placeholder.
const slides = years.flatMap((y) =>
  y.images.length > 0
    ? y.images.map((img, i) => ({
        ...y,
        ...normalize(img),
        photoIndex: i + 1,
        photoTotal: y.images.length,
      }))
    : [{ ...y, src: null, fit: "cover", position: "center", photoIndex: 1, photoTotal: 1 }]
);

const SLIDE_DURATION = 5000;

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const startRef = useRef(performance.now());
  const rafRef = useRef(null);
  const touchStartX = useRef(0);

  // progress + auto-advance loop
  useEffect(() => {
    startRef.current = performance.now();
    const tick = (now) => {
      if (paused) {
        startRef.current = now - (progress / 100) * SLIDE_DURATION;
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const elapsed = now - startRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        setCurrent((c) => (c + 1) % slides.length);
        setProgress(0);
        startRef.current = now;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, paused]);

  // pause on tab hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goTo(current + 1);
      if (e.key === "ArrowLeft") goTo(current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const goTo = (i) => {
    setCurrent(((i % slides.length) + slides.length) % slides.length);
    setProgress(0);
    startRef.current = performance.now();
  };

  const slide = slides[current];

  return (
    <section
      className="relative py-32 md:py-36 px-4 md:px-6 text-center"
      style={{
        background:
          "radial-gradient(ellipse at 20% 0%, #ffd4e0, transparent 50%)," +
          "radial-gradient(ellipse at 80% 100%, #f5ecdc, transparent 50%)," +
          "#fff5f7",
      }}
    >
      <div className="max-w-2xl mx-auto mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-display uppercase tracking-[.4em] text-[11px] text-rose-deep mb-4"
        >
          — catorce primaveras —
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-display text-plum leading-[1.05] mb-5"
          style={{ fontSize: "clamp(40px, 6vw, 68px)" }}
        >
          Cada año, <em className="font-script not-italic text-rose-deep text-[1.1em]">una historia</em>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="italic text-ink-soft max-w-lg mx-auto"
          style={{ fontSize: "clamp(16px, 1.7vw, 19px)" }}
        >
          Un instante por cada vuelta al sol. Catorce versiones tuyas que nos
          regalaron la felicidad más grande del mundo.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1 }}
        className="max-w-6xl mx-auto"
      >
        <div
          className="relative bg-cream rounded-lg overflow-hidden"
          style={{
            boxShadow:
              "0 40px 100px -30px rgba(110,58,82,.35), 0 10px 40px -10px rgba(184,92,126,.2), 0 0 0 1px #d9bf8c",
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="relative w-full" style={{ aspectRatio: "16 / 10" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
                className="absolute inset-0"
              >
                {/* Placeholder de fondo: visible si no hay foto o si falla la carga */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 20%, #ffd4e0, transparent 60%)," +
                      "radial-gradient(circle at 70% 80%, #ffe8ee, transparent 60%)," +
                      "linear-gradient(135deg, #ffe8ee, #fbf6ee)",
                  }}
                >
                  <div
                    className="absolute pointer-events-none"
                    style={{ inset: 24, border: "1px solid rgba(217,191,140,.5)" }}
                  />
                  <div
                    className="font-script text-rose-deep leading-none"
                    style={{
                      fontSize: "clamp(80px, 14vw, 180px)",
                      textShadow: "0 4px 30px rgba(184,92,126,.25)",
                    }}
                  >
                    {slide.age}
                  </div>
                  <div className="font-display uppercase tracking-[.35em] text-xs text-plum mt-3 opacity-80">
                    Foto · {slide.age} {slide.age === 1 ? "año" : "años"}
                  </div>
                </div>

                {/* Renderizado condicional según el tipo de slide */}
                {slide.type === "split" ? (
                  <div className="absolute inset-0 flex bg-cream/20">
                    {/* Lado Video con Marco */}
                    <div className="w-1/2 h-full relative flex items-center justify-center p-4 md:p-8 border-r border-gold-soft/30">
                      <div className="w-full h-full relative rounded-sm overflow-hidden border-[8px] border-white shadow-xl bg-black">
                        <video
                          src={slide.video}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    {/* Lado Collage (Completo) */}
                    <div className="w-1/2 h-full relative p-4 flex items-center justify-center">
                      <img
                        src={slide.collage}
                        alt="Collage 14"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                ) : slide.src ? (
                  <img
                    src={slide.src}
                    alt={`${slide.title} — foto ${slide.photoIndex}`}
                    className="absolute inset-0 w-full h-full"
                    style={{
                      objectFit: slide.fit,
                      objectPosition: slide.position,
                      background:
                        slide.fit === "contain"
                          ? "linear-gradient(135deg, #ffe8ee, #fbf6ee)"
                          : "transparent",
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : null}

                {/* caption */}
                <div
                  className="absolute left-0 right-0 bottom-0 px-6 md:px-10 pt-16 pb-8 text-left text-white"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent, rgba(42,26,35,.75) 70%)",
                  }}
                >
                  <div className="font-display uppercase tracking-[.4em] text-[12px] md:text-[14px] text-blush-200 opacity-90 mb-3 flex items-center gap-3">
                    <span className="font-bold">{slide.title}</span>
                    {slide.photoTotal > 1 && (
                      <span className="text-blush-300/80 normal-case tracking-normal text-[11px] font-body italic">
                        · foto {slide.photoIndex} de {slide.photoTotal}
                      </span>
                    )}
                  </div>
                  <p
                    className="italic max-w-xl"
                    style={{ fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.4 }}
                  >
                    {slide.text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* nav buttons */}
          <button
            onClick={() => goTo(current - 1)}
            aria-label="Anterior"
            className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/40 backdrop-blur-[2px] border border-gold-soft/30 text-rose-deep grid place-items-center hover:bg-white/80 hover:scale-110 transition z-20"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18 L9 12 L15 6" />
            </svg>
          </button>
          <button
            onClick={() => goTo(current + 1)}
            aria-label="Siguiente"
            className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/40 backdrop-blur-[2px] border border-gold-soft/30 text-rose-deep grid place-items-center hover:bg-white/80 hover:scale-110 transition z-20"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 6 L15 12 L9 18" />
            </svg>
          </button>

          {/* progress bar */}
          <div className="absolute left-0 right-0 bottom-0 h-[3px] bg-white/25 z-10">
            <div
              className="h-full bg-gradient-to-r from-blush-300 to-rose-deep transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* dots */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-7">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Ir a la foto ${i + 1}`}
              className={`h-1 rounded-sm transition-all duration-300 ${
                i === current
                  ? "w-10 bg-rose-deep"
                  : "w-6 bg-blush-200 hover:bg-blush-400"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
