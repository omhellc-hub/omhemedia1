import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <div className="text-center py-20 bg-gradient-to-r from-spotifyGreen to-spotifyBlack">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="text-4xl font-bold"
      >
        Grow Your Music with OMHE Media 🚀
      </motion.h1>
      <p className="mt-4 text-lg">
        Boost your Spotify streams, expand your audience, and make your mark.
      </p>
    </div>
  )
}
