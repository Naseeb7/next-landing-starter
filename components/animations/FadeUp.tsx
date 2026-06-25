"use client";

import { motion } from "framer-motion";

interface FadeUpProps {
  children: React.ReactNode;
}

export default function FadeUp({ children }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
      }}
    >
      {children}
    </motion.div>
  );
}
