"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative w-full h-[150px] bg-pink-600 flex items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-white"
        >
          About <Link href="/" className="text-red-900 hover:text-rose-300/70 transition duration-500 ease-in-out"> HOPESTORE </Link>
        </motion.h1>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <Image
            src="/hopestore.jpg"
            alt="HOPESTORE"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-pink-700">Our Story</h2>
          <p className="mb-4 text-lg leading-relaxed">
            Welcome to <span className="font-semibold">HOPESTORE</span>, your one-stop shop for quality and trust. 
            We started with a simple vision — to bring products that not only serve your needs 
            but also bring joy and convenience into your everyday life.
          </p>
          <p className="mb-4 text-lg leading-relaxed">
            At HOPESTORE, we believe in building long-term relationships with our customers, 
            ensuring that every product we offer meets the highest standards of quality and reliability.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Our mission is simple: <span className="font-semibold text-pink-700">
              Deliver hope and happiness with every purchase.
            </span>
          </p>

          {/* ✅ Shop Now Button */}
          <Link href="/shop">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer px-6 py-3 bg-pink-600 text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition"
            >
              🛒 Shop Now
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-pink-700 mb-10">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">✨ Quality</h3>
              <p>We ensure every product is crafted with attention to detail and durability.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">🤝 Trust</h3>
              <p>We value your trust above all and work tirelessly to maintain it.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">💡 Innovation</h3>
              <p>We constantly evolve to bring you the latest trends and best solutions.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
