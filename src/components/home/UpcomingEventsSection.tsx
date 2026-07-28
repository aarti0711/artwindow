import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";

const upcomingEvents = [
  {
    id: 1,
    title: "Heritage Walk: Manek Chowk to Jama Masjid",
    category: "Heritage Walk",
    date: "Dec 21, 2024",
    time: "7:00 AM - 10:00 AM",
    location: "Manek Chowk, Old Ahmedabad",
    spotsLeft: 8,
    color: "bg-primary",
  },
  {
    id: 2,
    title: "Winter Open Mic Night",
    category: "Open Mic",
    date: "Dec 28, 2024",
    time: "6:00 PM - 9:00 PM",
    location: "Artwindow Cultural Center",
    spotsLeft: 15,
    color: "bg-saffron",
  },
  {
    id: 3,
    title: "Traditional Warli Art Workshop",
    category: "Art Workshop",
    date: "Jan 5, 2025",
    time: "10:00 AM - 1:00 PM",
    location: "Artwindow Studio",
    spotsLeft: 5,
    color: "bg-indigo",
  },
  {
    id: 4,
    title: "New Year Storytelling Evening",
    category: "Storytelling",
    date: "Jan 1, 2025",
    time: "5:00 PM - 8:00 PM",
    location: "Sabarmati Riverfront",
    spotsLeft: 25,
    color: "bg-gold",
  },
];

export function UpcomingEventsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4"
            >
              Upcoming Events
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
            >
              Join Our Next
              <span className="text-primary"> Experience</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="outline" asChild>
              <Link to="/events" className="gap-2">
                View All Events
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border/50 hover:border-primary/30"
            >
              <div className="flex items-start gap-4">
                {/* Date Badge */}
                <div className={`${event.color} text-primary-foreground rounded-xl p-3 text-center min-w-[70px]`}>
                  <p className="text-2xl font-bold font-display">
                    {event.date.split(" ")[1].replace(",", "")}
                  </p>
                  <p className="text-xs uppercase opacity-80">
                    {event.date.split(" ")[0]}
                  </p>
                </div>

                {/* Event Details */}
                <div className="flex-1">
                  <span className="inline-block px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium mb-2">
                    {event.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <span className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{event.spotsLeft}</span> spots left
                </span>
                <Button size="sm" variant="ghost" className="text-primary hover:text-primary-foreground hover:bg-primary">
                  Register Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
