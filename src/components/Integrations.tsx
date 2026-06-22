import { Shield } from "lucide-react";

export default function Integrations() {
  const integrations = [
    {
      name: "WhatsApp Business API",
      category: "Messaging",
      desc: "Cloud API gateway for sending messages and template notifications.",
      color: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20 text-emerald-500",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.115-2.877-6.974C16.598 1.907 14.116.887 11.483.887 6.048.887 1.62 5.31 1.616 10.748c-.002 1.737.457 3.432 1.332 4.937l-.997 3.642 3.734-.979z"/>
        </svg>
      )
    },
    {
      name: "Stripe",
      category: "Payments",
      desc: "Process international credit cards, Apple Pay, and digital wallets.",
      color: "from-indigo-500/10 to-blue-500/10 border-indigo-500/20 text-indigo-500",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M13.962 10.931c0-1.012-.743-1.573-2.022-1.573-1.637 0-3.328.468-4.661 1.157L6.2 7.151c1.693-.84 3.784-1.285 5.922-1.285 4.3 0 7.026 2.128 7.026 6.002v8.286c0 1.258.267 2.006.59 2.502h-4.945c-.2-.367-.323-.924-.323-1.637-.969 1.136-2.585 1.983-4.846 1.983-3.419 0-5.834-2.015-5.834-5.18 0-4.043 3.328-5.636 9.176-5.636v-.252zm-1.893 4.1c-2.316 0-3.83.69-3.83 1.993 0 1.157.947 1.77 2.45 1.77 1.76 0 3.296-1.124 3.296-3.03v-.733h-1.916z"/>
        </svg>
      )
    },
    {
      name: "Razorpay",
      category: "Payments",
      desc: "Unified UPI, netbanking, and local debit cards in India.",
      color: "from-blue-500/10 to-sky-500/10 border-blue-500/20 text-blue-500",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M22.827 3.24L11.543 13.067l-3.398-3.08-6.108 5.309L0 20.76h24L22.827 3.24z"/>
        </svg>
      )
    },
    {
      name: "Twilio",
      category: "SMS & Verify",
      desc: "OTP dispatch, SMS marketing alerts, and voice backup routing.",
      color: "from-rose-500/10 to-red-500/10 border-rose-500/20 text-rose-500",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm4.5 12c0 2.484-2.016 4.5-4.5 4.5S7.5 14.484 7.5 12 9.516 7.5 12 7.5s4.5 2.016 4.5 4.5z"/>
        </svg>
      )
    },
    {
      name: "MongoDB Atlas",
      category: "Database",
      desc: "High performance document store with vector search indexing.",
      color: "from-green-500/10 to-emerald-500/10 border-green-500/20 text-green-500",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M12 0c-.822 0-1.572.766-2.043 1.894l-.396.953C7.575 7.157 5.753 12.392 5.753 16c0 3.99 2.766 8 6.247 8 3.48 0 6.247-4.01 6.247-8 0-3.608-1.822-8.843-3.808-13.153l-.396-.953C13.572.766 12.822 0 12 0zm0 1.258c.241 0 .524.316.791.956.885 2.122 3.633 8.358 3.633 13.786 0 3.328-2.043 6.742-4.424 6.742-2.38 0-4.424-3.414-4.424-6.742 0-5.428 2.748-11.664 3.633-13.786.267-.64.55-.956.791-.956z"/>
        </svg>
      )
    },
    {
      name: "Firebase",
      category: "Authentication",
      desc: "OAuth federated login, user profiles, and real-time state listeners.",
      color: "from-amber-500/10 to-orange-500/10 border-amber-500/20 text-amber-500",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M3.89 15.572L6.009.919c.074-.51.696-.706 1.045-.33l3.528 3.528 2.05-2.925c.29-.414.938-.344 1.13.123l2.84 6.94 3.518 7.397c.22.463-.118 1.002-.63.953l-14.773-1.428a.508.508 0 01-.39-.607z"/>
        </svg>
      )
    },
    {
      name: "Amazon Web Services",
      category: "Cloud Hosting",
      desc: "Highly available computing, edge content delivery networks, and backups.",
      color: "from-orange-500/10 to-yellow-500/10 border-orange-500/20 text-orange-600 dark:text-orange-400",
      icon: (
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.272 17.514c-2.316.924-4.887.947-7.234-.029-.272-.116-.297-.478-.046-.63l.53-.321c.21-.127.478-.066.621.135 1.54 2.162 4.792 2.11 6.136-.089.141-.231.421-.301.637-.156l.487.329c.241.163.2.535-.131.662z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {integrations.map((item, idx) => (
          <div
            key={idx}
            className={`bg-card dark:bg-[#0c1225] border border-card-border/70 hover:border-primary/20 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between h-[210px] relative overflow-hidden group`}
          >
            {/* Ambient background hover glow */}
            <div className={`absolute -right-12 -top-12 w-24 h-24 rounded-full bg-gradient-to-br ${item.color} blur-xl group-hover:scale-150 transition-transform duration-500 opacity-60`}></div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className={`p-2.5 rounded-2xl bg-gradient-to-br ${item.color} shrink-0`}>
                  {item.icon}
                </span>
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-muted-foreground bg-muted px-2 py-0.5 rounded-lg border border-card-border/30">
                  {item.category}
                </span>
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-foreground">{item.name}</h4>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Custom API Integrations Card */}
        <div className="bg-gradient-to-br from-primary/5 via-emerald-500/5 to-transparent border border-primary/20 dark:border-primary/10 rounded-3xl p-6 flex flex-col justify-between h-[210px] relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-20 h-20 rounded-full bg-primary/10 blur-xl"></div>
          
          <div className="flex flex-col gap-3">
            <div className="p-2.5 rounded-2xl bg-primary/10 text-primary w-fit">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-sm text-foreground">Custom SDK / ERP</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Have a custom ERP system or legacy SQL database? Our REST API and SDKs make it easy to connect any database.
            </p>
          </div>
          
          <a
            href="#contact"
            className="text-xs font-extrabold text-primary hover:text-primary-hover flex items-center gap-1 group/btn"
          >
            Read API Docs
            <span className="group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
