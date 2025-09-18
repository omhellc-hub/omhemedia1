import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-gradient-spotify text-white flex items-center justify-center min-h-screen overflow-hidden">
      <div className="text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Grow Your Music with OMHE Media 🚀
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-lg md:text-xl"
        >
          Boost your Spotify streams, expand your audience, and make your mark.
        </motion.p>
      </div>
    </section>
  );
}
