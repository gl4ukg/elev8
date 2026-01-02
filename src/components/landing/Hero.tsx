"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { containerVariants, textLineVariants } from "@/constants/motionVairants";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center px-4 pb-20 pt-10 md:grid-cols-5 md:pb-24 md:pt-14">
      <motion.div
        initial={{ opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative md:col-span-3 lg:col-span-2 mb-4 lg:mb-0 px-0 sm:px-30 md:px-0"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden p-10 py-14"
          style={{
            backgroundImage: 'url("/left-card.png")',
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="space-y-6">
            <div className="leading-snug pb-1">
              <motion.div
                variants={textLineVariants}
                className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl md:text-7xl mb-2"
              >
                elev8
              </motion.div>

              <motion.div
                variants={textLineVariants}
                className="text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl bg-gradient-to-b from-[#003a8c] via-[#006EEF] to-[#4da3ff] bg-clip-text text-transparent h-[55px] sm:h-[70px] md:h-[80px] lg:h-[80px] leading-[0.8]"
              >
                your
              </motion.div>

              <motion.div
                variants={textLineVariants}
                className="text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl bg-gradient-to-b from-[#4da3ff] via-[#7ab8ff] to-[#a6d6ff] bg-clip-text text-transparent leading-[0.8]"
              >
                career
              </motion.div>
            </div>

            <motion.button
              variants={textLineVariants}
              whileHover={{ y: -2, boxShadow: "0 18px 40px rgba(0, 110, 239, 0.45)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-lg bg-[#006EEF] px-7 py-3 text-sm font-medium tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#0050b3] focus:outline-none focus:ring-2 focus:ring-[#8cc3ff] mt-2 mb-8"
              onClick={() => alert("TODO: LinkedIn OAuth")}
            >
              LOGIN WITH LINKEDIN
            </motion.button>

            <motion.p
              variants={textLineVariants}
              className="max-w-md text-[10px] uppercase tracking-[0.17em] text-[#006EEF]"
            >
              By clicking continue to join or sign in, you agree to LinkedIn’s{" "}
              <Link className="underline underline-offset-2 hover:opacity-80" href="#">
                User Agreement
              </Link>
              ,{" "}
              <Link className="underline underline-offset-2 hover:opacity-80" href="#">
                Privacy Policy
              </Link>
              , and{" "}
              <Link className="underline underline-offset-2 hover:opacity-80" href="#">
                Cookie Policy
              </Link>
              .
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 32, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        className="flex items-center justify-center lg:justify-end md:col-span-12 lg:col-span-3"
      >
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-full max-w-lg md:max-w-xl"
        >
          <Image
            src="/hero-illustration.png"
            alt="Career growth illustration"
            width={900}
            height={600}
            priority
            className="h-auto w-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
