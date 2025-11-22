import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-accent">Friday Café & Lounge</h3>
            <p className="text-sm text-primary-foreground/80">
              Your Daily Dose of Fresh Taste & Good Vibes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/menu" className="block text-sm hover:text-accent transition-colors">
                Our Menu
              </Link>
              <Link to="/book-table" className="block text-sm hover:text-accent transition-colors">
                Book a Table
              </Link>
              <Link to="/gallery" className="block text-sm hover:text-accent transition-colors">
                Gallery
              </Link>
              <Link to="/about" className="block text-sm hover:text-accent transition-colors">
                About Us
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone size={18} className="text-accent mt-0.5" />
                <span className="text-sm">+91-7048991901</span>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={18} className="text-accent mt-0.5" />
                <span className="text-sm break-all">ranashivansh42@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent mt-0.5" />
                <span className="text-sm">Chandigarh, Sector 7</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Opening Hours</h4>
            <div className="flex items-start space-x-3">
              <Clock size={18} className="text-accent mt-0.5" />
              <div className="text-sm">
                <p className="font-medium">Every Day</p>
                <p className="text-primary-foreground/80">10:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Friday Café & Lounge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
