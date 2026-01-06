import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import seedPaperImage from "@/assets/images/seed-paper-close.jpg";
import thankYouCard from "@/assets/images/thank-you-card.jpg";
import giftTags from "@/assets/images/gift-tags.jpg";
import corporateGifts from "@/assets/images/corporate-gifts.jpg";
import galleryCards from "@/assets/images/gallery-cards.jpg";

const products = [
  {
    id: 1,
    title: "Wedding Invitations",
    subtitle: "The Heart of Your Celebration",
    description:
      "Beautiful plantable invitations designed for Indian weddings. Choose from traditional Maharashtrian, South Indian, Punjabi, or contemporary designs.",
    image: seedPaperImage,
    features: [
      "Custom design matching your wedding theme",
      "Choice of 5+ seed varieties",
      "Premium printing quality",
      "Envelope included",
      "Minimum order: 50 pieces",
    ],
    price: "Starting from ₹45/piece",
  },
  {
    id: 2,
    title: "Thank You Cards",
    subtitle: "Gratitude That Grows",
    description:
      "Express your appreciation with eco-friendly thank you cards. Perfect for post-wedding acknowledgments or wedding favors.",
    image: thankYouCard,
    features: [
      "Personalized messages",
      "Multiple size options",
      "Matching wedding theme",
      "Bulk discounts available",
      "Minimum order: 25 pieces",
    ],
    price: "Starting from ₹25/piece",
  },
  {
    id: 3,
    title: "Gift Tags & Bookmarks",
    subtitle: "Small Gestures, Big Impact",
    description:
      "Plantable gift tags and bookmarks perfect for wedding favors, return gifts, or adding a sustainable touch to your celebration.",
    image: giftTags,
    features: [
      "Multiple shapes available",
      "Jute or silk ribbon options",
      "Custom printing",
      "Perfect as wedding favors",
      "Minimum order: 50 pieces",
    ],
    price: "Starting from ₹15/piece",
  },
  {
    id: 4,
    title: "RSVP & Information Cards",
    subtitle: "Complete Your Suite",
    description:
      "Matching RSVP cards, menu cards, and venue information inserts to complete your wedding stationery collection.",
    image: galleryCards,
    features: [
      "Cohesive design language",
      "QR code integration",
      "Multiple insert options",
      "Coordinating colors",
      "Minimum order: 50 pieces",
    ],
    price: "Starting from ₹20/piece",
  },
  {
    id: 5,
    title: "Corporate Eco-Gifting",
    subtitle: "Sustainable Business Solutions",
    description:
      "Plantable business cards, notebooks, promotional materials, and corporate gifts for eco-conscious brands and events.",
    image: corporateGifts,
    features: [
      "Brand customization",
      "Bulk corporate orders",
      "Multiple product options",
      "Custom packaging",
      "Contact for MOQ",
    ],
    price: "Custom pricing",
  },
];

const Products = () => {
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
            <span className="text-primary font-medium mb-4 block">
              Our Collection
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Sustainable <span className="text-primary italic">Stationery</span>{" "}
              for Every Occasion
            </h1>
            <p className="text-muted-foreground text-lg">
              From elegant wedding invitations to corporate gifting solutions,
              discover our complete range of plantable seed paper products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products List */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="rounded-3xl overflow-hidden shadow-elevated">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-[400px] object-cover"
                    />
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="text-primary font-medium mb-2 block">
                    {product.subtitle}
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {product.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-6">
                    <p className="font-display text-2xl font-semibold text-primary">
                      {product.price}
                    </p>
                    <Link to="/custom-order">
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                        Order Now
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Design CTA */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Don't See What You're Looking For?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We love creating custom designs! Share your vision with us, and we'll bring it
              to life on sustainable seed paper.
            </p>
            <Link to="/custom-order">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Request Custom Design
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
