import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Users, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import heritageWalkImage from "@/assets/heritage-walk.jpg";
import artistsImage from "@/assets/artists-performing.jpg";
import workshopImage from "@/assets/art-workshop.jpg";

const categories = [
  "All",
  "Heritage Walk",
  "Open Mic",
  "Standup Comedy",
  "Storytelling",
  "Art Workshop",
  "Community Trip",
];

const events = [
  {
    id: 1,
    title: "Heritage Walk: Manek Chowk to Jama Masjid",
    category: "Heritage Walk",
    date: "Dec 21, 2024",
    time: "7:00 AM - 10:00 AM",
    location: "Manek Chowk, Old Ahmedabad",
    description: "Explore the heart of old Ahmedabad with its historic markets, temples, and the magnificent Jama Masjid.",
    spotsTotal: 25,
    spotsLeft: 8,
    image: heritageWalkImage,
    status: "upcoming",
  },
  {
    id: 2,
    title: "Winter Open Mic Night",
    category: "Open Mic",
    date: "Dec 28, 2024",
    time: "6:00 PM - 9:00 PM",
    location: "Artwindow Cultural Center",
    description: "Share your poetry, music, or stories at our monthly open mic. All genres welcome!",
    spotsTotal: 50,
    spotsLeft: 15,
    image: artistsImage,
    status: "upcoming",
  },
  {
    id: 3,
    title: "Traditional Warli Art Workshop",
    category: "Art Workshop",
    date: "Jan 5, 2025",
    time: "10:00 AM - 1:00 PM",
    location: "Artwindow Studio",
    description: "Learn the ancient tribal art form of Warli painting with master artist Geeta Shinde.",
    spotsTotal: 20,
    spotsLeft: 5,
    image: workshopImage,
    status: "upcoming",
  },
  {
    id: 4,
    title: "New Year Storytelling Evening",
    category: "Storytelling",
    date: "Jan 1, 2025",
    time: "5:00 PM - 8:00 PM",
    location: "Sabarmati Riverfront",
    description: "Welcome the new year with tales of hope, heritage, and humor from local storytellers.",
    spotsTotal: 100,
    spotsLeft: 45,
    image: artistsImage,
    status: "upcoming",
  },
  {
    id: 5,
    title: "Comedy Night: Local Legends",
    category: "Standup Comedy",
    date: "Jan 12, 2025",
    time: "7:00 PM - 10:00 PM",
    location: "Artwindow Cultural Center",
    description: "An evening of laughter featuring Ahmedabad's best standup comedians.",
    spotsTotal: 60,
    spotsLeft: 22,
    image: artistsImage,
    status: "upcoming",
  },
  {
    id: 6,
    title: "Pol Architecture Walk: Pols of Khadia",
    category: "Heritage Walk",
    date: "Jan 18, 2025",
    time: "7:00 AM - 10:00 AM",
    location: "Khadia, Old Ahmedabad",
    description: "Discover the unique community living of Ahmedabad's traditional pol houses.",
    spotsTotal: 20,
    spotsLeft: 12,
    image: heritageWalkImage,
    status: "upcoming",
  },
];

const Events = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter((event) => {
    const matchesCategory = activeCategory === "All" || event.category === activeCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-warm bg-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Upcoming <span className="text-primary">Events</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Join us for heritage walks, open mics, art workshops, and more. 
              All events are free or nominally priced for community members.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-background border-b border-border sticky top-16 md:top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No events found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 group"
                >
                  {/* Image */}
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-background/90 text-foreground text-xs font-medium backdrop-blur-sm">
                        {event.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">
                          <span className="font-semibold text-foreground">{event.spotsLeft}</span>/{event.spotsTotal} spots
                        </span>
                      </div>
                      <Button size="sm">Register</Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Events;
