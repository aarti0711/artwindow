import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Camera, Clock, ArrowRight } from "lucide-react";
import heritageWalkImage from "@/assets/heritage-walk.jpg";

const upcomingTrips = [
  {
    id: 1,
    title: "Rann of Kutch Cultural Expedition",
    date: "February 15-18, 2025",
    duration: "4 Days / 3 Nights",
    location: "Kutch, Gujarat",
    description: "Experience the magical white desert of Kutch during the Rann Utsav. Visit traditional Kutchi villages, learn about handicrafts, and witness stunning sunsets over the salt flats.",
    highlights: [
      "White Rann sunset experience",
      "Traditional Kutchi handicraft villages",
      "Folk music and dance performances",
      "Bhuj heritage walk",
    ],
    price: "₹12,500",
    spotsLeft: 15,
    image: heritageWalkImage,
  },
  {
    id: 2,
    title: "Champaner-Pavagadh Heritage Journey",
    date: "March 22-23, 2025",
    duration: "2 Days / 1 Night",
    location: "Champaner, Gujarat",
    description: "Explore the UNESCO World Heritage Site of Champaner-Pavagadh Archaeological Park. Discover centuries-old mosques, temples, and step wells in this architectural treasure.",
    highlights: [
      "UNESCO World Heritage Sites",
      "Jama Masjid exploration",
      "Pavagadh Hill trek",
      "Champaner archaeological walk",
    ],
    price: "₹5,500",
    spotsLeft: 22,
    image: heritageWalkImage,
  },
];

const pastTrips = [
  {
    title: "Modhera Sun Temple & Patan",
    date: "October 2024",
    participants: 35,
    image: heritageWalkImage,
  },
  {
    title: "Dwarka & Somnath Pilgrimage",
    date: "August 2024",
    participants: 40,
    image: heritageWalkImage,
  },
  {
    title: "Lothal & Dholavira Archaeological Tour",
    date: "March 2024",
    participants: 28,
    image: heritageWalkImage,
  },
];

const Trips = () => {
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
              Community Trips
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Journey Beyond
              <span className="text-primary"> Ahmedabad</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Twice a year, we organize cultural excursions to explore Gujarat's heritage sites, 
              festivals, and hidden gems with our community.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Upcoming Trips */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12"
          >
            Upcoming Trips
          </motion.h2>

          <div className="space-y-8">
            {upcomingTrips.map((trip, index) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-shadow duration-300"
              >
                <div className="grid lg:grid-cols-5 gap-6">
                  {/* Image */}
                  <div className="lg:col-span-2 aspect-video lg:aspect-auto overflow-hidden">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-3 p-6 lg:p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {trip.duration}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-saffron/10 text-saffron text-xs font-medium">
                        {trip.spotsLeft} spots left
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                      {trip.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{trip.description}</p>

                    {/* Details */}
                    <div className="grid sm:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{trip.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{trip.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{trip.duration}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground text-sm mb-2">Trip Highlights:</h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {trip.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                      <div>
                        <span className="text-sm text-muted-foreground">Starting from</span>
                        <p className="text-2xl font-bold text-primary">{trip.price}</p>
                        <span className="text-xs text-muted-foreground">per person</span>
                      </div>
                      <Button size="lg" className="gap-2">
                        Register Now
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Trips Gallery */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              Memories from Past Trips
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground"
            >
              Glimpses of our community adventures exploring Gujarat's rich heritage.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pastTrips.map((trip, index) => (
              <motion.div
                key={trip.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft group"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent flex items-end p-4">
                    <div className="text-accent-foreground">
                      <h3 className="font-display font-semibold mb-1">{trip.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-accent-foreground/80">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {trip.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {trip.participants} travelers
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Button variant="outline" className="gap-2">
              <Camera className="w-4 h-4" />
              View Photo Gallery
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Trips;
