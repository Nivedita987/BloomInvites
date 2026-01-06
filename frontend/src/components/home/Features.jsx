import { motion } from "framer-motion";
import { Leaf, Heart, Truck, Palette, Recycle, Award } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Plantable",
    description:
      "Every invitation is made from seed paper that grows into beautiful flowers or herbs.",
  },
  {
    icon: Heart,
    title: "Handcrafted with Love",
    description:
      "Each piece is carefully crafted to reflect the beauty and uniqueness of your celebration.",
  },
  {
    icon: Palette,
    title: "Fully Customizable",
    description:
      "Choose from traditional Indian designs to modern minimalist styles, tailored to your vision.",
  },
  {
    icon: Recycle,
    title: "Zero Waste",
    description:
      "No paper goes to waste. After the celebration, your invites become a living memory.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Quick turnaround with delivery in 3–5 days after design approval across India.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description:
      "High-quality printing on textured seed paper that looks and feels luxurious.",
  },
];

const Features = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Where Tradition Meets Sustainability
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine the rich heritage of Indian weddings with eco-conscious
            innovation, creating invitations that honor both your culture and
            the planet.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group card-botanical p-8 hover:shadow-elevated transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
