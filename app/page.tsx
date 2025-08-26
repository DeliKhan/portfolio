'use client'
import React from "react";
import useMediaQuery from "@/hook/useMediaQuery";
import Mobile from "./mobile";
import Desktop from "./desktop";
import Link from "next/link";
import Nav from "./components/nav";
import { AuroraText } from "./components/aurora-text";
import { AnimatedThemeToggler } from "./components/animated-theme-toggler";
import { Highlight } from "./components/hero-highlight";
import { motion } from "motion/react";


export default function Home() {
  const isMobile = useMediaQuery("(max-width: 640px)");
  return (
    <>
    <Nav/>
    <div className="grid grid-cols-3">
      <div className="col-span-2 flex flex-col gap-y-2 grid grid-cols-6">
        <div className="col-start-2 col-span-4">
        <span className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-7xl"><AuroraText className="sm:pb-4">Shopping</AuroraText> around</span>
        <div className="flex flex-row items-center sm:pb-4">
          <span className="text-2xl md:text-4xl lg:text-5xl">For the </span>
              <motion.h1
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: [20, -5, 0],
                }}
                transition={{
                  duration: 0.5,
                  ease: [0.4, 0.0, 0.2, 1],
                }}
                className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-700 dark:text-white leading-relaxed lg:leading-snug mx-2 "
              >
                <Highlight className="text-black dark:text-white">
                  best 
                </Highlight>
              </motion.h1>
          <span className="text-2xl md:text-4xl lg:text-5xl">candidate?</span>
        </div>
        <span className="text-2xl md:text-4xl lg:text-5xl font-bold">Look no further!</span>
        </div>
      </div>
    </div>
    {
      isMobile ? <Mobile /> : <Desktop />
    }
    </>
  );
}
