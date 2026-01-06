import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

import seedPaperImage from "@/assets/images/seed-paper-close.jpg";
import thankYouCard from "@/assets/images/thank-you-card.jpg";
import giftTags from "@/assets/images/gift-tags.jpg";
import corporateGifts from "@/assets/images/corporate-gifts.jpg";

const products = [
  {
    title: "Wedding Invitations",
    description:
      "Beautiful plantable invitations perfect for Indian weddings, from traditional to contemporary designs.",
    image: seedPaperImage,
    link: "/products",
  },
  {
    title: "Thank You Cards",
    description:
      "Express gratitude with eco-friendly cards that guests can plant as a token of appreciation.",
    image: thankYouCard,
    link: "/products",
  },
  {
    title: "Gift Tags & Bookmarks",
    description:
      "Small plantable keepsakes perfect for wedding favors and guest gifts.",
    image: giftTags,
    link: "/products",
  },
  {
    title: "Corporate Eco-Gifting",
    description:
      "Sustainable business cards, notebooks, and promotional materials for eco-conscious brands.",
    image: corporateGifts,
    link: "/products",
  },
];

const Products = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">
            Our Products
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sustainable Stationery Collection
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every piece is crafted with care, designed to celebrate your moments
            while nurturing the environment.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Link to={product.link} className="block">
                <div className="card-botanical overflow-hidden h-[400px] flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 flex-1">
                      {product.description}
                    </p>

                    <span className="inline-flex items-center text-primary font-medium group-hover:gap-3 transition-all">
                      Explore Collection
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/products">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 group"
            >
              View All Products
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
