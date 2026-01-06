import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Sun, Droplets, Calendar, Clock, ArrowRight } from "lucide-react";
import marigoldImage from "@/assets/images/marigold-bloom.jpg";

const seeds = [
  {
    name: "Marigold",
    scientificName: "Tagetes",
    description:
      "The most auspicious flower for Indian weddings! Vibrant orange and yellow blooms that symbolize positivity and new beginnings.",
    plantingSeason: "February - March, June - July",
    germination: "5-7 days",
    sunlight: "Full sun",
    watering: "Moderate",
    specialNote: "Perfect for puja and traditional ceremonies",
  },
  {
    name: "Basil (Tulsi)",
    scientificName: "Ocimum basilicum",
    description:
      "Sacred herb revered in Indian culture. Aromatic leaves perfect for cooking and religious purposes.",
    plantingSeason: "March - April, October",
    germination: "7-14 days",
    sunlight: "Full to partial sun",
    watering: "Regular",
    specialNote: "Considered sacred and auspicious in Indian homes",
  },
  {
    name: "Coriander (Dhaniya)",
    scientificName: "Coriandrum sativum",
    description:
      "Essential culinary herb used in every Indian kitchen. Fresh, fragrant leaves for cooking.",
    plantingSeason: "October - February",
    germination: "10-14 days",
    sunlight: "Partial shade",
    watering: "Moderate",
    specialNote: "Kitchen garden essential",
  },
  {
    name: "Wildflower Mix",
    scientificName: "Various species",
    description:
      "A beautiful blend of native wildflowers including cosmos, zinnias, and sunflowers for a cottage garden feel.",
    plantingSeason: "February - April",
    germination: "7-21 days",
    sunlight: "Full sun",
    watering: "Low to moderate",
    specialNote: "Attracts butterflies and bees",
  },
  {
    name: "Chamomile",
    scientificName: "Matricaria chamomilla",
    description:
      "Delicate daisy-like flowers with calming properties. Perfect for tea gardens and relaxation.",
    plantingSeason: "March - April, September",
    germination: "10-14 days",
    sunlight: "Full to partial sun",
    watering: "Moderate",
    specialNote: "Great for herbal tea",
  },
  {
    name: "Lavender",
    scientificName: "Lavandula",
    description:
      "Fragrant purple flowers known for their calming scent. Elegant and aromatic addition to any garden.",
    plantingSeason: "March - May",
    germination: "14-21 days",
    sunlight: "Full sun",
    watering: "Low",
    specialNote: "Natural air freshener",
  },
];

const SeedsInfo = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={marigoldImage}
            alt="Blooming flowers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="text-primary font-medium mb-4 block">Seed Varieties</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Choose Your <span className="text-primary italic">Bloom</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Each invitation is embedded with carefully selected seeds. Choose the variety 
              that best represents your celebration and suits your local climate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Seeds Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {seeds.map((seed, index) => (
              <motion.div
                key={seed.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-botanical p-8"
              >
                <div className="mb-6">
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-1">
                    {seed.name}
                  </h3>
                  <p className="text-sm text-muted-foreground italic">{seed.scientificName}</p>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">{seed.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-sm text-foreground">
                      <strong>Season:</strong> {seed.plantingSeason}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <Clock className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-sm text-foreground">
                      <strong>Germination:</strong> {seed.germination}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <Sun className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-sm text-foreground">
                      <strong>Sunlight:</strong> {seed.sunlight}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <Droplets className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-sm text-foreground">
                      <strong>Watering:</strong> {seed.watering}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-primary font-medium">💚 {seed.specialNote}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Growing Tips */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Growing Tips for Success
            </h2>
            <p className="text-muted-foreground text-lg">
              Follow these simple tips to ensure your planted invitations flourish into 
              beautiful blooms.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: "🌱", title: "Use Quality Soil", desc: "Use loose, well-draining potting soil. Add compost for extra nutrients." },
              { icon: "💧", title: "Consistent Moisture", desc: "Keep soil moist but not waterlogged. A spray bottle works great for gentle watering." },
              { icon: "☀️", title: "Right Light", desc: "Place in appropriate sunlight based on the seed type. Most flowers love full sun!" },
            ].map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{tip.icon}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{tip.title}</h3>
                <p className="text-muted-foreground text-sm">{tip.desc}</p>
              </motion.div>
            ))}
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
              Can't Decide? We'll Help!
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our team can recommend the perfect seed variety based on your wedding date, 
              location, and personal preferences.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                Get Expert Advice
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default SeedsInfo;
