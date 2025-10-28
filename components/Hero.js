function Hero() {
  const { motion } = window.Motion;
  try {
    return (
      <section id="home" className="min-h-screen flex items-center justify-center relative" data-name="hero" data-file="components/Hero.js">
        <div className="container mx-auto px-6 text-center">
          <motion.h1
            className="text-6xl md:text-8xl font-black mb-6 text-shadow"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Level Up Your <span className="gradient-text">Game</span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to Free Gamer Studio — where passion meets power.
          </motion.p>
          
          <motion.button
            className="btn-glow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join the Battle
          </motion.button>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}