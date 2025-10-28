function Events() {
  const { motion } = window.Motion;
  try {
    const events = [
      { title: 'eSports Cup 2025', date: 'March 15-20, 2025', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800' },
      { title: 'Gamer Jam', date: 'April 5-7, 2025', image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800' },
      { title: 'Live Tournament', date: 'May 10, 2025', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800' }
    ];

    return (
      <section id="events" className="py-24 relative overflow-hidden" data-name="events" data-file="components/Events.js">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl font-bold text-center mb-16 gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Upcoming Events
          </motion.h2>

          <div className="flex overflow-x-auto space-x-6 pb-8 scrollbar-hide">
            {events.map((event, index) => (
              <motion.div
                key={index}
                className="min-w-[400px] relative rounded-xl overflow-hidden"
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <img src={event.image} alt={event.title} className="w-full h-72 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-3xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-300 mb-4">{event.date}</p>
                  <button className="btn-glow text-sm py-2 px-6 w-fit">Register Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Events component error:', error);
    return null;
  }
}