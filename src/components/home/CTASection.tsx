import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Users, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-accent text-accent-foreground relative overflow-hidden">
      {/* Decorative Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-10" />

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-saffron/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-12 h-12 text-saffron mx-auto mb-6" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Be Part of the
            <span className="text-saffron"> Cultural Movement</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-accent-foreground/80 mb-10 max-w-2xl mx-auto"
          >
            Whether you want to volunteer, donate, or simply join our community events,
            there's a place for you at The Artwindow Foundation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button size="xl" variant="warm" asChild>
              <Link to="/community" className="gap-2">
                <Users className="w-5 h-5" />
                Join as Member
              </Link>
            </Button>
            <Button
              size="xl"
              variant="cultural"
              className="text-accent-foreground border-accent-foreground/30 hover:bg-accent-foreground hover:text-accent"
              asChild
            >
              <Link to="/donate" className="gap-2">
                <Heart className="w-5 h-5" />
                Make a Donation
              </Link>
            </Button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-accent-foreground/10"
          >
            {[
              { title: "Free Events", description: "Most of our events are free for community members" },
              { title: "Artist Support", description: "Platforms for emerging artists to showcase talent" },
              { title: "Heritage Preservation", description: "Contributing to cultural documentation" },
            ].map((feature) => (
              <div key={feature.title} className="text-center">
                <h4 className="font-semibold text-accent-foreground mb-2">{feature.title}</h4>
                <p className="text-sm text-accent-foreground/60">{feature.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
