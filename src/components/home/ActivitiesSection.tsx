import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Mic, Laugh, BookOpen, Palette, Plane } from "lucide-react";
import heritageWalkImage from "@/assets/heritage-walk.jpg";
import artistsImage from "@/assets/artists-performing.jpg";
import workshopImage from "@/assets/art-workshop.jpg";

const activities = [
  {
    icon: MapPin,
    title: "Heritage Walks",
    description: "Explore Ahmedabad's UNESCO World Heritage sites, historic pols, and architectural marvels with expert guides.",
    image: heritageWalkImage,
    color: "from-primary/80 to-primary",
  },
  {
    icon: Mic,
    title: "Open Mic & Storytelling",
    description: "Share your voice, stories, and poems at our free open mic sessions. A platform for emerging artists.",
    image: artistsImage,
    color: "from-saffron/80 to-saffron",
  },
  {
    icon: Palette,
    title: "Art Workshops",
    description: "Learn traditional and contemporary art techniques from master artists in our hands-on workshops.",
    image: workshopImage,
    color: "from-indigo/80 to-indigo",
  },
];

const otherActivities = [
  { icon: Laugh, title: "Standup Comedy", description: "Laugh out loud with local and guest comedians" },
  { icon: BookOpen, title: "Storytelling", description: "Experience the magic of narrative traditions" },
  { icon: Plane, title: "Community Trips", description: "Two annual cultural excursions for members" },
];

export function ActivitiesSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Celebrating Culture Through
            <br />
            <span className="text-primary">Art & Heritage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            From heritage walks to artist platforms, we create spaces where culture thrives
            and communities connect.
          </motion.p>
        </div>

        {/* Main Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-card shadow-soft hover:shadow-strong transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${activity.color} opacity-0 group-hover:opacity-60 transition-opacity duration-300`} />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <activity.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {activity.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {activity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Activities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherActivities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <activity.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{activity.title}</h4>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
          >
            View All Events
            <span className="text-lg">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
