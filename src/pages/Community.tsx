import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Users, Shield, Star, Heart, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const membershipTiers = [
  {
    name: "Community Member",
    price: "Free",
    description: "Join our community and participate in events",
    features: [
      "Access to free events",
      "Event notifications",
      "Community forum access",
      "Monthly newsletter",
    ],
    cta: "Join Free",
    popular: false,
  },
  {
    name: "Volunteer",
    price: "Free",
    description: "Help organize and run our cultural programs",
    features: [
      "All Community Member benefits",
      "Behind-the-scenes access",
      "Volunteer training sessions",
      "Certificate of appreciation",
      "Priority event registration",
    ],
    cta: "Apply to Volunteer",
    popular: true,
  },
  {
    name: "Patron",
    price: "₹500/year",
    description: "Support our mission with a yearly contribution",
    features: [
      "All Volunteer benefits",
      "Exclusive patron events",
      "Annual community trip priority",
      "Recognition on website",
      "Direct artist support fund",
    ],
    cta: "Become a Patron",
    popular: false,
  },
];

const communityBenefits = [
  {
    icon: Star,
    title: "Exclusive Events",
    description: "Members get priority access and early registration for all events and workshops.",
  },
  {
    icon: Users,
    title: "Networking",
    description: "Connect with fellow culture enthusiasts, artists, and heritage lovers.",
  },
  {
    icon: Heart,
    title: "Artist Support",
    description: "Your membership directly supports emerging local artists and cultural programs.",
  },
  {
    icon: Shield,
    title: "Heritage Preservation",
    description: "Be part of documenting and preserving Ahmedabad's rich cultural heritage.",
  },
];

const Community = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-gradient-warm bg-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4"
            >
              Join Our Community
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Be Part of the
              <span className="text-primary"> Cultural Movement</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Join thousands of community members who are passionate about preserving heritage
              and celebrating local artists.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              Why Join Our Community?
            </motion.h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {communityBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-6 rounded-2xl shadow-soft text-center hover:shadow-medium transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              Choose Your Role
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground"
            >
              Whether you want to participate, volunteer, or support, there's a place for you.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {membershipTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-card p-8 rounded-2xl relative ${tier.popular
                    ? "shadow-strong border-2 border-primary"
                    : "shadow-soft border border-border"
                  }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Most Popular
                  </span>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-3xl font-bold text-primary mb-2">{tier.price}</p>
                  <p className="text-sm text-muted-foreground">{tier.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={tier.popular ? "default" : "outline"}
                  asChild
                >
                  <Link to={tier.name === "Volunteer" ? "/volunteer" : "/contact"}>
                    {tier.cta}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold mb-6"
            >
              Ready to Get Started?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-accent-foreground/80 text-lg mb-8"
            >
              Join our community today and be part of something meaningful.
              Connect with like-minded individuals passionate about culture and heritage.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Button size="lg" variant="warm">
                Join Now - It's Free
              </Button>
              <Button
                size="lg"
                variant="cultural"
                className="text-accent-foreground border-accent-foreground/30 hover:bg-accent-foreground hover:text-accent"
                asChild
              >
                <Link to="/contact" className="gap-2">
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Community;
