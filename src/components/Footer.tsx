import Link from "next/link";
import { MessageSquare, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: "Chatbot AI", href: "#features" },
      { name: "Live Simulator", href: "#demo" },
      { name: "Integrations", href: "#integrations" },
      { name: "SaaS Dashboards", href: "#dashboards" }
    ],
    Company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press Kit", href: "#" },
      { name: "Contact Sales", href: "#contact" }
    ],
    Resources: [
      { name: "WhatsApp API Docs", href: "#" },
      { name: "Blog Guide", href: "#" },
      { name: "Support Center", href: "#faq" },
      { name: "System Status", href: "#" }
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Security & Encryption", href: "#" },
      { name: "GDPR Compliance", href: "#" }
    ]
  };

  return (
    <footer className="w-full border-t border-card-border/40 bg-background/50 backdrop-blur-md pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Logo & Pitch */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <MessageSquare className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
                Tryme.ai
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Empower your grocery retail store with conversational artificial intelligence. Connect catalog inventories, sync orders, and track driver deliveries in real-time — all inside WhatsApp.
            </p>
            {/* Security Badge */}
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 py-1.5 px-3 rounded-lg w-fit border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
              End-to-End Encrypted & GDPR Compliant
            </div>
          </div>

          {/* Nav Categories */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">{title}</h3>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-card-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Tryme AI Inc. All rights reserved.
          </p>
          
          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-card-border/30 hover:border-whatsapp text-muted-foreground hover:text-whatsapp hover:bg-whatsapp/5 transition-all duration-200"
              aria-label="WhatsApp Link"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-card-border/30 hover:border-primary text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
              aria-label="LinkedIn Link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-card-border/30 hover:border-pink-500 text-muted-foreground hover:text-pink-500 hover:bg-pink-500/5 transition-all duration-200"
              aria-label="Instagram Link"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-card-border/30 hover:border-blue-600 text-muted-foreground hover:text-blue-600 hover:bg-blue-600/5 transition-all duration-200"
              aria-label="Facebook Link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H7v3h2v9h3v-9h2.72l.42-3H12V6c0-.57.29-1 1-1h1.5V2H12c-2.4 0-4 1.2-4 3.6V8z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

