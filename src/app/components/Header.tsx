"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // hamburger & close icons

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full flex justify-between items-center px-8 py-6 relative">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3"
      >
        <Image
          className="rounded-full"
          src="/hopestore.jpg"
          alt="HOPESTORE Logo"
          width={50}
          height={50}
        />
        <span className="text-2xl font-extrabold text-pink-700">HOPESTORE</span>
      </motion.div>

      {/* Desktop Nav */}
      <nav className="hidden sm:flex gap-6 text-gray-700 font-medium">
        <Link href="#features" className="hover:text-pink-600 transition">
          Features
        </Link>
        <Link href="/shop" className="hover:text-pink-600 transition">
          Products
        </Link>
        <Link href="/about" className="hover:text-pink-600 transition">
          About
        </Link>
      </nav>

      {/* Mobile Hamburger */}
      <button
        className="sm:hidden text-gray-700 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-6 gap-4 text-gray-700 font-medium sm:hidden z-50"
        >
          <Link
            href="#features"
            className="hover:text-pink-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            Features
          </Link>
          <Link
            href="/shop"
            className="hover:text-pink-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            href="/about"
            className="hover:text-pink-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
        </motion.nav>
      )}
    </header>
  );
}
