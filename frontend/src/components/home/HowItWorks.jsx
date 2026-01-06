import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Palette,
  CheckCircle,
  Printer,
  Flower2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import plantingImage from "@/assets/images/planting-seed.jpg";

const steps = [
  {
    icon: Palette,
    step: "01",
    title: "Choose Your Design",
    description:
      "Browse our collection of traditional and modern designs, or share your vision for a custom creation.",
  },
  {
    icon: CheckCircle,
    step: "02",
    title: "Approve Layout",
    description:
      "We'll send you a digital proof. Review and approve, or request revisions until it's perfect.",
  },
  {
    icon: Printer,
    step: "03",
    title: "Printed on Seed Paper",
    description:
      "Your invitations are printed on handmade seed paper embedded with your choice of seeds.",
  },
  {
    icon: Flower2,
    step: "04",
    title: "Plant & Grow",
    description:
      "After your celebration, guests plant the paper and watch flowers or herbs bloom!",
  },
];

const HowItWorks = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium mb-4 block">
                Simple Process
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                How It Works
              </h2>
              <p className="text-muted-foreground text-lg mb-10">
                From design to delivery, we make it easy to create sustainable
                invitations that leave a lasting impact.
              </p>
            </motion.div>

            <div className="space-y-6">
              {steps.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-5 group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                      <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-medium text-primary">
                        {item.step}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10"
            >
              <Link to="/how-it-works">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={plantingImage}
                alt="Hands planting seed paper"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-background/95 backdrop-blur-sm rounded-2xl p-6 shadow-card">
                  <p className="font-display text-xl font-semibold text-foreground mb-2">
                    From Invitation to Garden
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Watch your love story grow as guests plant your invitations
                    and nurture new life.
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative blobs */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
