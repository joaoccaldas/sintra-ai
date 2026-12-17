"use client";

/**
 * Single entry point for framer-motion. Import animation helpers from here,
 * never from "framer-motion" directly.
 *
 * Why: the root layout used to wrap every page in <MotionConfig
 * reducedMotion="user">, which put framer-motion (~107 KB) in the bundle of
 * every page, including the home page that animates nothing. Honouring
 * "reduce motion" here, at the point of use, keeps framer out of pages that
 * don't import it. Users who ask the OS for reduced motion get framer
 * animations skipped entirely; CSS animations are handled in globals.css.
 */
import { MotionGlobalConfig } from "framer-motion";

if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
  MotionGlobalConfig.skipAnimations = true;
}

export * from "framer-motion";
