import { motion } from "framer-motion";
import { Monitor, Cpu, Gamepad2, Tv, Zap } from "lucide-react";
import ps5Setup from "@/assets/ps5-setup.jpg";
import pcSetup from "@/assets/pc-setup.jpg";

const specs = [
  { icon: Cpu, label: "Ryzen 7 9800X3D", desc: "Next-gen CPU power" },
  { icon: Monitor, label: "RTX 5070 Ti", desc: "Ray tracing beast" },
  { icon: Zap, label: "BenQ 500Hz", desc: "Ultra-low latency" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

const SetupSection = () => {
  return (
    <section id="setup" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 gradient-gck-text">
            SETUP & EQUIPMENT
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Top-tier hardware for the ultimate gaming experience. High FPS, smooth gameplay, zero compromise.
          </p>
        </motion.div>

        {/* Two columns: PS5 + PC */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* PS5 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-xl overflow-hidden border border-border hover:neon-border-red transition-all duration-500"
          >
            <img src={ps5Setup} alt="PS5 Setup" className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Gamepad2 className="text-neon-red" size={24} />
                <h3 className="font-display text-xl font-bold text-foreground">PlayStation 5</h3>
              </div>
              <p className="text-muted-foreground text-sm">Samsung 65" 4K TV • DualSense controllers • Premium console gaming</p>
            </div>
          </motion.div>

          {/* PC */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-xl overflow-hidden border border-border hover:neon-border-yellow transition-all duration-500"
          >
            <img src={pcSetup} alt="PC Setup" className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Tv className="text-primary" size={24} />
                <h3 className="font-display text-xl font-bold text-foreground">Gaming PCs</h3>
              </div>
              <p className="text-muted-foreground text-sm">500Hz monitors • RTX 5070 Ti • Built for competitive gaming</p>
            </div>
          </motion.div>
        </div>

        {/* Specs row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-card border border-border rounded-xl p-6 text-center hover:neon-border-yellow transition-all duration-500"
            >
              <spec.icon className="mx-auto text-primary mb-3" size={32} />
              <h4 className="font-display text-lg font-bold text-foreground">{spec.label}</h4>
              <p className="text-muted-foreground text-sm mt-1">{spec.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SetupSection;
