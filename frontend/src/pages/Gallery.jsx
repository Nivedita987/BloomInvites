import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { X } from "lucide-react";

import galleryCards from "/src/assets/images/gallery-cards.jpg";
import seedPaperClose from "/src/assets/images/seed-paper-close.jpg";
import thankYouCard from "/src/assets/images/thank-you-card.jpg";
import giftTags from "/src/assets/images/gift-tags.jpg";
import corporateGifts from "/src/assets/images/corporate-gifts.jpg";
import plantingSeed from "/src/assets/images/planting-seed.jpg";
import marigoldBloom from "/src/assets/images/marigold-bloom.jpg";

const categories = ["All", "Invitations", "Cards", "Process", "Blooms"];

const galleryItems = [
  { id: 1, src: galleryCards, alt: "Wedding invitation flat lay", category: "Invitations" },
  { id: 2, src: seedPaperClose, alt: "Seed paper texture close-up", category: "Process" },
  { id: 3, src: thankYouCard, alt: "Thank you card design", category: "Cards" },
  { id: 4, src: giftTags, alt: "Gift tags collection", category: "Cards" },
  { id: 5, src: corporateGifts, alt: "Corporate gifting products", category: "Cards" },
  { id: 6, src: galleryCards, alt: "Indian wedding card designs", category: "Invitations" },
  { id: 7, src: plantingSeed, alt: "Planting seed paper", category: "Process" },
  { id: 8, src: marigoldBloom, alt: "Blooming marigold flowers", category: "Blooms" },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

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
              Our Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              See Our Work <span className="text-primary italic">Bloom</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Browse through our collection of beautiful seed paper products,
              from elegant wedding invitations to the flowers they become.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(item)}
                >
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-card">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground text-center">
                    {item.alt}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-md p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 p-2 text-background hover:text-background/80"
              >
                <X className="w-8 h-8" />
              </button>

              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-2xl shadow-elevated"
              />
              <p className="text-center text-background/80 mt-4">
                {selectedImage.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;
