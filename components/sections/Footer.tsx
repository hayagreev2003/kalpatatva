import { Leaf, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const productLinks = [
  { label: "Organic Millets", href: "#products" },
  { label: "Organic Rice", href: "#products" },
  { label: "Organic Spices", href: "#products" },
];

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-green-100">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-500 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                Kalpa<span className="text-brand-400">tatva</span>
              </span>
            </div>
            <p className="text-green-300/80 text-sm leading-relaxed mb-6">
              Pure organic millets, rice, and spices. Sourced from certified
              Indian farmers. Nourishing families, one grain at a time.
            </p>
            {/* Social / WhatsApp */}
            <a
              href="https://wa.me/918500734056?text=Hi%20Kalpatatva!%20I%20am%20interested%20in%20your%20organic%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2.5 rounded-full hover:bg-[#1ebe5d] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-green-300/80 text-sm hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-brand-500 rounded-full group-hover:bg-brand-400 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-green-300/80 text-sm hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-brand-500 rounded-full group-hover:bg-brand-400 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span className="text-green-300/80 text-sm leading-relaxed">
                  Kondapur, Hyderabad – 500084
                  <br />
                  Telangana, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a
                  href="mailto:connect@kalpatatva.com"
                  className="text-green-300/80 text-sm hover:text-white transition-colors"
                >
                  connect@kalpatatva.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a
                  href="tel:+918500734056"
                  className="text-green-300/80 text-sm hover:text-white transition-colors"
                >
                  +91 85007 34056
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-400/60 text-xs">
            © {new Date().getFullYear()} Kalpatatva Consumer Products Private Limited. All rights reserved.
          </p>
          <p className="text-green-400/60 text-xs">
            Made with ❤️ for a healthier India
          </p>
        </div>
      </div>
    </footer>
  );
}
