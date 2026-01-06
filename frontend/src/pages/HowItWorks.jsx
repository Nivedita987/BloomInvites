import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Palette, CheckCircle, Printer, Flower2, ArrowRight, MessageCircle, Truck, Droplets, Sun } from "lucide-react";
import plantingImage from "@/assets/images/planting-seed.jpg";
import marigoldImage from "@/assets/images/marigold-bloom.jpg";

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBQbGFjZWhvbGRlcjwvdGV4dD48L3N2Zz4=";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Share Your Vision",
    description: "Tell us about your wedding theme, colors, and style preferences. Browse our design collection or describe your dream invitation.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Design Creation",
    description: "Our designers craft a custom invitation based on your requirements. Choose from traditional Indian motifs to modern minimalist styles.",
  },
  {
    icon: CheckCircle,
    number: "03",
    title: "Review & Approve",
    description: "Receive a digital proof within 48 hours. Request unlimited revisions until the design is exactly as you envisioned.",
  },
  {
    icon: Printer,
    number: "04",
    title: "Premium Printing",
    description: "Once approved, your invitations are printed on handmade seed paper embedded with your chosen seeds using eco-friendly inks.",
  },
  {
    icon: Truck,
    number: "05",
    title: "Fast Delivery",
    description: "Your beautiful invitations are carefully packaged and delivered to your doorstep within 3-5 business days across India.",
  },
  {
    icon: Flower2,
    number: "06",
    title: "Plant & Grow",
    description: "After your celebration, guests plant the paper and watch it bloom into beautiful flowers or fragrant herbs!",
  },
];

const plantingSteps = [
  {
    icon: Droplets,
    title: "Soak",
    description: "Place the seed paper in water for 4-6 hours to soften",
  },
  {
    icon: Flower2,
    title: "Plant",
    description: "Tear into pieces and plant 1/4 inch deep in soil",
  },
  {
    icon: Droplets,
    title: "Water",
    description: "Keep soil moist but not waterlogged",
  },
  {
    icon: Sun,
    title: "Watch",
    description: "Seedlings emerge in 7-21 days depending on the seed type",
  },
];

const HowItWorksPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary font-medium mb-4 block">The Process</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              From Design to <span className="text-primary italic">Bloom</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Creating your sustainable wedding invitations is simple and seamless. 
              Here's how we bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-8 relative"
                >
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 pb-8 border-b border-border last:border-0">
                    <span className="text-sm font-medium text-primary mb-2 block">
                      Step {step.number}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Planting Instructions */}
      <section className="section-padding bg-primary/5">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium mb-4 block">Planting Guide</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                How to Plant Your Invitation
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Every invitation comes with a beautiful planting guide card. Here's the simple 
                process to turn your invitation into a blooming garden.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {plantingSteps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="card-botanical p-6"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src={plantingImage}
                  alt="Hands planting seed paper"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl overflow-hidden shadow-elevated w-48 h-48">
                <img
                  src={marigoldImage}
                  alt="Blooming marigold flowers"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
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
              Ready to Begin?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Start your journey towards sustainable wedding stationery today. 
              We're here to guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/custom-order">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                  Start Your Order
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HowItWorksPage;
