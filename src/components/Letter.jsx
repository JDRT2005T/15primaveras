import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

function Divider() {
  return (
    <div className="flex items-center justify-center gap-4 text-black/85">
      <span className="h-px w-20 bg-gradient-to-r from-transparent via-black to-transparent" />
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 2 L14 9 L22 12 L14 15 L12 22 L10 15 L2 12 L10 9 Z" />
      </svg>
      <span className="h-px w-20 bg-gradient-to-r from-transparent via-black to-transparent" />
    </div>
  );
}

export default function Letter() {
  return (
    <section className="relative bg-[#fefcf9] text-black py-32 md:py-36 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
          className="mb-12"
        >
          <Divider />
        </motion.div>

        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={1}
          className="font-display uppercase tracking-[.5em] text-[11px] text-neutral-600 mb-7"
        >
          XV · MMXXVI
        </motion.p>

        <motion.h2
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={2}
          className="font-display text-[#0a0a0a] leading-[1.05] mb-7 -tracking-[.01em]"
          style={{ fontSize: "clamp(40px, 6.5vw, 72px)" }}
        >
          Hoy no cumples
          <br />
          un año más.
        </motion.h2>

        <motion.h3
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={3}
          className="italic text-neutral-700 mb-14"
          style={{ fontSize: "clamp(20px, 2.4vw, 26px)", lineHeight: 1.4 }}
        >
          Hoy te conviertes en la mujer que siempre soñaste ser.
        </motion.h3>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={4}
          className="text-left text-neutral-900 max-w-xl mx-auto"
          style={{ fontSize: "clamp(17px, 1.6vw, 19px)", lineHeight: 1.95 }}
        >
          <p>
            Los quince años no son solo una fiesta. Son una pausa para mirar
            atrás y darnos cuenta de lo lejos que has llegado. Son el instante
            exacto en el que la niña que jugaba descalza por la casa se
            transforma en una mujer con sueños propios, con voz propia, con un
            mundo entero por delante.
          </p>
          <p className="mt-5">
            Hoy te entregamos algo más valioso que cualquier regalo: la certeza
            de que nunca caminarás sola. Detrás de cada paso, de cada decisión,
            de cada caída y de cada vuelo, va a estar nuestra fe en ti.
          </p>
          <p className="mt-5">
            Que esta sea la noche en la que aprendas que mereces todo lo bonito
            que la vida tiene reservado para ti. Y que recuerdes, siempre, que
            naciste para brillar.
          </p>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={5}
          className="mt-14"
        >
          <Divider />
        </motion.div>
      </div>
    </section>
  );
}
