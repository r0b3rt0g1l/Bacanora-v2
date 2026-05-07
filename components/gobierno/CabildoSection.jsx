"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { UserRound } from "lucide-react";
import {
  presidente,
  sindica,
  regidores,
  secretario,
  tesorero,
  difMiembros,
} from "@/lib/cabildo";
import { PresidenteCard } from "@/components/gobierno/PresidenteCard";
import { SindicaCard } from "@/components/gobierno/SindicaCard";
import { RegidorCard } from "@/components/gobierno/RegidorCard";
import { DivisorJerarquico } from "@/components/gobierno/DivisorJerarquico";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function CabildoSection() {
  return (
    <section
      aria-label="Cabildo Municipal"
      className="bg-white py-16 md:py-[120px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-guinda)]">
            Honorable Cabildo Constitucional
          </p>
          <h2 className="mt-3 font-display text-[36px] font-bold leading-tight tracking-tight text-[var(--color-guinda-deep)] md:text-5xl">
            Cabildo Municipal
          </h2>
          <p className="mt-3 text-lg text-[var(--color-text-secondary)]">
            Administración 2024-2027
          </p>
        </header>

        <section
          id="presidencia"
          className="mt-12 scroll-mt-[144px] md:mt-16"
        >
          <PresidenteCard presidente={presidente} />
        </section>

        <DivisorJerarquico />

        <section
          id="sindica"
          className="scroll-mt-[144px]"
        >
          <header className="mb-8 text-center md:mb-10">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--color-guinda-deep)] md:text-[28px]">
              Sindicatura Municipal
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Representación legal del Ayuntamiento
            </p>
          </header>
          <SindicaCard sindica={sindica} />
        </section>

        <DivisorJerarquico />

        <section
          id="regidores"
          className="scroll-mt-[144px]"
        >
          <header className="mb-10 text-center md:mb-12">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--color-guinda-deep)] md:text-[28px]">
              Regidurías
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Tres regidurías de mayoría relativa y dos de representación proporcional
            </p>
          </header>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5"
          >
            {regidores.map((r) => (
              <motion.li key={r.id} variants={itemVariants} className="flex">
                <RegidorCard regidor={r} />
              </motion.li>
            ))}
          </motion.ul>
        </section>

        <DivisorJerarquico />

        <section
          id="secretaria-tesoreria"
          className="scroll-mt-[144px]"
        >
          <header className="mb-10 text-center md:mb-12">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--color-guinda-deep)] md:text-[28px]">
              Secretaría y Tesorería
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Áreas administrativas del Ayuntamiento
            </p>
          </header>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mx-auto grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2"
          >
            {[secretario, tesorero].filter(Boolean).map((m) => (
              <motion.li key={m.id} variants={itemVariants} className="flex">
                <RegidorCard regidor={m} />
              </motion.li>
            ))}
          </motion.ul>
        </section>

        <DivisorJerarquico />

        <section
          id="dif"
          className="scroll-mt-[144px]"
        >
          <header className="mb-10 text-center md:mb-12">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--color-guinda-deep)] md:text-[28px]">
              Sistema DIF Municipal
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Desarrollo Integral de la Familia
            </p>
          </header>

          {difMiembros.length > 0 && (
            <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
              {difMiembros.map((d) => (
                <li key={d.id} className="flex">
                  <motion.article
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="flex w-full flex-col items-center gap-5 rounded-xl border-2 border-[var(--color-dorado)] bg-white p-8 text-center shadow-[var(--shadow-card)]"
                  >
                    <div className="relative h-[160px] w-[160px] overflow-hidden rounded-full ring-[3px] ring-[var(--color-guinda)] md:h-[180px] md:w-[180px]">
                      {d.foto ? (
                        <Image
                          src={d.foto}
                          alt={`Fotografía de ${d.nombre}`}
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--color-guinda-deep)] to-[var(--color-guinda)] text-[var(--color-cream)]">
                          <UserRound className="h-20 w-20" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display text-xl font-bold leading-tight tracking-tight text-[var(--color-guinda-deep)] md:text-2xl">
                        {d.nombre}
                      </h4>
                      <p className="text-[15px] font-semibold text-[var(--color-guinda)]">
                        {d.cargo}
                      </p>
                      {d.bio && (
                        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {d.bio}
                        </p>
                      )}
                    </div>
                  </motion.article>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}

export default CabildoSection;
