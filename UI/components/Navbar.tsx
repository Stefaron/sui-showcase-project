"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { WalletConnect } from "./WalletConnect";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
              aceGOLD
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 font-medium transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 font-medium transition-colors"
            >
              How It Works
            </a>
            <a
              href="#benefits"
              className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 font-medium transition-colors"
            >
              Benefits
            </a>
            <WalletConnect />
            <Link
              href="/dashboard"
              className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              Launch App
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-300"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700"
          >
            <div className="flex flex-col gap-4">
              <a
                href="#features"
                className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                How It Works
              </a>
              <a
                href="#benefits"
                className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Benefits
              </a>
              <div className="py-2">
                <WalletConnect />
              </div>
              <Link
                href="/dashboard"
                className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Launch App
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}