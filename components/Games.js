function Games() {
  const { motion } = window.Motion;
  try {
    const games = [
      { title: 'Cyber Warriors', description: 'Fast-paced FPS action', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800' },
      { title: 'Galaxy Quest', description: 'Epic space adventure', image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800' },
      { title: 'Dragon Legends', description: 'Fantasy RPG masterpiece', image: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=800' },
      { title: 'Street Racers', description: 'High-speed racing thrills', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800' }
    ];

    return (
      <section id="games" className="py-24 relative" data-name="games" data-file="components/Games.js">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl font-bold text-center mb-16 gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Games
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map((game, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-xl cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img src={game.image} alt={game.title} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold mb-2">{game.title}</h3>
                  <p className="text-gray-300 mb-4">{game.description}</p>
                  <button className="btn-glow text-sm py-2 px-6 w-fit">Play Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Games component error:', error);
    return null;
  }
}