
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

const STORAGE_KEY = "stockrescue-intro-seen";

export function EntranceAnimation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimer: number | undefined;

    const revealWebsite = () => {
      document.documentElement.removeAttribute(
        "data-intro"
      );
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      revealWebsite();
      return;
    }

    try {
      if (sessionStorage.getItem(STORAGE_KEY)) {
        revealWebsite();
        return;
      }
    } catch {
      revealWebsite();
      return;
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);

      hideTimer = window.setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "true");
        } catch {
          // Continue normally if storage is unavailable.
        }

        revealWebsite();
        setVisible(false);
      }, 1200);
    }, 0);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center"
          style={{
            background: `
              radial-gradient(
                ellipse at 10% 10%,
                #c4b5fd,
                transparent 55%
              ),
              radial-gradient(
                ellipse at 90% 15%,
                #bfdbfe,
                transparent 55%
              ),
              radial-gradient(
                ellipse at 80% 90%,
                #fed7d7,
                transparent 55%
              ),
              #f5f3ff
            `,
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
          }}
        >
          <div className="flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.75,
                y: 12,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className="drop-shadow-xl"
            >
              <Image
                src="/logo.svg"
                alt=""
                width={96}
                height={96}
                priority
              />
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
                duration: 0.4,
              }}
            >
              <div className="mt-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                StockRescue
                <span className="text-brand"> AI</span>
              </div>

              <p className="mt-3 text-sm font-medium text-muted-foreground sm:text-base">
                Rescue stock. Grow smarter.
              </p>
            </motion.div>

            <div className="mt-8 h-1 w-32 overflow-hidden rounded-full bg-white/60">
              <motion.div
                className="h-full origin-left rounded-full bg-brand"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 1.1,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
