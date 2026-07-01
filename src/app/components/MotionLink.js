"use client";

import { motion } from "motion/react";

export default function MotionLink({ href, className, children, ...props }) {
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.a>
  );
}
