"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import NextLink from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import CurvyHighlight from "./common/curvyHighlights";

const navLinks = [
  { name: "Home", to: "hero" },
  { name: "About", to: "about" },
  { name: "Services", to: "services" },
  { name: "Projects", to: "projects" },
  { name: "Process", to: "process" },
  { name: "Team", to: "team" },
  { name: "Contact", to: "contact" }
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-smooth" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <h2 className="text-2xl md:text-3xl font-bold">
              <CurvyHighlight>Vertex Digital</CurvyHighlight>
              </h2>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks
              .filter((link) => link.name !== "Contact")
              .map((link) => (
                <a
                  key={link.to}
                  href={`#${link.to}`}
                  className="text-foreground hover:text-accent cursor-pointer transition-colors font-medium"
                >
                  {link.name}
                </a>
              ))}
            <NextLink
              href="/faqs"
              className="text-foreground hover:text-accent cursor-pointer transition-colors font-medium"
            >
              FAQs
            </NextLink>
            <a
              href="#contact"
              className="text-foreground hover:text-accent cursor-pointer transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-3">
                {navLinks
                  .filter((link) => link.name !== "Contact")
                  .map((link) => (
                    <a
                      key={link.to}
                      href={`#${link.to}`}
                      className="block py-2 text-foreground hover:text-accent cursor-pointer transition-colors font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  ))}
                <NextLink
                  href="/faqs"
                  className="block py-2 text-foreground hover:text-accent cursor-pointer transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  FAQs
                </NextLink>
                <a
                  href="#contact"
                  className="block py-2 text-foreground hover:text-accent cursor-pointer transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
