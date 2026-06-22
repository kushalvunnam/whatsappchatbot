import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  initials: string;
  avatarBg: string;
}

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      name: "Rajesh Singhania",
      role: "Operations Director",
      company: "Singhania Fresh Marts",
      rating: 5,
      text: "Integrating Tryme AI into our store changed everything. Over 65% of our daily order volume has shifted to WhatsApp, freeing up our phone lines entirely. The automatic inventory sync prevents orders for out-of-stock items, and slot selection is seamless.",
      initials: "RS",
      avatarBg: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
    },
    {
      name: "Ananya Mehta",
      role: "Founder",
      company: "The Organic Cart",
      rating: 5,
      text: "Our customers love ordering fruits and organic veggies simply by typing 'need 1kg mangoes'. The conversational catalog search matches typos easily. Setup took under 48 hours, and checkout payment links via Razorpay work flawlessly.",
      initials: "AM",
      avatarBg: "bg-blue-500/10 text-blue-500 border-blue-500/20"
    },
    {
      name: "Kabir Hameed",
      role: "Logistics Manager",
      company: "Daily Essentials Ltd",
      rating: 5,
      text: "The delivery tracking integration is outstanding. When the order is out, Rajesh, our driver, is assigned on the dashboard, and a live tracking link is immediately sent to the customer on WhatsApp. Complaints have dropped by 80%. Highly recommended!",
      initials: "KH",
      avatarBg: "bg-purple-500/10 text-purple-500 border-purple-500/20"
    }
  ];

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
      {reviews.map((item, idx) => (
        <div
          key={idx}
          className="bg-card dark:bg-[#0c1225] border border-card-border/70 hover:border-primary/20 rounded-3xl p-6.5 shadow-md flex flex-col justify-between h-fit transition-all duration-300 hover:-translate-y-1"
        >
          {/* Star rating row */}
          <div className="flex gap-1 mb-4">
            {[...Array(item.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Testimonial body */}
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
            "{item.text}"
          </p>

          {/* Customer Avatar & Bio */}
          <div className="flex items-center gap-3 pt-4 border-t border-card-border/30 dark:border-slate-800/30">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border ${item.avatarBg} shrink-0 select-none`}>
              {item.initials}
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-foreground">{item.name}</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {item.role}, <span className="font-semibold text-primary">{item.company}</span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
