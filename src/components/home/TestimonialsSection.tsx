import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The heritage walks opened my eyes to the hidden gems of my own city. I've lived in Ahmedabad for 30 years and learned so much about our cultural legacy.",
    author: "Aarti Makwana",
    role: "Community Member",
    avatar: "M",
  },
  {
    quote: "As a young artist, getting a platform to perform was invaluable. The open mic sessions gave me confidence and connected me with fellow artists.",
    author: "Preet Patel",
    role: "Local Musician",
    avatar: "R",
  },
  {
    quote: "The art workshops are beautifully organized. I learned traditional Gujarati art forms that I never knew existed. Truly a treasure for our community.",
    author: "Pradip Panchal",
    role: "Workshop Participant",
    avatar: "A",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary/30 bg-pattern">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Stories from Our
            <span className="text-primary"> Community</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-6 md:p-8 rounded-2xl shadow-soft hover:shadow-medium transition-shadow duration-300 relative"
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
              <p className="text-foreground leading-relaxed mb-6 relative z-10">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-saffron flex items-center justify-center">
                  <span className="text-primary-foreground font-display font-semibold text-lg">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
