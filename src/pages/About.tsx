import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Target, Heart, Users, Award, MapPin, Calendar, Palette, Mic } from "lucide-react";

const teamMembers = [
  {
    name: "Krupesh Barot",
    role: "President",
    bio: "Mechanical engineer, Anchor, Poet",
    avatar: "K",
  },
  {
    name: "Mahesh Rajgor",
    role: "Vice President",
    bio: "Content head at Maadhyam News, Journalist, Writer",
    avatar: "M",
  },
  {
    name: "Anil Patil",
    role: "Secretary",
    bio: "GTPL Media News Correspondent, Anchor, Poet",
    avatar: "A",
  },
  {
    name: "Jay Prajapati",
    role: "Joint Secretary",
    bio: "Charcoal Artist, Sketch and Wall Artist",
    avatar: "J",
  },
  {
    name: "Umang Patva",
    role: "Treasurer",
    bio: "Global Logistics & Customs Operations | EXIM Specialist",
    avatar: "U",
  },
  {
    name: "Deep Dave",
    role: "Trustee",
    bio: "Masters of business administration (Op.Amazon), poet",
    avatar: "D",
  },
  {
    name: "Nimesh Mehta",
    role: "Trustee",
    bio: "Civil engineer, (Sp. Project Management)",
    avatar: "N",
  },
];

const impactStats = [
  { number: "200+", label: "Events Hosted", icon: Calendar },
  { number: "5000+", label: "Community Members", icon: Users },
  { number: "50+", label: "Heritage Sites Covered", icon: MapPin },
  { number: "100+", label: "Artists Supported", icon: Palette },
];

const values = [
  {
    icon: Heart,
    title: "Passion for Culture",
    description: "We believe in the transformative power of cultural experiences to connect communities and preserve heritage.",
  },
  {
    icon: Users,
    title: "Inclusive Community",
    description: "Everyone is welcome regardless of background. Art and heritage belong to all.",
  },
  {
    icon: Award,
    title: "Artist Empowerment",
    description: "We provide free platforms for emerging artists to grow and showcase their talents.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-gradient-warm bg-pattern relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4"
            >
              About Us
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Preserving Heritage,
              <span className="text-primary"> Building Community</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              The Artwindow Foundation is a non-profit organization dedicated to promoting
              cultural activities and supporting local artists in Ahmedabad, Gujarat.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Target className="w-12 h-12 text-primary mb-6" />
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Founded in 2018, The Artwindow Foundation emerged from a simple belief:
                that cultural heritage and artistic expression are essential to community well-being.
                We work tirelessly to create accessible platforms where heritage is celebrated,
                artists are empowered, and communities come together.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Through heritage walks, open mic sessions, art workshops, storytelling evenings,
                and community trips, we bring people closer to the rich cultural tapestry of Ahmedabad
                and Gujarat. Our programs are largely free, ensuring that culture remains accessible to all.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {impactStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-card p-6 rounded-2xl shadow-soft text-center"
                >
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="font-display text-3xl font-bold text-primary mb-1">
                    {stat.number}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6"
            >
              Our Core Values
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-8 rounded-2xl shadow-soft text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4"
            >
              Our Team
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6"
            >
              Meet the People Behind
              <span className="text-primary"> The Movement</span>
            </motion.h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-6 rounded-2xl shadow-soft text-center group hover:shadow-medium transition-shadow duration-300"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-saffron flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <span className="text-primary-foreground font-display font-bold text-2xl">
                    {member.avatar}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
