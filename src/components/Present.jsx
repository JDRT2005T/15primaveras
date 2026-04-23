import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

const cards = [
  {
    title: "Eres valentía",
    text: "Por cada miedo que enfrentaste, por cada vez que dijiste 'puedo' cuando todo gritaba lo contrario.",
  },
  {
    title: "Eres dulzura",
    text: "Por la forma en que abrazas, por la manera en que escuchas, por todo el amor que repartes sin medirlo.",
  },
  {
    title: "Eres futuro",
    text: "Por todo lo que aún vas a soñar, a construir, a conquistar. El mundo apenas empieza a conocerte.",
  },
];

export default function Present() {
  return (
    <section
      className="relative py-32 md:py-36 px-6 text-center overflow-hidden grain"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, #ffd4e0, transparent 50%)," +
          "linear-gradient(180deg, #fff5f7 0%, #ffe8ee 50%, #fbf6ee 100%)",
      }}
    >
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        custom={0}
        className="max-w-sm mx-auto mb-8 text-gold opacity-90"
      >
        <svg viewBox="0 0 300 40" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="20" x2="120" y2="20" stroke="currentColor" strokeWidth="0.5" />
          <text
            x="150"
            y="26"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Italiana, serif"
            fontSize="14"
            letterSpacing="6"
          >
            XV
          </text>
          <line x1="180" y1="20" x2="300" y2="20" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </motion.div>

      <motion.p
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        custom={1}
        className="font-display uppercase tracking-[.4em] text-[11px] text-rose-deep mb-5"
      >
        — y aquí estás, hoy —
      </motion.p>

      <motion.h2
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        custom={2}
        className="font-display text-plum leading-[.95] mb-16 -tracking-[.01em]"
        style={{ fontSize: "clamp(56px, 10vw, 120px)" }}
      >
        <span className="block tracking-[.15em]">Quince</span>
        <em className="block font-script not-italic text-rose-deep text-[.85em] -mt-2">
          años de luz
        </em>
      </motion.h2>

      <motion.figure
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        custom={3}
        className="relative max-w-5xl mx-auto mb-20 px-3"
      >
        <div
          className="relative overflow-hidden rounded-sm bg-cream"
          style={{
            aspectRatio: "16 / 9",
            border: "8px solid #fff",
            boxShadow:
              "0 0 0 1px #c9a86b, 0 50px 120px -30px rgba(110,58,82,.55), 0 20px 60px -20px rgba(184,92,126,.35)",
          }}
        >
          {/* Placeholder de fondo (visible si la foto no existe aún) */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, #ffd4e0, transparent 60%)," +
                "radial-gradient(circle at 70% 80%, #ffe8ee, transparent 60%)," +
                "linear-gradient(135deg, #ffe8ee, #f5ecdc)",
            }}
          >
            <div className="absolute" style={{ inset: 22, border: "1px solid rgba(217,191,140,.5)" }} />
            <div className="text-center">
              <div className="font-display uppercase tracking-[.35em] text-sm text-plum">
                Foto actual
              </div>
              <div className="font-script text-rose-deep mt-2" style={{ fontSize: 56 }}>
                15 años
              </div>
            </div>
          </div>

          {/* Foto real de quince — coloca el archivo en public/images/15.jpg */}
          <img
            src="images/15.jpeg"
            alt="Foto actual a los 15 años"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        </div>
        <div
          className="absolute pointer-events-none"
          style={{
            inset: "-22px 8px",
            border: "1px solid rgba(217,191,140,.4)",
            borderRadius: "8px",
          }}
        />
      </motion.figure>

      <div className="max-w-4xl mx-auto">
        <motion.blockquote
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={0}
          className="relative italic text-plum max-w-2xl mx-auto mb-20 px-6"
          style={{ fontSize: "clamp(22px, 2.6vw, 32px)", lineHeight: 1.45 }}
        >
          <span
            className="absolute font-script text-blush-400 leading-none"
            style={{ left: -10, top: 30, fontSize: 80 }}
          >
            “
          </span>
          <p>
            Mírate. Mira lo lejos que llegaste. Mira la mujer en la que te
            convertiste. Mira todo lo que aún tienes por delante.
          </p>
          <span
            className="absolute font-script text-blush-400 leading-none"
            style={{ right: -10, bottom: -20, fontSize: 80 }}
          >
            ”
          </span>
        </motion.blockquote>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              whileHover={{ y: -6 }}
              className="bg-white/55 backdrop-blur border border-blush-200 rounded p-9 text-center transition-shadow hover:shadow-[0_30px_60px_-20px_rgba(184,92,126,.3)] hover:bg-white/85"
            >
              <h4 className="font-script text-rose-deep mb-3" style={{ fontSize: 38 }}>
                {c.title}
              </h4>
              <p className="text-base text-ink-soft leading-relaxed">{c.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={0}
          className="italic text-plum mb-9 max-w-2xl mx-auto"
          style={{ fontSize: "clamp(20px, 2.4vw, 26px)", lineHeight: 1.5 }}
        >
          Que la vida te regale tantas alegrías como las que tú nos diste a nosotros.
        </motion.p>

        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={1}
          className="font-script text-rose-deep leading-tight"
          style={{ fontSize: "clamp(34px, 5vw, 54px)" }}
        >
          Te amamos, hoy y siempre.
          <em className="block font-display italic uppercase tracking-[.15em] text-plum mt-2" style={{ fontSize: ".45em" }}>
            — Tu familia
          </em>
        </motion.p>
      </div>
    </section>
  );
}
