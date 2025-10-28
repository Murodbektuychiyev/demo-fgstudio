function Contact() {
  const { motion } = window.Motion;
  const { useState } = React;
  try {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
      e.preventDefault();
      alert('Thanks for reaching out! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    };

    const socials = [
      { name: 'Discord', icon: 'message-circle', url: '#' },
      { name: 'Twitch', icon: 'tv', url: '#' },
      { name: 'Youtube', icon: 'youtube', url: '#' },
      { name: 'Instagram', icon: 'instagram', url: '#' }
    ];

    return (
      <section id="contact" className="py-24 relative" data-name="contact" data-file="components/Contact.js">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl font-bold text-center mb-8 gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Join Our Community!
          </motion.h2>

          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {socials.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                className="w-16 h-16 rounded-full flex items-center justify-center bg-purple-900 bg-opacity-50 hover:bg-opacity-80 transition-all"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.2 }}
              >
                <div className={`icon-${social.icon} text-2xl text-purple-400`}></div>
              </motion.a>
            ))}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto card-glow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full mb-4 px-6 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:border-purple-500 outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full mb-4 px-6 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:border-purple-500 outline-none"
              required
            />
            <textarea
              placeholder="Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full mb-6 px-6 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:border-purple-500 outline-none h-32"
              required
            />
            <button type="submit" className="btn-glow w-full">Send Message</button>
          </motion.form>

          <div className="text-center mt-16 text-gray-400">
            <p>© 2025 Free Gamer Studio – All Rights Reserved.</p>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Contact component error:', error);
    return null;
  }
}