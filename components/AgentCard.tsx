"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Agent } from "@/types";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-lg bg-navy"
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      animate="rest"
    >
      <div className="relative aspect-[3/4] w-full">
        <Image
          src={agent.photo}
          alt={agent.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
        <p className="text-lg font-extrabold">{agent.name}</p>
        <p className="text-sm text-tan">{agent.title}</p>
        <p className="text-xs uppercase tracking-wide text-clay-light">{agent.specialty}</p>

        <motion.div
          variants={{ rest: { height: 0, opacity: 0 }, hover: { height: "auto", opacity: 1 } }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <p className="pt-3 text-sm text-cream/90">{agent.bio}</p>
          <a href={`mailto:${agent.email}`} className="mt-2 inline-block text-sm font-semibold text-clay-light hover:underline">
            {agent.email}
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}
