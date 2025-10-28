"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Zap, Target } from "lucide-react";
import CurvyHighlight from "./common/curvyHighlights";

const stats = [
  { icon: Award, label: "Years Experience", value: "10+" },
  { icon: Users, label: "Happy Clients", value: "200+" },
  { icon: Zap, label: "Projects Delivered", value: "500+" },
  { icon: Target, label: "Success Rate", value: "98%" }
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 gradient-subtle scroll-mt-24 md:scroll-mt-28" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            About <CurvyHighlight>Us</CurvyHighlight>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a team of passionate developers, designers, and strategists dedicated to creating digital experiences that make a difference.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We empower businesses to thrive in the digital age by delivering cutting-edge software solutions. Our approach combines technical excellence with creative innovation to build products that users love and businesses depend on.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From startups to enterprises, we partner with our clients to understand their unique challenges and craft tailored solutions that drive real results.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Our Values</h3>
            <ul className="space-y-4">
              {["Innovation First", "Quality Over Quantity", "Client Partnership", "Continuous Learning"].map((value, index) => (
                <motion.li
                  key={value}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-muted-foreground">{value}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full gradient-accent">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">{stat.value}</h4>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
