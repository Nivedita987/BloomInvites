import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import marigoldImage from "@/assets/images/marigold-bloom.jpg";

const CTA = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={marigoldImage}
          alt="Beautiful blooming marigold flowers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="container-custom section-padding relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">
              Start Your Journey
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6"
          >
            Ready to Create Something Beautiful?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/90 text-lg mb-10 leading-relaxed"
          >
            Let&apos;s design invitations that reflect your love story and
            commitment to the planet. Quick turnaround, premium quality, and
            endless possibilities await.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/custom-order">
              <Button
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-elevated group"
              >
                Start Custom Order
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            <Link to="/contact">
              <Button
                size="lg"
                // variant="outline"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-elevated group"
              >
                Get in Touch
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-8 text-primary-foreground/80"
          >
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-primary-foreground">
                3–5
              </p>
              <p className="text-sm">Days Delivery</p>
            </div>

            <div className="w-px bg-primary-foreground/30" />

            <div className="text-center">
              <p className="font-display text-3xl font-bold text-primary-foreground">
                500+
              </p>
              <p className="text-sm">Happy Couples</p>
            </div>

            <div className="w-px bg-primary-foreground/30" />

            <div className="text-center">
              <p className="font-display text-3xl font-bold text-primary-foreground">
                100%
              </p>
              <p className="text-sm">Eco-Friendly</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
