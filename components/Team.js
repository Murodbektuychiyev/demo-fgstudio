function Team() {
  const { motion } = window.Motion;
  try {
    const members = [
      { name: 'ShadowStrike', role: 'Lead Developer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=shadow' },
      { name: 'NeonQueen', role: 'Creative Director', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=neon' },
      { name: 'ByteMaster', role: 'Game Designer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=byte' },
      { name: 'PixelDragon', role: 'Pro Streamer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pixel' }
    ];

    return (
      <section id="team" className="py-24 relative" data-name="team" data-file="components/Team.js">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl font-bold text-center mb-16 gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Team
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {members.map((member, index) => (
              <motion.div
                key={index}
                className="card-glow text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <img src={member.avatar} alt={member.name} className="w-32 h-32 mx-auto mb-4 rounded-full border-4 border-purple-500" />
                <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                <p className="text-purple-400">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Team component error:', error);
    return null;
  }
}