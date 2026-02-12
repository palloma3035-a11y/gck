import { motion } from "framer-motion";
import { Monitor, Gamepad2, Crown, Zap } from "lucide-react";

const plans = [
  {
    title: "PS5 Gaming",
    icon: Gamepad2,
    price: "2€",
    unit: "/hr",
    features: ["Samsung 65\" 4K TV", "DualSense Controller", "FIFA, Fortnite & More", "Comfortable seating"],
    accent: "red" as const,
  },
  {
    title: "PC Gaming",
    icon: Monitor,
    price: "1.50€",
    unit: "/hr",
    features: ["RTX 5070 Ti GPU", "Ryzen 7 9800X3D", "BenQ 500Hz Monitor", "Mechanical Keyboard & Mouse"],
    accent: "yellow" as const,
    popular: true,
  },
  {
    title: "VIP Session",
    icon: Crown,
    price: "10€",
    unit: "/5hr",
    features: ["Priority PC Station", "5 Hours Non-Stop", "Free Energy Drink", "Best seat in the house"],
    accent: "red" as const,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 md:py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] rounded-full bg-neon-red/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
            <Zap className="text-primary" size={14} />
            <span className="text-xs font-display text-primary tracking-wider uppercase">Best Value</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 gradient-gck-text">PRICING</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Affordable rates for premium gaming. No subscription needed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative bg-card border rounded-2xl p-8 text-center transition-all duration-500 group ${
                plan.popular
                  ? "border-primary/50 neon-border-yellow"
                  : "border-border hover:neon-border-red"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-gck text-xs font-display font-bold tracking-wider px-4 py-1 rounded-full uppercase">
                  Most Popular
                </div>
              )}

              {/* LED stripe top */}
              <div
                className={`absolute top-0 left-4 right-4 h-[2px] rounded-full ${
                  plan.accent === "yellow" ? "bg-primary animate-pulse-glow" : "bg-neon-red animate-pulse-glow"
                }`}
              />

              <plan.icon
                className={`mx-auto mb-4 ${plan.accent === "yellow" ? "text-primary" : "text-neon-red"}`}
                size={36}
              />
              <h3 className="font-display text-xl font-bold text-foreground mb-6">{plan.title}</h3>
              <div className="mb-6">
                <span className="text-4xl font-display font-black gradient-gck-text">{plan.price}</span>
                <span className="text-muted-foreground text-sm ml-1">{plan.unit}</span>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 justify-center">
                    <div className={`w-1.5 h-1.5 rounded-full ${plan.accent === "yellow" ? "bg-primary" : "bg-neon-red"}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
