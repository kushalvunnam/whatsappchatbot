"use client";

import { useState } from "react";
import { 
  TrendingUp, ShoppingBag, Bot, Users, ArrowUpRight, 
  Check, RefreshCw, Layers, ShieldCheck, Database 
} from "lucide-react";

interface MockOrder {
  id: string;
  customer: string;
  items: string;
  total: number;
  time: string;
  status: "Pending" | "Confirmed" | "Out for Delivery" | "Delivered";
}

export default function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<"analytics" | "orders" | "inventory">("analytics");
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState("Last synced: 2 minutes ago");
  
  // Interactive mock orders
  const [orders, setOrders] = useState<MockOrder[]>([
    { id: "WA-8931", customer: "Rohan Verma", items: "Fresh Red Onions (2kg), Farm Milk (1L)", total: 140, time: "2 mins ago", status: "Pending" },
    { id: "WA-8930", customer: "Priyanka Sen", items: "Sweet Gala Apples (1kg), Premium Rice (5kg)", total: 780, time: "8 mins ago", status: "Confirmed" },
    { id: "WA-8929", customer: "Vikram Malhotra", items: "Ripe Tomatoes (1kg), Whole Wheat Bread (1)", total: 95, time: "15 mins ago", status: "Out for Delivery" },
    { id: "WA-8928", customer: "Neha Gupta", items: "Organic Potatoes (2kg), Fresh Coriander (2)", total: 90, time: "28 mins ago", status: "Delivered" }
  ]);

  // Inventory list
  const [inventory, setInventory] = useState([
    { name: "Fresh Red Onions", sku: "VEG-ON-001", stock: 120, status: "In Stock", price: 40 },
    { name: "Organic Potatoes", sku: "VEG-POT-002", stock: 150, status: "In Stock", price: 30 },
    { name: "Ripe Vine Tomatoes", sku: "VEG-TOM-003", stock: 90, status: "Low Stock", price: 50 },
    { name: "Farm Fresh Milk", sku: "DAI-MLK-004", stock: 80, status: "In Stock", price: 60 },
    { name: "Whole Wheat Bread", sku: "BAK-BRD-005", stock: 4, status: "Critical", price: 45 },
    { name: "Premium Basmati Rice", sku: "STP-RCE-006", stock: 200, status: "In Stock", price: 120 }
  ]);

  const advanceOrderStatus = (orderId: string) => {
    setOrders(prevOrders => 
      prevOrders.map(order => {
        if (order.id !== orderId) return order;
        
        let nextStatus: MockOrder["status"] = order.status;
        if (order.status === "Pending") nextStatus = "Confirmed";
        else if (order.status === "Confirmed") nextStatus = "Out for Delivery";
        else if (order.status === "Out for Delivery") nextStatus = "Delivered";
        
        return { ...order, status: nextStatus };
      })
    );
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setSyncMessage("Sync complete! 10,249 products successfully pushed to WhatsApp Cloud Catalog.");
      // randomise some stock slightly to show live updates
      setInventory(prev => 
        prev.map(item => ({
          ...item,
          stock: Math.max(0, item.stock + Math.floor(Math.random() * 21) - 10)
        }))
      );
    }, 2000);
  };

  return (
    <div className="w-full flex flex-col bg-card dark:bg-[#0c1225] border border-card-border/80 rounded-3xl overflow-hidden shadow-2xl transition-colors duration-300">
      
      {/* Dashboard Tabs Bar */}
      <div className="bg-background/80 dark:bg-[#070b16]/90 border-b border-card-border/50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-primary animate-pulse"></span>
          <h4 className="font-extrabold text-sm uppercase tracking-wider text-muted-foreground">Admin Workspace Portal</h4>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex bg-muted dark:bg-[#131b2e] p-1 rounded-xl border border-card-border/30">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === "analytics"
                ? "bg-white dark:bg-primary text-slate-900 dark:text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Revenue Analytics
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === "orders"
                ? "bg-white dark:bg-primary text-slate-900 dark:text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Order Queue
          </button>
          <button
            onClick={() => setActiveTab("inventory")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === "inventory"
                ? "bg-white dark:bg-primary text-slate-900 dark:text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Inventory Sync
          </button>
        </div>
      </div>

      {/* Showcase Content Panel */}
      <div className="p-6 md:p-8 min-h-[420px] bg-background/30 transition-colors duration-300">
        
        {/* TAB 1: ANALYTICS */}
        {activeTab === "analytics" && (
          <div className="flex flex-col gap-6 animate-fadeIn">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card dark:bg-[#11192e] border border-card-border/40 p-4.5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-bold uppercase tracking-wider">Total Sales</span>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-xl md:text-2xl font-black text-foreground">₹3,82,490</span>
                  <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    +12.4% <ArrowUpRight className="w-2.5 h-2.5" />
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">From WhatsApp API orders</p>
              </div>

              <div className="bg-card dark:bg-[#11192e] border border-card-border/40 p-4.5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-bold uppercase tracking-wider">Orders Sync</span>
                  <ShoppingBag className="w-4 h-4 text-primary" />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-xl md:text-2xl font-black text-foreground">1,248</span>
                  <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    +8.1% <ArrowUpRight className="w-2.5 h-2.5" />
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">Processed successfully</p>
              </div>

              <div className="bg-card dark:bg-[#11192e] border border-card-border/40 p-4.5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-bold uppercase tracking-wider">AI Resolution</span>
                  <Bot className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-xl md:text-2xl font-black text-foreground">92.4%</span>
                  <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    +2.3% <ArrowUpRight className="w-2.5 h-2.5" />
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">No human assistance needed</p>
              </div>

              <div className="bg-card dark:bg-[#11192e] border border-card-border/40 p-4.5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-bold uppercase tracking-wider">Store Users</span>
                  <Users className="w-4 h-4 text-indigo-500" />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-xl md:text-2xl font-black text-foreground">458</span>
                  <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    +15.7% <ArrowUpRight className="w-2.5 h-2.5" />
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">Active shopping today</p>
              </div>
            </div>

            {/* Custom SVG Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Sales Chart */}
              <div className="bg-card dark:bg-[#11192e] border border-card-border/40 p-5 rounded-2xl shadow-sm">
                <h5 className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider mb-4">Weekly Sales Volume (₹ in thousands)</h5>
                <div className="h-44 w-full flex items-end justify-between px-2 pt-2 relative">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10 border-b border-card-border">
                    <div className="border-b border-dashed border-slate-500 w-full h-0"></div>
                    <div className="border-b border-dashed border-slate-500 w-full h-0"></div>
                    <div className="border-b border-dashed border-slate-500 w-full h-0"></div>
                  </div>
                  
                  {/* Bar columns */}
                  {[
                    { day: "Mon", val: 32, h: "h-[45%]" },
                    { day: "Tue", val: 45, h: "h-[60%]" },
                    { day: "Wed", val: 39, h: "h-[52%]" },
                    { day: "Thu", val: 58, h: "h-[80%]" },
                    { day: "Fri", val: 64, h: "h-[88%]" },
                    { day: "Sat", val: 78, h: "h-[100%]" },
                    { day: "Sun", val: 72, h: "h-[94%]" }
                  ].map((bar, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 z-10 w-full">
                      <div className="text-[10px] font-bold text-primary opacity-0 hover:opacity-100 transition-opacity bg-background px-1.5 py-0.5 rounded shadow-md border border-card-border/35">₹{bar.val}k</div>
                      <div className={`w-6 md:w-8 bg-gradient-to-t from-primary to-emerald-400 rounded-t-lg ${bar.h} hover:scale-x-105 hover:brightness-110 transition-all duration-300 shadow-lg shadow-primary/10`}></div>
                      <span className="text-[10px] font-bold text-muted-foreground">{bar.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bot Resolution Efficiency */}
              <div className="bg-card dark:bg-[#11192e] border border-card-border/40 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider mb-4">Chatbot Autopilot Performance</h5>
                  <div className="flex items-center gap-8 justify-center py-4">
                    {/* SVG Pie Chart Mockup */}
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="3" />
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--primary)" strokeWidth="3" strokeDasharray="92 8" strokeDashoffset="0" className="transition-all duration-1000" />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-xl font-black text-foreground">92.4%</span>
                        <span className="text-[9px] uppercase tracking-wider font-bold text-muted-foreground">Automated</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-primary"></span>
                        <div>
                          <p className="text-xs font-bold text-foreground">AI Autonomous</p>
                          <p className="text-[10px] text-muted-foreground">92.4% (Orders & FAQs)</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-slate-400 dark:bg-slate-700"></span>
                        <div>
                          <p className="text-xs font-bold text-foreground">Human Support Handoff</p>
                          <p className="text-[10px] text-muted-foreground">7.6% (Special Requests)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-card-border/40 pt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> OpenAI Intent Agent Active</span>
                  <span>Uptime: 99.99%</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: ORDER QUEUE */}
        {activeTab === "orders" && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h5 className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider">Incoming WhatsApp Orders (Real-time Sync)</h5>
              <span className="text-[10px] bg-emerald-500/10 text-primary border border-primary/20 font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 animate-pulse">
                ● Live updates active
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-card-border/60 text-muted-foreground text-xs uppercase font-extrabold">
                    <th className="pb-3">Order ID</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Items Requested</th>
                    <th className="pb-3 text-right">Total Price</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border/30">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-500/5 transition-colors">
                      <td className="py-4 font-bold text-slate-800 dark:text-slate-200">{order.id}</td>
                      <td className="py-4 font-semibold text-foreground">{order.customer}</td>
                      <td className="py-4 text-xs text-muted-foreground max-w-[220px] truncate" title={order.items}>{order.items}</td>
                      <td className="py-4 font-bold text-right">₹{order.total}</td>
                      <td className="py-4 text-center">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md inline-block ${
                          order.status === "Pending" ? "bg-amber-500/15 text-amber-500" :
                          order.status === "Confirmed" ? "bg-blue-500/15 text-blue-500" :
                          order.status === "Out for Delivery" ? "bg-purple-500/15 text-purple-500" :
                          "bg-emerald-500/15 text-emerald-500"
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        {order.status !== "Delivered" ? (
                          <button
                            onClick={() => advanceOrderStatus(order.id)}
                            className="text-xs font-extrabold bg-primary hover:bg-primary-hover text-white px-3 py-1.5 rounded-lg transition-all active:scale-95 shadow-sm"
                          >
                            {order.status === "Pending" && "Approve Order"}
                            {order.status === "Confirmed" && "Assign Driver"}
                            {order.status === "Out for Delivery" && "Mark Delivered"}
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                            <Check className="w-3.5 h-3.5" /> Order Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: INVENTORY SYNC */}
        {activeTab === "inventory" && (
          <div className="flex flex-col gap-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-card-border/50 pb-4">
              <div>
                <h5 className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider">Store Database SKUs Sync</h5>
                <p className="text-xs text-muted-foreground mt-0.5">{syncMessage}</p>
              </div>
              
              <button
                onClick={handleSync}
                disabled={syncing}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-primary dark:hover:bg-primary-hover text-white dark:text-primary-foreground text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
                {syncing ? "Syncing Catalogue..." : "Sync Stock with WhatsApp"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inventory.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card dark:bg-[#11192e] border border-card-border/40 p-4 rounded-xl flex items-center justify-between hover:border-primary/20 transition-all shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-background dark:bg-[#17223e] flex items-center justify-center font-bold border border-card-border/30">
                      📦
                    </div>
                    <div>
                      <h6 className="font-bold text-sm text-foreground">{item.name}</h6>
                      <p className="text-[10px] text-muted-foreground uppercase mt-0.5">{item.sku}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-bold text-foreground">₹{item.price}/kg</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Price</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-foreground">{item.stock} units</p>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        item.status === "In Stock" ? "bg-emerald-500/10 text-emerald-500" :
                        item.status === "Low Stock" ? "bg-amber-500/10 text-amber-500" :
                        "bg-rose-500/10 text-rose-500"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
