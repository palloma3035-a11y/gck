import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const hours = [
  { day: "Monday – Thursday", time: "14:00 – 00:00" },
  { day: "Friday", time: "14:00 – 02:00" },
  { day: "Saturday", time: "12:00 – 02:00" },
  { day: "Sunday", time: "12:00 – 00:00" },
];

const WorkingHoursSection = () => {
  return (
    <section id="hours" className="py-24 md:py-32 bg-card relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-neon-red/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 gradient-gck-text">WORKING HOURS</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Open every day. Late-night sessions on weekends.
          </p>
        </motion.div>

        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-secondary border border-border rounded-2xl p-8 relative overflow-hidden"
          >
            {/* LED top bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] gradient-gck animate-pulse-glow" />

            <Clock className="mx-auto text-primary mb-6" size={36} />

            <div className="space-y-4">
              {hours.map((h, i) => (
                <motion.div
                  key={h.day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
                >
                  <span className="text-foreground font-medium text-sm">{h.day}</span>
                  <span className="font-display text-sm font-bold text-primary tracking-wider">{h.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkingHoursSection;
