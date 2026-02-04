import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-8 lg:py-6">

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* 🗺️ Map Section */}
          <div className="flex flex-col items-start">
            <h3 className="font-semibold text-lg mb-3">Our Location</h3>

            <a
              href="https://www.google.com/maps/place/Shradha+Enterprises/@18.6624468,73.7817266,19.5z"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-[220px] aspect-square rounded-lg overflow-hidden border border-primary-foreground/10"
            >
              <iframe
                title="Shraddha Enterprises Location"
                src="https://www.google.com/maps?q=Shradha+Enterprises,+Nigdi+Pune&output=embed"
                className="w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
              />
            </a>

            <p className="text-xs text-primary-foreground/60 mt-2">
              Click map to get directions
            </p>
          </div>

          {/* 📞 Contact Info */}
          <div className="flex flex-col items-start">
            <h3 className="font-semibold text-lg mb-3">Contact Us</h3>

            <ul className="space-y-3 text-sm max-w-sm">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/70 leading-snug">
                  Indradhanu, Sector No. 21, Scheme No. 4, Plot No. 78,
                  Yamunanagar, Nigdi, Pune – 411044, Maharashtra, India
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:+919876543210" className="hover:text-accent">
                  +91 98765 43210
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <a
                  href="mailto:info@shraddhaenterprises.com"
                  className="hover:text-accent"
                >
                  info@shraddhaenterprises.com
                </a>
              </li>
            </ul>
          </div>

          {/* 🕘 Business Hours — DESKTOP ONLY */}
          <div className="hidden lg:flex flex-col items-start">
            <h3 className="font-semibold text-lg mb-3">Business Hours</h3>

            <div className="flex gap-3 text-sm">
              <Clock className="w-4 h-4 text-accent mt-1" />
              <div className="text-primary-foreground/70">
                <p>Monday – Saturday</p>
                <p className="font-medium text-primary-foreground">
                  9:00 AM – 6:00 PM
                </p>
                <p className="mt-1">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-start gap-2 text-xs text-primary-foreground/50">
          <p>
            © {new Date().getFullYear()} Shraddha Enterprises. All rights reserved.
          </p>
          <Link to="/admin/login" className="hover:text-accent">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
