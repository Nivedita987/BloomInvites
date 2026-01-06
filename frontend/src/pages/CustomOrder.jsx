import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Send, Check, Phone } from "lucide-react";
import { toast } from "sonner";

const products = [
  "Wedding Invitations",
  "Thank You Cards",
  "Gift Tags & Bookmarks",
  "RSVP Cards",
  "Complete Suite",
  "Corporate Gifting",
  "Other",
];

const seedOptions = [
  "Marigold",
  "Basil (Tulsi)",
  "Coriander",
  "Wildflower Mix",
  "Chamomile",
  "Lavender",
  "Not Sure - Need Advice",
];

const quantities = ["25-50", "50-100", "100-200", "200-500", "500+"];

const CustomOrder = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    weddingDate: "",
    product: "",
    quantity: "",
    seed: "",
    theme: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    toast.success("Order inquiry submitted! We'll contact you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      weddingDate: "",
      product: "",
      quantity: "",
      seed: "",
      theme: "",
      message: "",
    });
  };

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
              Start Your Order
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Let's Create Something{" "}
              <span className="text-primary italic">Beautiful</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Share your vision with us, and we'll craft sustainable invitations
              that perfectly capture your celebration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Order Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      required
                      className="bg-card"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="your@email.com"
                      required
                      className="bg-card"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      required
                      className="bg-card"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weddingDate">Wedding Date</Label>
                    <div className="relative">
                      <Input
                        id="weddingDate"
                        type="date"
                        value={formData.weddingDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            weddingDate: e.target.value,
                          })
                        }
                        className="bg-card"
                      />
                      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Product Type *</Label>
                    <Select
                      value={formData.product}
                      onValueChange={(value) =>
                        setFormData({ ...formData, product: value })
                      }
                    >
                      <SelectTrigger className="bg-card">
                        <SelectValue placeholder="Select product" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product} value={product}>
                            {product}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Quantity *</Label>
                    <Select
                      value={formData.quantity}
                      onValueChange={(value) =>
                        setFormData({ ...formData, quantity: value })
                      }
                    >
                      <SelectTrigger className="bg-card">
                        <SelectValue placeholder="Select quantity" />
                      </SelectTrigger>
                      <SelectContent>
                        {quantities.map((qty) => (
                          <SelectItem key={qty} value={qty}>
                            {qty} pieces
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Seed Preference</Label>
                    <Select
                      value={formData.seed}
                      onValueChange={(value) =>
                        setFormData({ ...formData, seed: value })
                      }
                    >
                      <SelectTrigger className="bg-card">
                        <SelectValue placeholder="Select seed type" />
                      </SelectTrigger>
                      <SelectContent>
                        {seedOptions.map((seed) => (
                          <SelectItem key={seed} value={seed}>
                            {seed}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="theme">Wedding Theme / Colors</Label>
                    <Input
                      id="theme"
                      value={formData.theme}
                      onChange={(e) =>
                        setFormData({ ...formData, theme: e.target.value })
                      }
                      placeholder="e.g., Traditional Marathi, Royal Blue & Gold"
                      className="bg-card"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Details</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={5}
                    className="bg-card"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Submit Order Inquiry
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="card-botanical p-8">
                <h3 className="font-display text-xl font-semibold mb-6">
                  What Happens Next?
                </h3>
                {[
                  "We'll contact you within 24 hours",
                  "Finalize design",
                  "Receive proof",
                  "Production begins",
                  "Delivery in 3-5 days",
                ].map((step, i) => (
                  <div key={i} className="flex gap-3 mb-3">
                    <Check className="w-4 h-4 text-primary" />
                    <p className="text-sm text-muted-foreground">{step}</p>
                  </div>
                ))}
              </div>

              <div className="card-botanical p-8 bg-primary/5">
                <h3 className="text-xl font-semibold mb-4">Prefer to Call?</h3>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-primary font-medium"
                >
                  <Phone className="w-5 h-5" />
                  +91 98765 43210
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CustomOrder;
