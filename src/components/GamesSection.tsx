import { motion } from "framer-motion";
import { Crosshair, Trophy, Target, Gamepad } from "lucide-react";

const games = [
  { name: "CS2", icon: Crosshair, color: "text-primary" },
  { name: "Fortnite", icon: Target, color: "text-neon-red" },
  { name: "FIFA", icon: Trophy, color: "text-primary" },
  { name: "& More", icon: Gamepad, color: "text-neon-red" },
];

const GamesSection = () => {
  return (
    <section id="games" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 gradient-gck-text">GAMES</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            From competitive FPS to casual multiplayer – we've got your favorite titles ready to play.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {games.map((game, i) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-secondary border border-border rounded-xl p-8 text-center cursor-default hover:neon-border-yellow transition-all duration-300"
            >
              <game.icon className={`mx-auto mb-4 ${game.color}`} size={40} />
              <h3 className="font-display text-lg font-bold text-foreground">{game.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesSection;
