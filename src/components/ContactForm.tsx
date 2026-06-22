"use client";

import { useState } from "react";
import { Send, PhoneCall, CheckCircle, RefreshCw, AlertTriangle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessName: "",
    monthlyOrders: "< 500 orders",
    message: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setFormData({
          name: "",
          phone: "",
          businessName: "",
          monthlyOrders: "< 500 orders",
          message: ""
        });
      } else {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect to the server. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (success) {
    return (
      <div className="bg-card dark:bg-[#0c1225] border border-card-border/80 rounded-3xl p-8 max-w-xl mx-auto text-center shadow-xl flex flex-col items-center gap-5 animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-primary flex items-center justify-center border border-primary/20">
          <CheckCircle className="w-10 h-10" />
        </div>
        <div>
          <h3 className="font-extrabold text-xl text-foreground">Demo Request Received!</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-sm leading-relaxed">
            Thank you for reaching out. A Tryme AI integration specialist will contact you on your phone number within 24 business hours to set up your WhatsApp sandbox.
          </p>
        </div>
        <button
          onClick={() => setSuccess(false)}
          className="text-xs font-bold bg-muted hover:bg-card-border/60 text-foreground border border-card-border px-5 py-2.5 rounded-xl transition-all active:scale-95"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-card dark:bg-[#0c1225] border border-card-border/85 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto shadow-2xl relative transition-all">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        
        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 p-4 rounded-xl flex items-center gap-2.5 text-xs font-semibold">
            <AlertTriangle className="w-4.5 h-4.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Full Name <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Amit Sharma"
              className="px-4 py-3 rounded-xl bg-background border border-card-border/60 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm"
            />
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Phone Number (WhatsApp) <span className="text-primary">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +91 98765 43210"
              className="px-4 py-3 rounded-xl bg-background border border-card-border/60 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Business Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="businessName" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Store / Business Name <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              required
              value={formData.businessName}
              onChange={handleChange}
              placeholder="e.g. Sharma Grocery Mart"
              className="px-4 py-3 rounded-xl bg-background border border-card-border/60 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm"
            />
          </div>

          {/* Monthly Orders */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="monthlyOrders" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Monthly Order Volume
            </label>
            <select
              id="monthlyOrders"
              name="monthlyOrders"
              value={formData.monthlyOrders}
              onChange={handleChange}
              className="px-4 py-3 rounded-xl bg-background border border-card-border/60 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm cursor-pointer"
            >
              <option value="< 500 orders">Under 500 orders</option>
              <option value="500 - 2,000 orders">500 to 2,000 orders</option>
              <option value="2,000 - 5,000 orders">2,000 to 5,000 orders</option>
              <option value="5,000+ orders">More than 5,000 orders</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Tell us about your requirements
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your catalog, delivery setup, or request specific integrations..."
            className="px-4 py-3 rounded-xl bg-background border border-card-border/60 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm resize-none"
          />
        </div>

        {/* Form Actions */}
        <div className="mt-2 flex flex-col sm:flex-row items-center gap-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3.5 px-6 font-extrabold text-sm rounded-xl bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/10 transition-all active:scale-95 disabled:opacity-75"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Request Sandbox Demo
              </>
            )}
          </button>

          <a
            href="https://wa.me/#?text=Hi,%20I'm%20interested%20in%20Tryme%20AI%20Grocery%20Chatbot."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-6 font-bold text-sm rounded-xl bg-[#25d366] hover:bg-[#128c7e] text-white transition-all active:scale-95 shadow-md shadow-emerald-500/10"
          >
            <PhoneCall className="w-4 h-4" />
            Contact Sales
          </a>
        </div>
      </form>
    </div>
  );
}
