function About() {
  const { motion } = window.Motion;
  try {
    const features = [
      { icon: 'palette', title: 'Creative Design', description: 'Stunning visuals that push boundaries' },
      { icon: 'trophy', title: 'Competitive Spirit', description: 'Striving for excellence in every match' },
      { icon: 'users', title: 'Community First', description: 'Building connections that last' }
    ];

    return (
      <section id="about" className="py-24 relative" data-name="about" data-file="components/About.js">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold mb-6">About <span className="gradient-text">Our Studio</span></h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're a passionate team dedicated to creating immersive gaming experiences. 
              Our mission is to innovate, inspire, and bring gamers together from around the world.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="card-glow text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center bg-purple-900 bg-opacity-50">
                  <div className={`icon-${feature.icon} text-3xl text-purple-400`}></div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('About component error:', error);
    return null;
  }
}