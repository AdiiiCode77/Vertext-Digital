"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { team } from "@/data/team";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import CurvyHighlight from "./common/curvyHighlights";

export const TeamSection = () => {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [selectedId, setSelectedId] = useState<number>(() => team[0]?.id ?? 0);
  const selectedMember = useMemo(() => team.find((m) => m.id === selectedId) ?? team[0], [selectedId]);

  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!scrollerRef.current) return;
    const rootEl = scrollerRef.current as HTMLDivElement;

    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const containerRect = rootEl.getBoundingClientRect();
        const containerCenterX = containerRect.left + containerRect.width / 2;

        let closestIdx = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        itemRefs.current.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cardCenterX = rect.left + rect.width / 2;
          const distance = Math.abs(cardCenterX - containerCenterX);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIdx = idx;
          }
        });

        const closestMember = team[closestIdx];
        if (closestMember && closestMember.id !== selectedId) {
          setSelectedId(closestMember.id);
        }
      });
    };

    const handleWheel = (e: WheelEvent) => {
      // Convert vertical wheel to horizontal scroll for a smoother X scroll experience
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        rootEl.scrollLeft += e.deltaY;
      }
    };

    const snapToClosest = () => {
      const containerRect = rootEl.getBoundingClientRect();
      const containerCenterX = containerRect.left + containerRect.width / 2;
      let closestEl: HTMLDivElement | null = null;
      let closestDistance = Number.POSITIVE_INFINITY;
      itemRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const distance = Math.abs(cardCenterX - containerCenterX);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestEl = el;
        }
      });
      if (closestEl) {
        const elRect = (closestEl as HTMLDivElement).getBoundingClientRect();
        const delta = (elRect.left + elRect.width / 2) - containerCenterX;
        rootEl.scrollTo({ left: rootEl.scrollLeft + delta, behavior: "smooth" });
      }
    };

    const handleScrollEnd = () => {
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = window.setTimeout(snapToClosest, 120);
    };

    // Run once to set initial selection correctly
    handleScroll();
    rootEl.addEventListener("scroll", handleScroll, { passive: true });
    rootEl.addEventListener("scroll", handleScrollEnd, { passive: true });
    rootEl.addEventListener("wheel", handleWheel as EventListener, { passive: false });
    return () => {
      rootEl.removeEventListener("scroll", handleScroll as EventListener);
      rootEl.removeEventListener("scroll", handleScrollEnd as EventListener);
      rootEl.removeEventListener("wheel", handleWheel as EventListener);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
    };
  }, [selectedId]);

  return (
    <section id="team" className="py-20 md:py-32 bg-background scroll-mt-24 md:scroll-mt-28" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Meet Our <CurvyHighlight>Team</CurvyHighlight>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Talented professionals dedicated to your success
          </p>
        </motion.div>

        

        {/* Mobile/Tablet: Horizontal scroller */}
        <div className="relative lg:hidden">
          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 -mx-4" 
            style={{ scrollBehavior: "smooth", scrollPaddingInline: "50%" }}
          >
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, x: 30 }}
                animate={sectionInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="flex-shrink-0 w-[220px] md:w-[260px] snap-center"
              >
                <Card
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className={`h-full group transition-all duration-300 cursor-default border-none bg-transparent shadow-none ${
                    selectedId === member.id
                      ? "scale-105 opacity-100"
                      : "opacity-50 blur-[2px]"
                  }`}
                >
                  <CardHeader className="text-center p-0 bg-transparent">
                    <div
                      className={`mx-auto rounded-full overflow-hidden transition-all ${
                        selectedId === member.id ? "w-28 h-28 shadow-lg" : "w-24 h-24"
                      } relative`}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                        priority={index < 2}
                      />
                    </div>
                    <motion.div
                      initial={false}
                      animate={selectedId === member.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 24 }}
                      className="mt-4"
                    >
                      {selectedId === member.id && (
                        <>
                          <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                          <p className="text-accent font-medium">{member.role}</p>
                        </>
                      )}
                    </motion.div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-2">
            <p className="text-sm text-muted-foreground">← Swipe/scroll to explore the team →</p>
          </div>
        </div>

        {/* Desktop: show all in one row */}
        <div className="hidden lg:block">
          <div className="flex items-stretch justify-center gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 10 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="w-[200px]"
              >
                <div className="text-center">
                  <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden relative">
                    <Image src={member.image} alt={member.name} fill sizes="112px" className="object-cover" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-accent font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
