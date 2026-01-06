import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Leaf, Sprout, BarChart3, HelpCircle, ArrowRight } from "lucide-react";

const quickLinks = [
  {
    icon: HelpCircle,
    title: "How It Works",
    description: "Simple 4-step process from design to delivery",
    path: "/how-it-works",
    color: "from-primary to-leaf",
  },
  {
    icon: Sprout,
    title: "Seeds Info",
    description: "Learn about our embedded seed varieties",
    path: "/seeds",
    color: "from-leaf to-primary",
  },
  {
    icon: BarChart3,
    title: "Our Impact",
    description: "See the environmental difference we've made",
    path: "/impact",
    color: "from-accent to-gold",
  },
];

const QuickLinks = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-background via-secondary/30 to-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore More
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover everything about our eco-friendly invitations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickLinks.map((link, index) => (
            <motion.div
              key={link.path}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={link.path}
                className="group block p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300"
              >
                <div
                  className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                >
                  <link.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {link.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {link.description}
                </p>
                <span className="inline-flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
