"use client";

import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

export default function Title({
  bold,
  description,
  loop = false,
}: {
  loop?: boolean;
  bold: string | string[];
  description: string;
}) {
  return (
    <div className="text-center">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.15,
          duration: 2.5,
        }}
        className="mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-7xl"
      >
        We are{" "}
        <span className="relative whitespace-nowrap text-red-500">
        
          <Typewriter
            options={{
              strings: bold,
              autoStart: true,
              loop: loop,
              deleteSpeed: 25,
            }}
            component="span"
          />
        </span>
        <p>FTC Team 26014</p>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          delay: 0.15,
          type: "spring",
          bounce: 0.4,
          duration: 1.3,
        }}
        className="mx-auto mt-6 max-w-lg text-lg tracking-tight text-slate-700"
      >
        {description}
      </motion.p>
    </div>
  );
}
