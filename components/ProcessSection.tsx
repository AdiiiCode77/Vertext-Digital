"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/process";
import CurvyHighlight from "./common/curvyHighlights";

export const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-20 md:py-32 gradient-subtle scroll-mt-24 md:scroll-mt-28" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Our <CurvyHighlight>Process</CurvyHighlight>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A proven methodology that ensures quality and success at every step
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Mobile: horizontal scroller */}
          <div className="relative md:hidden">
            <div
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 px-4 pb-4"
              style={{ scrollBehavior: "smooth", scrollPaddingInline: "16px" }}
            >
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="snap-center flex-shrink-0 w-[260px]"
                >
                  <div className="rounded-2xl bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-smooth p-6 text-center">
                    <div className="relative z-10 w-20 h-20 mx-auto rounded-full gradient-accent flex items-center justify-center mb-6 shadow-accent">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="mx-auto mb-4 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                      {step.id}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Desktop: 5-column grid with connecting line */}
          <div className="relative hidden md:block">
            <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-primary to-accent" />
            <div className="grid grid-cols-5 gap-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 w-20 h-20 rounded-full gradient-accent flex items-center justify-center mb-6 shadow-accent">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                      {step.id}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
