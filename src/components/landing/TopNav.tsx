"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";

import { navItems } from "@/constants/navItems";
import { useDismiss } from "@/hooks/useDismiss";
import Hamburger from "@/components/ui/Hamburger";
import { desktopItem, desktopList } from "@/constants/motionVairants";

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, close, panelRef);

  return (
    <header className="w-full">
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:py-6"
      >
        <div className="w-[150px] text-2xl font-bold tracking-[0.18em] text-[#006EEF]">
          ELEV8
        </div>

        <nav className="hidden flex-1 items-center justify-center md:flex">
          <motion.div
            variants={desktopList}
            initial="hidden"
            animate="show"
            className="flex items-center gap-8 text-sm font-medium tracking-[0.18em] text-[#006EEF]"
          >
            {navItems.map((item) => (
              <motion.div key={item.href} variants={desktopItem}>
                <Link href={item.href} className="hover:opacity-80">
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </nav>

        <div className="hidden w-[150px] md:flex md:items-center md:justify-end">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="text-[11px] font-semibold tracking-[0.2em] text-[#006EEF]"
          >
            <Link
              href="#login"
              className="inline-flex items-center justify-center rounded-full bg-[#006EEF] px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-white shadow-sm transition-transform transition-shadow duration-150 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006EEF] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              SIGNUP/LOGIN
            </Link>
          </motion.div>
        </div>

        <button
          type="button"
          className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Hamburger open={open} />
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

            <motion.div
              id="mobile-menu"
              ref={panelRef}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute left-4 right-4 top-4 rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-slate-200/60"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold tracking-[0.18em] text-[#006EEF]">
                  ELEV8
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  whileTap={{ scale: 0.95, rotate: 0 }}
                  className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-[#006EEF]"
                  onClick={close}
                  aria-label="Close navigation menu"
                >
                  <span className="absolute h-[2px] w-4 rotate-45 bg-[#006EEF]" />
                  <span className="absolute h-[2px] w-4 -rotate-45 bg-[#006EEF]" />
                </motion.button>
              </div>

              <nav className="mt-4 flex flex-col gap-3 text-[12px] font-medium tracking-[0.18em] text-[#006EEF]">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl py-2 hover:bg-slate-100"
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-2 border-t border-slate-200 pt-3">
                  <Link
                    href="#login"
                    className="block rounded-xl py-2 text-left hover:bg-slate-100"
                    onClick={close}
                  >
                    SIGNUP/LOGIN
                  </Link>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
