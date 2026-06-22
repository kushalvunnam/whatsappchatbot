"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppSimulator from "@/components/WhatsAppSimulator";
import DashboardShowcase from "@/components/DashboardShowcase";
import FAQAccordion from "@/components/FAQAccordion";
import ContactForm from "@/components/ContactForm";
import Integrations from "@/components/Integrations";
import Testimonials from "@/components/Testimonials";

import { 
  Bot, ShoppingCart, Layers, Truck, HelpCircle, 
  ArrowRight, Search, Sparkles, Check, CheckCircle2,
  Calendar, Zap, BarChart3, Clock, Lock
} from "lucide-react";

export default function Home() {
  const [isAnnual, setIsAnnual] = useState(false);

  const stats = [
    { value: "10,000+", label: "Groceries & SKUs Catalog" },
    { value: "50K+", label: "Successful Orders Synced" },
    { value: "99.9%", label: "API Channel Uptime" },
    { value: "24/7", label: "Autonomous AI Assistant" }
  ];

  const features = [
    {
      icon: <Bot className="w-5 h-5" />,
      title: "AI Grocery Ordering",
      bullets: ["Conversational ordering", "Smart product discovery", "Natural language search"]
    },
    {
      icon: <Layers className="w-5 h-5" />,
      title: "Product Catalog",
      bullets: ["10,000+ SKUs supported", "Category auto-mapping", "Live inventory sync"]
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Smart Recommendations",
      bullets: ["AI product suggestions", "Frequently purchased items", "Personalized offers"]
    },
    {
      icon: <ShoppingCart className="w-5 h-5" />,
      title: "Order Management",
      bullets: ["Direct cart editing", "Intelligent delivery slots", "Instant confirmation"]
    },
    {
      icon: <Truck className="w-5 h-5" />,
      title: "Live Tracking",
      bullets: ["Real-time order status", "Automatic notifications", "Driver dispatch & ETA"]
    },
    {
      icon: <HelpCircle className="w-5 h-5" />,
      title: "Customer Support",
      bullets: ["FAQ automation", "Human agent handoff", "Complaint management"]
    }
  ];

  const steps = [
    {
      num: "01",
      title: "Open WhatsApp",
      desc: "Customer opens chat by scanning a QR code or tapping a link on your site."
    },
    {
      num: "02",
      title: "Search Catalog",
      desc: "Bot matches text (e.g. 'need onions') against your inventory using AI."
    },
    {
      num: "03",
      title: "Configure Cart",
      desc: "Items are added, quantities updated, and slots selected inside the chat."
    },
    {
      num: "04",
      title: "Confirm Order",
      desc: "Order details are locked, and a secure payment link is shared instantly."
    },
    {
      num: "05",
      title: "Delivery & ETA",
      desc: "Stock updates, invoice is sent, and driver coordinates update in real-time."
    }
  ];

  const pricingTiers = [
    {
      name: "Starter",
      monthlyPrice: 4999,
      desc: "Perfect for local independent grocery stores initiating digital ordering.",
      features: [
        "1 official WhatsApp Business API",
        "Up to 1,000 items catalog sync",
        "Basic keyword intent bot",
        "Dashboard order manager",
        "Standard email support"
      ],
      highlight: false,
      cta: "Start Free Trial"
    },
    {
      name: "Business",
      monthlyPrice: 9999,
      desc: "Best for growing multi-outlet grocers requiring complete AI automation.",
      features: [
        "1 official WhatsApp Business API",
        "Up to 10,000 items catalog sync",
        "OpenAI intent detection",
        "Custom product recommendations",
        "Razorpay & Stripe integration",
        "Priority 24/7 Slack support"
      ],
      highlight: true,
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      monthlyPrice: "Custom",
      desc: "Tailored solutions for retail supermarket chains and grocery franchises.",
      features: [
        "Multiple WhatsApp API channels",
        "Unlimited inventory & SKUs",
        "Dedicated LLM fine-tuning",
        "Custom ERP/POS database syncs",
        "SLA guaranteed uptime (99.9%)",
        "Dedicated account representative"
      ],
      highlight: false,
      cta: "Contact Sales"
    }
  ];

  return (
    <>
      <Navbar />

      <main className="flex-grow overflow-x-hidden relative">
        
        {/* Decorative background glows */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl glow-glow pointer-events-none"></div>
        <div className="absolute top-80 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl glow-glow pointer-events-none" style={{ animationDelay: "4s" }}></div>

        {/* ================= HERO SECTION ================= */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center flex flex-col items-center gap-6 md:gap-8 max-w-4xl mx-auto">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 border border-primary/20 text-xs font-bold text-primary animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              Smarter Retail: Next-Gen WhatsApp Commerce
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-foreground">
              Order Groceries Directly <br />
              <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                Through WhatsApp
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Browse 10,000+ products, place orders, select delivery slots, track shipments, and get instant customer support — all directly inside WhatsApp.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <Link
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 font-bold rounded-2xl bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all text-base active:scale-98"
              >
                Book Demo
              </Link>
              <Link
                href="#pricing"
                className="w-full sm:w-auto px-8 py-4 font-bold rounded-2xl bg-muted hover:bg-card-border/60 text-foreground border border-card-border/60 shadow-sm transition-all text-base active:scale-98"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Floating metrics grid */}
            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-20 border border-card-border/40 bg-card/45 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-md">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <span className="text-2xl md:text-3xl font-black text-primary tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-muted-foreground mt-1.5 leading-relaxed">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section id="features" className="py-20 bg-muted/30 dark:bg-slate-900/10 border-y border-card-border/40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-primary">SaaS Capabilities</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                Designed to automate customer shopping journeys
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Connect your retail storefront with premium operational features designed to reduce store friction and scale revenue.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card dark:bg-[#0c1225] border border-card-border/70 hover:border-primary/20 rounded-3xl p-6.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col gap-4"
                >
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary w-fit shadow-inner">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-foreground mb-3">{item.title}</h4>
                    <ul className="flex flex-col gap-2">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2.5 text-xs md:text-sm text-muted-foreground">
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ================= INTERACTIVE DEMO ================= */}
        <section id="demo" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Copy - 5 cols */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Interactive Sandbox</span>
              <h3 className="text-3xl md:text-4xl font-black text-foreground leading-[1.15]">
                Experience ordering in WhatsApp first-hand
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Test the client interface directly in this mockup. Search products, add selections to the shopping cart, choose delivery slots, and trigger checkouts. See how the dashboard on the right updates instantly in sync.
              </p>
              
              <div className="flex flex-col gap-3 mt-2">
                <div className="flex items-center gap-3 text-xs md:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>Interactive shopping cart updates live</span>
                </div>
                <div className="flex items-center gap-3 text-xs md:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>Rules-based natural language intent parser</span>
                </div>
                <div className="flex items-center gap-3 text-xs md:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>Try typing your own items like 'need tomato'</span>
                </div>
              </div>
            </div>

            {/* Simulator Container - 7 cols */}
            <div className="lg:col-span-7">
              <WhatsAppSimulator />
            </div>
          </div>
        </section>

        {/* ================= DASHBOARD SHOWCASE ================= */}
        <section id="dashboards" className="py-20 bg-muted/30 dark:bg-slate-900/10 border-y border-card-border/40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 flex flex-col gap-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Control Hub</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Manage your store with modern admin tools
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Monitor incoming orders, configure inventories, track delivery dispatches, and audit AI resolution statistics from the centralized dashboard panel.
              </p>
            </div>

            {/* Interactive Showcase component */}
            <DashboardShowcase />
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section id="how-it-works" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Integration Flow</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
              Simple 5-step customer workflow
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Here is how Tryme AI automates grocery transactions from the first WhatsApp message to delivery confirmation.
            </p>
          </div>

          {/* Timeline flow */}
          <div className="relative">
            {/* Timeline center line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-card-border/60 -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-card dark:bg-[#0c1225] border border-card-border/70 rounded-3xl p-6.5 shadow-sm hover:border-primary/20 transition-all flex flex-col gap-4 relative group"
                >
                  {/* Step number badge */}
                  <span className="text-xs font-black bg-primary/10 text-primary w-fit px-2.5 py-1 rounded-md">
                    Step {step.num}
                  </span>
                  
                  <div>
                    <h4 className="font-extrabold text-sm text-foreground group-hover:text-primary transition-colors duration-200">
                      {step.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= INTEGRATIONS ================= */}
        <section id="integrations" className="py-20 bg-muted/30 dark:bg-slate-900/10 border-y border-card-border/40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 flex flex-col gap-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Connected System</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Integrate with your current retail stack
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Connect channels, databases, gateways, and cloud architectures to support immediate synchronizations.
              </p>
            </div>

            <Integrations />
          </div>
        </section>

        {/* ================= PRICING ================= */}
        <section id="pricing" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Flexible Tiers</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
              Predictable, scale-friendly pricing
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Choose the tier suited to your monthly volumes. Switch or cancel plans anytime.
            </p>

            {/* Toggle switch monthly/annually */}
            <div className="flex items-center gap-3.5 mt-4 bg-muted dark:bg-[#131b2e] p-1 rounded-xl border border-card-border/30">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  !isAnnual ? "bg-white dark:bg-primary text-slate-900 dark:text-primary-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1 ${
                  isAnnual ? "bg-white dark:bg-primary text-slate-900 dark:text-primary-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                Annual Billing
                <span className="text-[9px] bg-emerald-500 text-white font-extrabold px-1.5 py-0.5 rounded">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {pricingTiers.map((tier, idx) => {
              const displayPrice = typeof tier.monthlyPrice === "number"
                ? isAnnual
                  ? Math.floor(tier.monthlyPrice * 0.8)
                  : tier.monthlyPrice
                : tier.monthlyPrice;

              return (
                <div
                  key={idx}
                  className={`bg-card dark:bg-[#0c1225] border rounded-3xl p-7 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1 shadow-sm ${
                    tier.highlight 
                      ? "border-primary dark:border-primary shadow-lg ring-1 ring-primary" 
                      : "border-card-border/80 hover:border-primary/20"
                  }`}
                >
                  {/* Highlight Ribbon */}
                  {tier.highlight && (
                    <span className="absolute -top-3.5 right-6 text-[9px] uppercase tracking-wider font-extrabold bg-primary text-primary-foreground px-3 py-1.5 rounded-full shadow-md">
                      Most Popular
                    </span>
                  )}

                  <div className="flex flex-col gap-5">
                    <div>
                      <h4 className="font-extrabold text-lg text-foreground">{tier.name}</h4>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{tier.desc}</p>
                    </div>

                    <div className="border-y border-card-border/40 py-5 flex items-baseline gap-1">
                      {typeof displayPrice === "number" ? (
                        <>
                          <span className="text-2xl md:text-3xl font-black text-foreground">₹{displayPrice.toLocaleString("en-IN")}</span>
                          <span className="text-xs text-muted-foreground">/month</span>
                        </>
                      ) : (
                        <span className="text-2xl md:text-3xl font-black text-foreground">{displayPrice}</span>
                      )}
                    </div>

                    <ul className="flex flex-col gap-3">
                      {tier.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2.5 text-xs text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="#contact"
                      className={`w-full py-3.5 font-extrabold text-sm rounded-xl flex items-center justify-center transition-all shadow-sm active:scale-97 ${
                        tier.highlight
                          ? "bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-md"
                          : "bg-muted hover:bg-card-border/60 text-foreground border border-card-border/50"
                      }`}
                    >
                      {tier.cta}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section id="testimonials" className="py-20 bg-muted/30 dark:bg-slate-900/10 border-y border-card-border/40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 flex flex-col gap-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Proven Results</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Trusted by leading independent grocers
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Read how retail store owners are using Tryme AI to grow sales, reduce operations cost, and delight delivery clients.
              </p>
            </div>

            <Testimonials />
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <section id="faq" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 flex flex-col gap-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Common Questions</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
              Frequently Asked Questions
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Find answers regarding WhatsApp catalog capabilities, sync timings, payment gates, and onboarding setups.
            </p>
          </div>

          <FAQAccordion />
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="py-20 bg-muted/30 dark:bg-slate-900/10 border-t border-card-border/40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col gap-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Onboarding Sandbox</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Get started with your free demo store
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Fill in the form to request a testing sandbox on a demo WhatsApp number. Connect your store listings and test checkout links immediately.
              </p>
            </div>

            <ContactForm />
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
