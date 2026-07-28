import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Users } from "lucide-react";
import heroImage from "@/assets/hero-heritage.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Heritage architecture of Ahmedabad with colorful textiles and historic buildings"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/95 via-accent/80 to-accent/40" />
        <div className="absolute inset-0 bg-pattern opacity-30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
              Celebrating Culture & Creativity
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-accent-foreground leading-tight mb-6"
          >
            Preserving Heritage,
            <br />
            <span className="text-gradient bg-gradient-to-r from-primary to-saffron bg-clip-text text-transparent">
              Nurturing Artists
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-accent-foreground/80 max-w-xl mb-8 leading-relaxed"
          >
            The Artwindow Foundation connects communities through heritage walks, 
            artist platforms, and cultural experiences in the heart of Ahmedabad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button size="xl" variant="warm" asChild>
              <Link to="/events" className="gap-2">
                <Calendar className="w-5 h-5" />
                Explore Events
              </Link>
            </Button>
            <Button size="xl" variant="cultural" className="text-accent-foreground border-accent-foreground/30 hover:bg-accent-foreground hover:text-accent" asChild>
              <Link to="/community" className="gap-2">
                <Users className="w-5 h-5" />
                Join Community
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-8 md:gap-12"
          >
            {[
              { number: "200+", label: "Events Hosted" },
              { number: "5000+", label: "Community Members" },
              { number: "50+", label: "Heritage Sites" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl md:text-4xl font-bold text-saffron">
                  {stat.number}
                </p>
                <p className="text-sm text-accent-foreground/70">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
