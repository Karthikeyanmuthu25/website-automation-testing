"use client";

import Link from "next/link";
import Magnet from "@/components/reactbits/Magnet";
import StarBorder from "@/components/reactbits/StarBorder";
import { Arrow } from "./Button";

/** Hero-grade primary CTA: React Bits StarBorder wrapped in Magnet. */
export function PrimaryCTA({
  href = "/contact",
  children = "Build Your Agentic Marketing System",
  dark = false,
}: {
  href?: string;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Magnet padding={60} magnetStrength={5} maxOffset={14}>
      <StarBorder
        as={Link}
        href={href}
        color={dark ? "#b494e6" : "#7340c8"}
        trailColor={dark ? "#d0bcf0" : "#45139a"}
        duration={5}
        thickness={2}
        radius={999}
        backgroundColor={dark ? "#ffffff" : "#45139a"}
        textColor={dark ? "#45139a" : "#ffffff"}
        className="text-sm font-semibold"
      >
        <span className="flex items-center gap-2 px-2 py-0.5">
          {children}
          <Arrow />
        </span>
      </StarBorder>
    </Magnet>
  );
}
