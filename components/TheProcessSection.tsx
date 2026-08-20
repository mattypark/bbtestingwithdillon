"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";

/*
  "How does it work?" — arrow-driven video carousel.
  Static heading on top (no scroll fade). Three phone-frame videos:
  the active one sits center and larger, the other two flank it smaller
  and slightly rotated (Figma frame mockup). Arrows / side-taps advance.
  Number + title + copy render under the carousel for the active step.
  Layout animations handle the swap, so it stays smooth on mobile too.
*/

const STEPS = [
  {
    number: "1",
    title: "Collect",
    body: "Cracked pickleballs are collected in BounceBack recycling bins by sustainable facility members across the country and shipped back to us for reprocessing before they ever reach a landfill.",
    video: "/videos/bb1-clip-1.mp4",
  },
  {
    number: "2",
    title: "Grind",
    body: "Collected balls go through our multi-step process to be broken down into clean, raw, ready-to-go material for manufacturing.",
    video: "/videos/bb1-clip-2.mp4",
  },
  {
    number: "3",
    title: "Remold",
    body: "Our material is then remolded into brand-new pickleballs, retaining the same feel & same bounce as professional-grade balls.",
    video: "/videos/bb1-clip-3.mp4",
  },
];

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "left" ? "Previous step" : "Next step"}
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bb-deep text-white transition-colors duration-200 hover:bg-bb-mid md:h-14 md:w-14"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transform: direction === "left" ? "rotate(180deg)" : undefined }}
      >
        <line x1="3" y1="12" x2="21" y2="12" />
        <polyline points="13 4 21 12 13 20" />
      </svg>
    </button>
  );
}

export default function TheProcessSection() {
  const [active, setActive] = useState(0);

  const goTo = (i: number) => setActive((i + STEPS.length) % STEPS.length);

  // Render order: [previous, active, next] so the active video is always
  // the middle flex child; layout animations morph each card into place.
  const prev = (active + STEPS.length - 1) % STEPS.length;
  const next = (active + 1) % STEPS.length;
  const ordered = [STEPS[prev], STEPS[active], STEPS[next]];

  return (
    <section id="how-it-works" className="w-full overflow-hidden bg-white py-24 md:py-32">
      {/* Static heading — no scroll fade */}
      <h2 className="sport-display px-6 text-center text-5xl text-bb-deep md:text-7xl">
        How does it work?
      </h2>

      {/* Carousel */}
      <div className="mx-auto mt-12 flex max-w-5xl items-center justify-center gap-3 px-4 md:mt-16 md:gap-8">
        <ArrowButton direction="left" onClick={() => goTo(active - 1)} />

        <LayoutGroup>
          <div className="flex items-center justify-center gap-3 md:gap-6">
            {ordered.map((step) => {
              const isActive = step.number === STEPS[active].number;
              const isPrev = step === ordered[0];
              return (
                <motion.button
                  key={step.number}
                  layout
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  onClick={() => goTo(STEPS.indexOf(step))}
                  animate={{
                    rotate: isActive ? 0 : isPrev ? -6 : 6,
                    opacity: isActive ? 1 : 0.55,
                  }}
                  aria-label={`Step ${step.number}: ${step.title}`}
                  className={`overflow-hidden rounded-[1.6rem] border-[5px] border-bb-deep bg-black shadow-xl ${
                    isActive
                      ? "z-10 w-[52vw] max-w-[300px] md:w-[280px]"
                      : "hidden w-[30vw] max-w-[170px] sm:block md:w-[160px]"
                  }`}
                  style={{ aspectRatio: "9 / 16" }}
                >
                  <video
                    src={step.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </motion.button>
              );
            })}
          </div>
        </LayoutGroup>

        <ArrowButton direction="right" onClick={() => goTo(active + 1)} />
      </div>

      {/* Dots */}
      <div className="mt-8 flex justify-center gap-2">
        {STEPS.map((step, i) => (
          <button
            key={step.number}
            onClick={() => goTo(i)}
            aria-label={`Go to step ${step.number}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === active ? "w-8 bg-bb-deep" : "w-2.5 bg-bb-deep/25"
            }`}
          />
        ))}
      </div>

      {/* Active step text — number. title, then copy */}
      <div className="mx-auto mt-8 max-w-xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="sport-display text-3xl text-bb-deep md:text-4xl">
              {STEPS[active].number}. {STEPS[active].title}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-bb-deep/70 md:text-base">
              {STEPS[active].body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
