"use client";

import Hero from "@/components/landing/Hero";
import TopNav from "@/components/landing/TopNav";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.main
      className="min-h-screen"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <TopNav />
      <Hero />
    </motion.main>
  );
}
