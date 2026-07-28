import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/artwindow.png";

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Community", path: "/community" },
  { name: "Trips", path: "/trips" },
  { name: "Blog", path: "/blog" },
  { name: "Donate", path: "/donate" },
];

const eventTypes = [
  "Heritage Walks",
  "Open Mic",
  "Standup Comedy",
  "Storytelling",
  "Art Workshops",
];

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-accent-foreground/10">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
              Stay Connected
            </h3>
            <p className="text-accent-foreground/70 mb-6">
              Subscribe to our newsletter for updates on events, workshops, and cultural activities.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-accent-foreground/10 border-accent-foreground/20 text-accent-foreground placeholder:text-accent-foreground/50"
              />
              <Button variant="warm" className="whitespace-nowrap">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div>
                <img src={logo} alt="The Artwindow Foundation" className="w-12 h-12 md:w-16 md:h-16 object-contain" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">The Artwindow</h2>
                <p className="text-sm text-accent-foreground/70">Foundation</p>
              </div>
            </div>
            <p className="text-accent-foreground/70 text-sm leading-relaxed mb-6">
              Promoting cultural activities and supporting local artists in Ahmedabad, Gujarat.
              Join us in preserving heritage and celebrating creativity.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-accent-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-accent-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-accent-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-accent-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Types */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Our Events</h4>
            <ul className="space-y-2">
              {eventTypes.map((event) => (
                <li key={event}>
                  <Link
                    to="/events"
                    className="text-accent-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {event}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-accent-foreground/70">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                <span>Maninagar, Ahmedabad</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-accent-foreground/70">
                <Phone className="w-5 h-5 shrink-0 text-primary" />
                <span>+91 8460627611</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-accent-foreground/70">
                <Mail className="w-5 h-5 shrink-0 text-primary" />
                <span>theartwindow2022@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-accent-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-accent-foreground/60">
            <p>© 2025 openvoid labs. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-primary transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
