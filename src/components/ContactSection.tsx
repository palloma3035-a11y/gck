import { motion } from "framer-motion";
import { Phone, Instagram, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 gradient-gck-text">CONTACT</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Ready to play? Visit us or get in touch.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="bg-secondary border border-border rounded-xl p-8 text-center hover:neon-border-yellow transition-all duration-500"
          >
            <Phone className="mx-auto text-primary mb-4" size={32} />
            <h3 className="font-display text-lg font-bold text-foreground mb-3">Call Us</h3>
            <a href="tel:049835545" className="block text-muted-foreground hover:text-primary transition-colors text-sm mb-1">
              049 835 545
            </a>
            <a href="tel:049362056" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
              049 362 056
            </a>
          </motion.div>

          {/* Instagram */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-secondary border border-border rounded-xl p-8 text-center hover:neon-border-red transition-all duration-500"
          >
            <Instagram className="mx-auto text-neon-red mb-4" size={32} />
            <h3 className="font-display text-lg font-bold text-foreground mb-3">Follow Us</h3>
            <a
              href="https://instagram.com/gamecenterkusha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-neon-red transition-colors text-sm"
            >
              @gamecenterkusha
            </a>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-secondary border border-border rounded-xl p-8 text-center hover:neon-border-yellow transition-all duration-500"
          >
            <MapPin className="mx-auto text-primary mb-4" size={32} />
            <h3 className="font-display text-lg font-bold text-foreground mb-3">Visit Us</h3>
            <p className="text-muted-foreground text-sm">Kusha, Kosovo</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
