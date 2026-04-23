import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, delay: i * 0.15, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen px-6 pt-16 pb-24 text-center overflow-hidden grain"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, #ffd4e0 0%, transparent 60%)," +
          "radial-gradient(ellipse 60% 50% at 100% 100%, #ffe8ee 0%, transparent 70%)," +
          "radial-gradient(ellipse 60% 50% at 0% 80%, #fbf6ee 0%, transparent 70%)," +
          "linear-gradient(180deg, #fff5f7 0%, #fbf6ee 100%)",
      }}
    >
      {/* ─── FOTO BEBÉ HORIZONTAL — protagonista, primero ─── */}
      <motion.figure
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0}
        className="relative mx-auto max-w-5xl mb-14"
      >
        <div
          className="relative overflow-hidden rounded-sm bg-cream"
          style={{
            aspectRatio: "16 / 9",
            border: "10px solid #fff",
            boxShadow:
              "0 0 0 1px #c9a86b, 0 50px 120px -30px rgba(110,58,82,.55), 0 20px 60px -20px rgba(184,92,126,.35)",
          }}
        >
          <img
            src="images/bebe.png"
            alt="Foto de bebé"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* delicate gold inner border */}
          <div
            className="absolute inset-3 pointer-events-none"
            style={{ border: "1px solid rgba(217,191,140,.7)" }}
          />
        </div>
        {/* outer dashed gold frame */}
        <div
          className="absolute pointer-events-none"
          style={{
            inset: "-22px",
            border: "1px dashed #d9bf8c",
            borderRadius: "8px",
            opacity: 0.45,
          }}
        />

        <motion.figcaption
          variants={fadeUp}
          custom={1}
          className="mt-6 italic text-ink-soft text-base md:text-lg"
        >
          El día que llegaste a cambiar nuestras vidas
        </motion.figcaption>
      </motion.figure>

      {/* ─── Eyebrow + Título principal ─── */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={2}
        className="font-display uppercase tracking-[.35em] text-xs text-rose-deep mb-4"
      >
        — Para nuestra princesa —
      </motion.p>

      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={3}
        className="font-script text-rose-deep leading-[.95] mb-12"
        style={{
          fontSize: "clamp(58px, 11vw, 130px)",
          textShadow: "0 2px 20px rgba(184, 92, 126, .12)",
        }}
      >
        Mi pequeña
        <br />
        <em className="text-plum text-[.85em] not-italic font-script italic inline-block mt-2">
          para siempre
        </em>
      </motion.h1>

      {/* ─── Mensaje sentimental ─── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={4}
        className="max-w-xl mx-auto text-ink-soft"
        style={{ fontSize: "clamp(17px, 1.7vw, 20px)", lineHeight: 1.85 }}
      >
        <p className="drop-cap">
          Desde que abriste los ojos por primera vez supimos que la vida nos
          había regalado un milagro. Eras tan pequeñita, tan frágil, tan
          nuestra… y sin embargo cabías entera en un suspiro.
        </p>
        <p className="mt-5">
          Hoy, quince años después, tu papá, tu mamá y toda la familia queremos
          abrazarte con estas palabras. Gracias por enseñarnos a amar de una
          manera que no sabíamos que existía.
        </p>
        <p className="mt-8 font-script text-rose-deep text-2xl md:text-[26px]">
          — Con todo nuestro corazón —
        </p>
      </motion.div>

      {/* ─── Indicador de scroll ─── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={5}
        className="mt-16 inline-flex flex-col items-center gap-2 text-rose-deep opacity-70"
      >
        <span className="block w-px h-10 bg-rose-deep relative overflow-hidden">
          <span className="absolute inset-0 bg-cream animate-scroll-line" />
        </span>
        <p className="font-display uppercase tracking-[.3em] text-[10px]">
          Desliza
        </p>
      </motion.div>
    </section>
  );
}
