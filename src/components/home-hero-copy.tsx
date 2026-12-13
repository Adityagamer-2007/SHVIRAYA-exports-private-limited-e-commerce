"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

const headlineWords = [
  "Everyday",
  "goods,",
  "moved",
  "between",
  "India",
  "and",
  "the",
  "world.",
];

export function HomeHeroCopy() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="home-hero__copy">
      <p className="eyebrow">Import supply · Indian exports</p>
      <motion.h1
        animate="visible"
        aria-label="Everyday goods, moved between India and the world."
        id="home-title"
        initial={reduceMotion ? false : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: 0.08,
              staggerChildren: 0.07,
            },
          },
        }}
      >
        <span aria-hidden="true" className="home-hero__animated-headline">
          {headlineWords.map((word, index) => (
            <Fragment key={word}>
              <motion.span
                className="home-hero__word"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.42, ease: "easeOut" },
                  },
                }}
              >
                {word}
              </motion.span>
              {index < headlineWords.length - 1 ? " " : null}
            </Fragment>
          ))}
        </span>
      </motion.h1>
      <motion.p
        animate={{ opacity: 1, y: 0 }}
        className="home-hero__intro"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        transition={{
          duration: 0.45,
          delay: reduceMotion ? 0 : 0.72,
          ease: "easeOut",
        }}
      >
        Source everyday goods from China or bring Indian products to your
        market. Start with a clear enquiry and speak directly with our team.
      </motion.p>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="home-hero__actions"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        transition={{
          duration: 0.45,
          delay: reduceMotion ? 0 : 0.92,
          ease: "easeOut",
        }}
      >
        <Link className="button button--primary" href="/products">
          Browse products
        </Link>
        <Link className="button button--outline" href="/quote">
          Request a quote
        </Link>
      </motion.div>
      <motion.p
        animate={{ opacity: 1, y: 0 }}
        className="home-hero__location"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        transition={{
          duration: 0.4,
          delay: reduceMotion ? 0 : 1.08,
          ease: "easeOut",
        }}
      >
        Based in New Delhi, India · Working with buyers across markets
      </motion.p>
    </div>
  );
}
