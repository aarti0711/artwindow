import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import artistsImage from "@/assets/artists-performing.jpg";
import heritageWalkImage from "@/assets/heritage-walk.jpg";
import workshopImage from "@/assets/art-workshop.jpg";

const blogPosts = [
  {
    id: 1,
    title: "The Hidden Pols of Ahmedabad: A Journey Through Time",
    excerpt: "Discover the unique community living system of Ahmedabad's traditional pol houses, where centuries-old architecture meets vibrant neighborhood life.",
    category: "Heritage",
    author: "Kavita Joshi",
    date: "December 10, 2024",
    readTime: "8 min read",
    image: heritageWalkImage,
    featured: true,
  },
  {
    id: 2,
    title: "Meet Rajan: The Last Patola Weaver of Patan",
    excerpt: "An intimate portrait of Rajan Salvi, who continues the 800-year-old tradition of double-ikat Patola weaving in Patan.",
    category: "Artist Spotlight",
    author: "Priya Sharma",
    date: "December 5, 2024",
    readTime: "6 min read",
    image: workshopImage,
    featured: false,
  },
  {
    id: 3,
    title: "Open Mic Night Recap: Voices of December",
    excerpt: "Highlights from our December open mic featuring poetry, music, and powerful storytelling from emerging artists.",
    category: "Event Recap",
    author: "Rohan Desai",
    date: "December 1, 2024",
    readTime: "4 min read",
    image: artistsImage,
    featured: false,
  },
  {
    id: 4,
    title: "Warli Art: From Tribal Walls to Global Canvas",
    excerpt: "How the ancient tribal art form of Warli painting has evolved while maintaining its spiritual essence.",
    category: "Art & Culture",
    author: "Anita Desai",
    date: "November 25, 2024",
    readTime: "7 min read",
    image: workshopImage,
    featured: false,
  },
  {
    id: 5,
    title: "The Architecture of Sidi Saiyyed Mosque",
    excerpt: "Exploring the intricate stone latticework of Ahmedabad's most iconic monument and its place in Indo-Islamic architecture.",
    category: "Heritage",
    author: "Kavita Joshi",
    date: "November 18, 2024",
    readTime: "10 min read",
    image: heritageWalkImage,
    featured: false,
  },
];

const categories = ["All", "Heritage", "Artist Spotlight", "Event Recap", "Art & Culture"];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post =>
    selectedCategory === "All" || post.category === selectedCategory
  );

  const featuredPost = filteredPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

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
              Stories & <span className="text-primary">Insights</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Articles on heritage, artist spotlights, event recaps, and cultural explorations from our community.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-shadow duration-300"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
                    <Tag className="w-4 h-4" />
                    {featuredPost.category}
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <Link
                    to={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-12 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-flex items-center gap-1 text-primary text-xs font-medium mb-3">
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                    <span>{post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300">
              Load More Articles
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
