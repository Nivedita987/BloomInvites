import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Leaf, TreeDeciduous, Flower2, Recycle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const impactStats = [
  {
    icon: Leaf,
    value: 50000,
    suffix: "+",
    label: "Trees Saved",
    description: "By using recycled materials instead of virgin paper",
  },
  {
    icon: Flower2,
    value: 1000000,
    suffix: "+",
    label: "Plants Grown",
    description: "From our planted invitations across India",
  },
  {
    icon: Recycle,
    value: 0,
    suffix: "",
    label: "Waste to Landfill",
    description: "Every product is 100% biodegradable or plantable",
  },
  {
    icon: TreeDeciduous,
    value: 5000,
    suffix: "kg",
    label: "CO₂ Offset",
    description: "Estimated carbon offset from new plant growth",
  },
];

const AnimatedCounter = ({ value, suffix }) => {
  const [isVisible, setIsVisible] = useState(false);
  const spring = useSpring(0, { stiffness: 50, damping: 30 });
  const display = useTransform(spring, (v) => Math.floor(v).toLocaleString());

  useEffect(() => {
    if (isVisible) {
      spring.set(value);
    }
  }, [isVisible, value, spring]);

  return (
    <motion.span
      onViewportEnter={() => setIsVisible(true)}
      className="font-display text-5xl md:text-6xl font-bold text-primary"
    >
      <motion.span>{display}</motion.span>
      {suffix}
    </motion.span>
  );
};

const Impact = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary-foreground/80 font-medium mb-4 block">
              Sustainability Impact
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Every Invitation <span className="italic">Counts</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              See the real environmental impact we're creating together. Every plantable 
              invitation is a step towards a greener planet.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-botanical p-10 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <h3 className="font-display text-xl font-semibold text-foreground mt-4 mb-2">
                  {stat.label}
                </h3>
                <p className="text-muted-foreground">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Calculate */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                How We Measure Impact
              </h2>
              <p className="text-muted-foreground text-lg">
                Transparency is important to us. Here's how we calculate our environmental impact.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-2xl font-bold text-primary-foreground">1</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  Paper Saved
                </h3>
                <p className="text-muted-foreground text-sm">
                  Each invitation uses recycled paper instead of virgin pulp, saving approximately 
                  100g of wood per card.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-2xl font-bold text-primary-foreground">2</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  Seeds Planted
                </h3>
                <p className="text-muted-foreground text-sm">
                  Based on customer feedback, approximately 60% of our invitations are planted, 
                  with an 80% germination success rate.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-2xl font-bold text-primary-foreground">3</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  Carbon Offset
                </h3>
                <p className="text-muted-foreground text-sm">
                  We estimate carbon offset based on average plant growth and CO₂ absorption 
                  rates for each seed type.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Join the Movement */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Join the Movement
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Every wedding celebration is an opportunity to make a positive impact. 
              Choose sustainable invitations and be part of the change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/custom-order">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                  Start Your Order
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Learn About Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Share Impact */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-botanical p-10 max-w-4xl mx-auto text-center"
          >
            <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
              Share Your Impact Story
            </h3>
            <p className="text-muted-foreground mb-6">
              Did your invitations bloom into a beautiful garden? We'd love to see! 
              Tag us on Instagram with #BloomInvites to be featured.
            </p>
            <a
              href="https://instagram.com/bloominvites"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              @bloominvites
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Impact;
