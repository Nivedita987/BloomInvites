import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: [
      "123 Green Street, Koregaon Park",
      "Pune, Maharashtra 411001",
      "India",
    ],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 98765 43210", "+91 87654 32109"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@bloominvites.com", "orders@bloominvites.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Sat: 10:00 AM - 7:00 PM", "Sunday: Closed"],
  },
];

const faqs = [
  {
    question: "What is the minimum order quantity?",
    answer:
      "Our minimum order quantity varies by product. Wedding invitations start at 50 pieces.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Once your design is approved, delivery takes 3–5 business days across India.",
  },
  {
    question: "Can I see a sample before ordering?",
    answer:
      "Yes! We offer sample kits for ₹299, adjustable against your final order.",
  },
  {
    question: "What seeds are embedded in the paper?",
    answer:
      "We offer Marigold, Tulsi, Coriander, Wildflower Mix, Chamomile, and Lavender.",
  },
  {
    question: "How do guests plant the invitations?",
    answer:
      "Soak the paper in water for 4–6 hours, plant it shallowly, and keep moist.",
  },
  {
    question: "Do you offer custom designs?",
    answer:
      "Absolutely! Share your vision and our design team will create something unique.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cards, UPI, bank transfers, and PayPal.",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    toast.success("Message sent! We'll get back to you within 24 hours.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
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
              Get in Touch
            </span>

            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              We'd Love to <span className="text-primary italic">Hear</span> From You
            </h1>

            <p className="text-muted-foreground text-lg">
              Have questions or want to discuss a custom order? We're here to help!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <motion.div className="lg:col-span-2">
            <div className="card-botanical p-8">
              <h2 className="text-2xl font-semibold mb-6">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>Your Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label>Email *</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>Phone</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label>Subject *</Label>
                    <Input
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label>Message *</Label>
                  <Textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div className="space-y-6">
            {contactInfo.map((info) => (
              <div key={info.title} className="card-botanical p-6">
                <div className="flex gap-4">
                  <info.icon className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-semibold mb-2">{info.title}</h3>
                    {info.details.map((d, i) => (
                      <p key={i} className="text-sm text-muted-foreground">
                        {d}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 rounded-xl"
            >
              <MessageCircle /> Chat on WhatsApp
            </a> */}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom max-w-3xl">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
