"use client";
import Spline from '@splinetool/react-spline';
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen relative flex items-center justify-center text-center">

      {/* Spline Background */}
      <div className="absolute inset-0 z-0">
        <Spline scene="https://prod.spline.design/Itr64WU-AJu2YJrZ/scene.splinecode" />
      </div>

      {/* Content */}
      <div className="z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Pranav Mule
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-lg text-gray-300"
        >
          Data Engineer | Full Stack Developer | Freelancer
        </motion.p>

        <div className="mt-6 flex gap-4 justify-center">
          <button className="px-6 py-2 bg-white text-black rounded-xl hover:scale-105">
            Hire Me
          </button>
          <button className="px-6 py-2 border border-white rounded-xl hover:bg-white hover:text-black">
            View Work
          </button>
        </div>
      </div>

    </section>
  );
}