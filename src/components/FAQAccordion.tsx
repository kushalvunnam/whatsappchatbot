"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "How does WhatsApp grocery ordering work?",
      answer: "Tryme AI connects to your store catalog and hosts an automated agent on your official WhatsApp Business API number. When customers text the number, the AI interprets their text (e.g. 'need 2kg potatoes'), displays matching product listings, handles cart configuration, accepts slots, and confirms details in natural language conversations."
    },
    {
      question: "Can it handle catalogues of 10,000+ products?",
      answer: "Absolutely. Our platform is integrated directly with MongoDB Atlas and uses vector searches to instantly match synonyms or typos against tens of thousands of SKUs. We run automated cloud synchronization routines to keep WhatsApp's inventory up-to-date with your ERP system."
    },
    {
      question: "Does it support online payments directly inside the chat?",
      answer: "Yes, we integrate with Razorpay and Stripe payment APIs. When a customer checks out, the chatbot automatically generates a secure, one-click payment link. Once payment is successful, the bot receives a webhook and marks the order as paid in your dashboard."
    },
    {
      question: "Can customers track their orders and get ETA updates?",
      answer: "Yes. Once an order is marked as 'Out for Delivery' in the Admin dashboard, Tryme AI triggers a WhatsApp notification containing driver contact details and a live tracking link with ETA updates powered by route mapping engines."
    },
    {
      question: "Is human-in-the-loop support available if the bot fails?",
      answer: "Yes. If a customer asks to speak with a human, or if the AI detects an unresolved issue, it flags the conversation and forwards it to the support queue. Store executives can jump in directly from the Tryme AI Admin Panel and message the customer."
    }
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4">
      {faqs.map((faq, idx) => {
        const isOpen = activeIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl border border-card-border/60 dark:border-slate-800/80 bg-card dark:bg-[#0c1225] overflow-hidden transition-all duration-350 shadow-sm hover:border-primary/20 dark:hover:border-primary/20"
          >
            <button
              onClick={() => toggleFAQ(idx)}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-bold text-foreground"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm md:text-base">{faq.question}</span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-350 ${
                  isOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {/* Collapsible Content */}
            <div
              className={`transition-all duration-350 ease-in-out overflow-hidden ${
                isOpen ? "max-h-48 border-t border-card-border/20 dark:border-slate-800/30" : "max-h-0"
              }`}
            >
              <div className="px-6 py-4 text-sm md:text-sm text-muted-foreground leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
