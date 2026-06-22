"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Bot, ShoppingBag, Layers, Users, BarChart3, Lock, 
  ArrowRight, ShieldCheck, Mail, Key, LogOut, Check, 
  Trash2, Plus, Edit, Save, RefreshCw, Smartphone, 
  MapPin, Clock, Bell, UserCheck, AlertTriangle, Database
} from "lucide-react";

interface Lead {
  _id: string;
  name: string;
  phone: string;
  businessName: string;
  monthlyOrders: string;
  message?: string;
  createdAt: string;
}

export default function DashboardPage() {
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "admin@tryme.ai", password: "••••••••" });
  const [authRole, setAuthRole] = useState<"admin" | "customer">("admin");
  const [loading, setLoading] = useState(false);

  // Active workspace section
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "inventory" | "chatbot" | "customer" | "security">("overview");

  // Leads state
  const [leads, setLeads] = useState<Lead[]>([]);
  const [fetchingLeads, setFetchingLeads] = useState(false);

  // Bot prompt builder state
  const [botTone, setBotTone] = useState("Professional");
  const [customInstructions, setCustomInstructions] = useState(
    "You are a helpful grocery delivery assistant for Tryme AI. Greet the customer, help them search products, list options with pricing, manage their cart, and secure a delivery slot A, B, or C during checkout."
  );
  const [playgroundMsgs, setPlaygroundMsgs] = useState([
    { sender: "bot", text: "Hello! Tryme AI Chatbot is loaded with 'Professional' tone. How can I help you today?" }
  ]);
  const [playgroundInput, setPlaygroundInput] = useState("");
  const [isBotTyping, setIsBotTyping] = useState(false);

  // Interactive mock inventories
  const [inventory, setInventory] = useState([
    { id: "1", name: "Fresh Red Onions", category: "Vegetables", price: 40, stock: 120 },
    { id: "2", name: "Organic Potatoes", category: "Vegetables", price: 30, stock: 150 },
    { id: "3", name: "Ripe Vine Tomatoes", category: "Vegetables", price: 50, stock: 90 },
    { id: "4", name: "Farm Fresh Milk", category: "Dairy", price: 60, stock: 80 },
    { id: "5", name: "Brown Whole Wheat Bread", category: "Bakery", price: 45, stock: 45 },
    { id: "6", name: "Premium Basmati Rice", category: "Staples", price: 120, stock: 200 }
  ]);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingPrice, setEditingPrice] = useState(0);
  const [editingStock, setEditingStock] = useState(0);

  // Interactive mock orders
  const [orders, setOrders] = useState([
    { id: "TMAI-9012", customer: "Rajiv Malhotra", phone: "+91 98210 55432", total: 420, status: "Pending", items: "Premium Basmati Rice (2kg), Farm Fresh Milk (3L)", date: "10 mins ago" },
    { id: "TMAI-9011", customer: "Sneha Kapur", phone: "+91 91234 56789", total: 110, status: "Confirmed", items: "Fresh Red Onions (1kg), Organic Potatoes (1kg), Ripe Vine Tomatoes (1kg)", date: "45 mins ago" },
    { id: "TMAI-9010", customer: "Vikram Sen", phone: "+91 98888 77777", total: 95, status: "Out for Delivery", items: "Brown Whole Wheat Bread (1), Farm Fresh Milk (1L)", date: "1 hour ago" },
    { id: "TMAI-9009", customer: "Divya Nair", phone: "+91 90000 11111", total: 540, status: "Delivered", items: "Sweet Gala Apples (3kg)", date: "3 hours ago" }
  ]);

  // Customer Panel Mock States
  const [savedAddresses, setSavedAddresses] = useState([
    { id: "1", type: "Home", address: "Flat 402, Oakwood Towers, Sector 45, Gurgaon", isDefault: true },
    { id: "2", type: "Office", address: "9th Floor, Tryme AI Headquarters, Cyber City, Gurgaon", isDefault: false }
  ]);
  const [newAddress, setNewAddress] = useState("");
  const [customerOrders, setCustomerOrders] = useState([
    { id: "CUST-7826", store: "Sharma Grocery Mart", date: "June 22, 2026", total: 140, status: "Out for Delivery", eta: "18 mins" },
    { id: "CUST-7612", store: "Daily Essentials Ltd", date: "June 15, 2026", total: 380, status: "Delivered", eta: "Delivered" }
  ]);

  // Fetch leads on mount
  useEffect(() => {
    if (isLoggedIn && authRole === "admin") {
      fetchLeads();
    }
  }, [isLoggedIn, authRole]);

  const fetchLeads = async () => {
    setFetchingLeads(true);
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      if (data.success) {
        setLeads(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFetchingLeads(false);
    }
  };

  const deleteLead = async (leadId: string) => {
    // Simply remove from local list for demo experience
    setLeads(prev => prev.filter(l => l._id !== leadId));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 800);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setActiveTab("overview");
  };

  const startEditInventory = (item: typeof inventory[0]) => {
    setEditingItemId(item.id);
    setEditingPrice(item.price);
    setEditingStock(item.stock);
  };

  const saveInventoryEdit = (id: string) => {
    setInventory(prev => 
      prev.map(item => {
        if (item.id !== id) return item;
        return { ...item, price: editingPrice, stock: editingStock };
      })
    );
    setEditingItemId(null);
  };

  const deleteInventoryItem = (id: string) => {
    setInventory(prev => prev.filter(item => item.id !== id));
  };

  const handlePlaygroundSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!playgroundInput.trim()) return;

    const userText = playgroundInput;
    setPlaygroundMsgs(prev => [...prev, { sender: "user", text: userText }]);
    setPlaygroundInput("");
    setIsBotTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText })
      });
      const data = await res.json();
      
      setTimeout(() => {
        setIsBotTyping(false);
        if (data.success) {
          // Adjust response slightly based on tone
          let modifiedReply = data.reply;
          if (botTone === "Friendly/Playful") {
            modifiedReply = "✨ " + modifiedReply + " Let me know if you need anything else, buddy! 😊";
          } else if (botTone === "Urgent/Discount-driven") {
            modifiedReply = "🔥 Hury up! " + modifiedReply + " (Use code TRYME20 for 20% off!)";
          }
          setPlaygroundMsgs(prev => [...prev, { sender: "bot", text: modifiedReply }]);
        }
      }, 900);
    } catch (err) {
      setTimeout(() => {
        setIsBotTyping(false);
        setPlaygroundMsgs(prev => [...prev, { sender: "bot", text: "Failed to connect to the bot endpoint." }]);
      }, 900);
    }
  };

  const addCustomerAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.trim()) return;
    setSavedAddresses(prev => [
      ...prev,
      { id: Date.now().toString(), type: "Custom Address", address: newAddress, isDefault: false }
    ]);
    setNewAddress("");
  };

  const toggleDefaultAddress = (id: string) => {
    setSavedAddresses(prev => 
      prev.map(addr => ({ ...addr, isDefault: addr.id === id }))
    );
  };

  const advanceOrderStatus = (id: string) => {
    setOrders(prev => 
      prev.map(ord => {
        if (ord.id !== id) return ord;
        let nextStatus = ord.status;
        if (ord.status === "Pending") nextStatus = "Confirmed";
        else if (ord.status === "Confirmed") nextStatus = "Out for Delivery";
        else if (ord.status === "Out for Delivery") nextStatus = "Delivered";
        return { ...ord, status: nextStatus };
      })
    );
  };

  const cancelOrder = (id: string) => {
    setOrders(prev => prev.filter(ord => ord.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans transition-colors duration-300">
      
      {/* Header bar */}
      <header className="h-16 border-b border-slate-800 bg-[#0c1020]/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-emerald-400 flex items-center justify-center">
            <Bot className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
            Tryme<span className="text-primary font-medium">.ai</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs font-bold text-muted-foreground hover:text-white transition-colors">
            ← Back to Landing
          </Link>
          {isLoggedIn && (
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-all text-slate-300 hover:text-white"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col">
        {!isLoggedIn ? (
          
          /* LOGIN SCREEN */
          <div className="flex-grow flex items-center justify-center p-4 py-16 relative">
            {/* background glows */}
            <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
            
            <div className="w-full max-w-md bg-[#0c1225] border border-slate-800/80 p-8 rounded-3xl shadow-2xl relative z-10 animate-fadeIn">
              
              <div className="text-center flex flex-col items-center gap-3.5 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-extrabold text-xl">Sign in to Tryme AI</h2>
                  <p className="text-xs text-muted-foreground mt-1.5">Configure, test, and manage grocery platforms</p>
                </div>
              </div>

              {/* Demo credentials banner */}
              <div className="bg-primary/5 border border-primary/10 text-primary p-3 rounded-xl mb-6 text-xs flex flex-col gap-1 leading-relaxed">
                <span className="font-bold flex items-center gap-1">🔑 Demo Credentials (Autofilled):</span>
                <span>Select role below to populate account access details.</span>
              </div>

              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                
                {/* Role Switcher */}
                <div className="flex bg-[#131b2e] p-1 rounded-xl border border-slate-800 mb-2">
                  <button
                    type="button"
                    onClick={() => setAuthRole("admin")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      authRole === "admin"
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-white"
                    }`}
                  >
                    Store Admin Panel
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthRole("customer")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      authRole === "customer"
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-white"
                    }`}
                  >
                    Customer Portal
                  </button>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                    <input
                      type="email"
                      required
                      readOnly
                      value={authRole === "admin" ? "admin@tryme.ai" : "kushal@customer.com"}
                      className="w-full bg-[#12192d] border border-slate-800 focus:border-primary px-10 py-3 rounded-xl text-sm outline-none text-slate-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Password</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                    <input
                      type="password"
                      required
                      readOnly
                      value="adminpass"
                      className="w-full bg-[#12192d] border border-slate-800 focus:border-primary px-10 py-3 rounded-xl text-sm outline-none text-slate-300"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/10 transition-all flex items-center justify-center gap-2 mt-4 active:scale-97 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Authorizing Token...
                    </>
                  ) : (
                    <>
                      Secure Sign In
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          
          /* AUTHENTICATED DASHBOARD WORKSPACE */
          <div className="flex-grow flex flex-col md:flex-row">
            
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 border-r border-slate-800 bg-[#0a0e1b] p-4 flex flex-col gap-6 select-none">
              
              {/* Account profile block */}
              <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-2xl border border-slate-800/60">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm border border-primary/20">
                  {authRole === "admin" ? "AD" : "KU"}
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-none text-slate-200">
                    {authRole === "admin" ? "Store Administrator" : "Kushal (Customer)"}
                  </h4>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mt-1.5 inline-block">
                    Role: {authRole}
                  </span>
                </div>
              </div>

              {/* Sidebar Menu Links */}
              <nav className="flex flex-col gap-1.5 flex-1">
                
                {authRole === "admin" ? (
                  /* Admin Navigation Options */
                  <>
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === "overview"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <BarChart3 className="w-4 h-4" />
                      Dashboard Overview
                    </button>
                    <button
                      onClick={() => setActiveTab("orders")}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === "orders"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Order Management
                    </button>
                    <button
                      onClick={() => setActiveTab("inventory")}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === "inventory"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Layers className="w-4 h-4" />
                      Inventory Catalog
                    </button>
                    <button
                      onClick={() => setActiveTab("chatbot")}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === "chatbot"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Bot className="w-4 h-4" />
                      Chatbot Playground
                    </button>
                    <button
                      onClick={() => setActiveTab("security")}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === "security"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Lock className="w-4 h-4" />
                      Security Status
                    </button>
                  </>
                ) : (
                  /* Customer Navigation Options */
                  <>
                    <button
                      onClick={() => setActiveTab("customer")}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === "customer"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                      My Delivery Portal
                    </button>
                  </>
                )}

              </nav>

              {/* Secure Token badge */}
              <div className="p-3.5 bg-slate-950/60 rounded-2xl border border-slate-800 flex flex-col gap-1">
                <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> JWT Secure Token
                </span>
                <span className="text-[9px] font-mono text-muted-foreground truncate">
                  sha256.jwt.eyJqdGkiOiJ0bWFpLWFkbWluIn0...
                </span>
              </div>
            </aside>

            {/* Workspace Dashboard View content */}
            <main className="flex-grow p-6 md:p-8 bg-[#070911] overflow-y-auto">
              
              {/* VIEW 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="flex flex-col gap-8 animate-fadeIn">
                  <div>
                    <h2 className="font-extrabold text-xl">Dashboard Overview</h2>
                    <p className="text-xs text-muted-foreground mt-1">Real-time sync performance across active WhatsApp API integrations.</p>
                  </div>

                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl">
                      <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Today's Revenue</p>
                      <p className="text-3xl font-black mt-2">₹12,840</p>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-500 mt-2 font-bold">
                        <span>+14.2%</span> vs yesterday
                      </div>
                    </div>
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl">
                      <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Active Chat Sessions</p>
                      <p className="text-3xl font-black mt-2">84</p>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-500 mt-2 font-bold">
                        <span>+8.1%</span> resolution rate
                      </div>
                    </div>
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl">
                      <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Webhook Latency</p>
                      <p className="text-3xl font-black mt-2">85ms</p>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-500 mt-2 font-bold">
                        <span>Excellent</span> (WhatsApp Gateway)
                      </div>
                    </div>
                  </div>

                  {/* Registered Lead Submissions */}
                  <div className="bg-[#0c1225] border border-slate-850 p-6 rounded-2xl">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                      <div>
                        <h3 className="font-bold text-base">SaaS Lead Registrations</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">Leads submitted via landing page form (Stored in database)</p>
                      </div>
                      <button
                        onClick={fetchLeads}
                        disabled={fetchingLeads}
                        className="p-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-xs font-bold flex items-center gap-1.5 transition-all disabled:opacity-50"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${fetchingLeads ? "animate-spin" : ""}`} />
                        Refresh
                      </button>
                    </div>

                    {leads.length === 0 ? (
                      <div className="py-12 text-center text-muted-foreground text-sm">
                        {fetchingLeads ? "Fetching database leads..." : "No leads found in database. Submit the landing page form to see data appear here."}
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="border-b border-slate-850 text-muted-foreground uppercase font-bold tracking-wider">
                              <th className="pb-3.5">Business Name</th>
                              <th className="pb-3.5">Contact Name</th>
                              <th className="pb-3.5">Phone (WhatsApp)</th>
                              <th className="pb-3.5">Monthly Volume</th>
                              <th className="pb-3.5">Message / Note</th>
                              <th className="pb-3.5 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-850">
                            {leads.map((lead) => (
                              <tr key={lead._id} className="hover:bg-slate-800/10">
                                <td className="py-3.5 font-bold text-slate-200">{lead.businessName}</td>
                                <td className="py-3.5 text-slate-300">{lead.name}</td>
                                <td className="py-3.5 font-mono text-slate-300">{lead.phone}</td>
                                <td className="py-3.5 text-slate-400">{lead.monthlyOrders}</td>
                                <td className="py-3.5 text-slate-400 max-w-[200px] truncate" title={lead.message}>{lead.message || "—"}</td>
                                <td className="py-3.5 text-right">
                                  <button
                                    onClick={() => deleteLead(lead._id)}
                                    className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg border border-red-500/20 transition-all"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* VIEW 2: ORDER MANAGEMENT */}
              {activeTab === "orders" && (
                <div className="flex flex-col gap-6 animate-fadeIn">
                  <div>
                    <h2 className="font-extrabold text-xl">Order Management Queue</h2>
                    <p className="text-xs text-muted-foreground mt-1">Approve, dispatch, and track orders generated via WhatsApp bot.</p>
                  </div>

                  <div className="bg-[#0c1225] border border-slate-850 p-6 rounded-2xl">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-850 text-muted-foreground uppercase font-bold tracking-wider">
                            <th className="pb-3.5">Order ID</th>
                            <th className="pb-3.5">Customer</th>
                            <th className="pb-3.5">Phone Number</th>
                            <th className="pb-3.5">Items</th>
                            <th className="pb-3.5">Total Value</th>
                            <th className="pb-3.5">Status</th>
                            <th className="pb-3.5 text-right">Manage</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-slate-800/10">
                              <td className="py-4 font-bold text-slate-200">{order.id}</td>
                              <td className="py-4 text-slate-300">{order.customer}</td>
                              <td className="py-4 font-mono text-slate-400">{order.phone}</td>
                              <td className="py-4 text-slate-400 max-w-[200px] truncate" title={order.items}>{order.items}</td>
                              <td className="py-4 font-bold text-slate-300">₹{order.total}</td>
                              <td className="py-4">
                                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded ${
                                  order.status === "Pending" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                                  order.status === "Confirmed" ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" :
                                  order.status === "Out for Delivery" ? "bg-purple-500/10 text-purple-500 border border-purple-500/20" :
                                  "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                                }`}>
                                  {order.status}
                                </span>
                              </td>
                              <td className="py-4 text-right flex items-center justify-end gap-2">
                                {order.status !== "Delivered" ? (
                                  <>
                                    <button
                                      onClick={() => advanceOrderStatus(order.id)}
                                      className="px-2.5 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-[10px] font-bold shadow-sm transition-all"
                                    >
                                      {order.status === "Pending" && "Approve"}
                                      {order.status === "Confirmed" && "Assign Driver"}
                                      {order.status === "Out for Delivery" && "Complete"}
                                    </button>
                                    <button
                                      onClick={() => cancelOrder(order.id)}
                                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 text-[10px] font-bold transition-all"
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-1">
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
                </div>
              )}

              {/* VIEW 3: INVENTORY CATALOG */}
              {activeTab === "inventory" && (
                <div className="flex flex-col gap-6 animate-fadeIn">
                  <div>
                    <h2 className="font-extrabold text-xl">Inventory Catalog Sync</h2>
                    <p className="text-xs text-muted-foreground mt-1">Add products or adjust stock levels. Instantly publishes changes to WhatsApp.</p>
                  </div>

                  <div className="bg-[#0c1225] border border-slate-850 p-6 rounded-2xl">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-850 text-muted-foreground uppercase font-bold tracking-wider">
                            <th className="pb-3.5">Product Name</th>
                            <th className="pb-3.5">Category</th>
                            <th className="pb-3.5">Price (₹/kg)</th>
                            <th className="pb-3.5">Stock Level</th>
                            <th className="pb-3.5">Status</th>
                            <th className="pb-3.5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          {inventory.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-800/10">
                              <td className="py-4 font-bold text-slate-200">{item.name}</td>
                              <td className="py-4 text-slate-400">{item.category}</td>
                              
                              <td className="py-4">
                                {editingItemId === item.id ? (
                                  <input
                                    type="number"
                                    value={editingPrice}
                                    onChange={(e) => setEditingPrice(parseInt(e.target.value))}
                                    className="w-16 bg-[#12192d] border border-slate-800 px-2 py-1 rounded-md text-xs font-bold outline-none text-white"
                                  />
                                ) : (
                                  <span>₹{item.price}</span>
                                )}
                              </td>

                              <td className="py-4">
                                {editingItemId === item.id ? (
                                  <input
                                    type="number"
                                    value={editingStock}
                                    onChange={(e) => setEditingStock(parseInt(e.target.value))}
                                    className="w-16 bg-[#12192d] border border-slate-800 px-2 py-1 rounded-md text-xs font-bold outline-none text-white"
                                  />
                                ) : (
                                  <span>{item.stock} units</span>
                                )}
                              </td>

                              <td className="py-4">
                                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded ${
                                  item.stock > 50 ? "bg-emerald-500/10 text-emerald-500" :
                                  item.stock > 10 ? "bg-amber-500/10 text-amber-500" :
                                  "bg-rose-500/10 text-rose-500"
                                }`}>
                                  {item.stock > 50 ? "In Stock" : item.stock > 10 ? "Low Stock" : "Critical"}
                                </span>
                              </td>

                              <td className="py-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  {editingItemId === item.id ? (
                                    <button
                                      onClick={() => saveInventoryEdit(item.id)}
                                      className="p-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all"
                                      title="Save"
                                    >
                                      <Save className="w-3.5 h-3.5" />
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => startEditInventory(item)}
                                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-all"
                                      title="Edit"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => deleteInventoryItem(item.id)}
                                    className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition-all"
                                    title="Delete"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW 4: CHATBOT PLAYGROUND */}
              {activeTab === "chatbot" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
                  
                  {/* Left Controls Column - 5 cols */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div>
                      <h2 className="font-extrabold text-xl">Chatbot AI Customizer</h2>
                      <p className="text-xs text-muted-foreground mt-1">Configure parameters and observe responses immediately in the sandbox.</p>
                    </div>

                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Tone Selector</label>
                        <select
                          value={botTone}
                          onChange={(e) => setBotTone(e.target.value)}
                          className="px-3.5 py-2.5 rounded-xl bg-[#12192d] border border-slate-800 text-slate-300 text-xs font-bold outline-none cursor-pointer"
                        >
                          <option value="Professional">Professional (Helpful & structured)</option>
                          <option value="Friendly/Playful">Friendly/Playful (Uses emojis & casual tones)</option>
                          <option value="Urgent/Discount-driven">Urgent/Discount-driven (Promotes offers & coupons)</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">System Instructions Prompt</label>
                        <textarea
                          rows={6}
                          value={customInstructions}
                          onChange={(e) => setCustomInstructions(e.target.value)}
                          className="px-3.5 py-3 rounded-xl bg-[#12192d] border border-slate-800 text-slate-300 text-xs leading-relaxed outline-none resize-none font-mono"
                        />
                      </div>

                      <div className="flex items-center gap-2.5 text-xs text-emerald-500 dark:text-emerald-400 bg-emerald-500/5 p-3.5 rounded-xl border border-emerald-500/10">
                        <ShieldCheck className="w-5 h-5 shrink-0" />
                        <span>Prompt changes compile immediately onto the API agent.</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Chat Column - 7 cols */}
                  <div className="lg:col-span-7 flex flex-col bg-[#0c1225] border border-slate-850 rounded-3xl overflow-hidden h-[480px]">
                    <div className="bg-[#0a0e1b] px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                          🤖
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-slate-200">Playground Chatbot</h4>
                          <p className="text-[10px] text-muted-foreground mt-0.5">Active Prompt: {botTone}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setPlaygroundMsgs([{ sender: "bot", text: `Hello! Tryme AI Chatbot is loaded with '${botTone}' tone. How can I help you today?` }])}
                        className="text-[10px] font-bold text-slate-400 hover:text-white flex items-center gap-1"
                      >
                        Reset
                      </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 bg-slate-950/20">
                      {playgroundMsgs.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex flex-col max-w-[85%] ${
                            msg.sender === "user" ? "self-end items-end" : "self-start items-start"
                          }`}
                        >
                          <div
                            className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                              msg.sender === "user"
                                ? "bg-primary text-primary-foreground rounded-tr-none font-semibold"
                                : "bg-[#182038] text-slate-100 rounded-tl-none border border-slate-800"
                            }`}
                          >
                            <p className="whitespace-pre-line">{msg.text}</p>
                          </div>
                        </div>
                      ))}

                      {isBotTyping && (
                        <div className="self-start flex flex-col max-w-[85%]">
                          <div className="bg-[#182038] border border-slate-800 px-3 py-2 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                            <span className="text-[10px] font-semibold text-slate-400">Typing</span>
                            <span className="typing-dots flex gap-0.5">
                              <span></span>
                              <span></span>
                              <span></span>
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Send box */}
                    <form onSubmit={handlePlaygroundSend} className="p-3 bg-[#0a0e1b] border-t border-slate-800 flex gap-2">
                      <input
                        type="text"
                        value={playgroundInput}
                        onChange={(e) => setPlaygroundInput(e.target.value)}
                        placeholder="Type standard grocery queries (e.g., 'need onions')"
                        className="flex-1 bg-[#12192d] border border-slate-800 px-4 py-2 rounded-xl text-xs outline-none text-white focus:border-primary transition-all"
                      />
                      <button
                        type="submit"
                        disabled={!playgroundInput.trim() || isBotTyping}
                        className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50"
                      >
                        Send
                      </button>
                    </form>
                  </div>

                </div>
              )}

              {/* VIEW 5: CUSTOMER DELIVERY PORTAL */}
              {activeTab === "customer" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
                  
                  {/* Left Column - Active order tracking */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    <div>
                      <h2 className="font-extrabold text-xl">Customer Delivery Tracker</h2>
                      <p className="text-xs text-muted-foreground mt-1">Track active shipments, verify coordinates, and read delivery updates.</p>
                    </div>

                    {customerOrders.map((ord, idx) => (
                      <div key={idx} className="bg-[#0c1225] border border-slate-850 p-6 rounded-3xl flex flex-col gap-5">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                          <div>
                            <span className="text-[9px] uppercase tracking-wider font-extrabold text-muted-foreground">Order ID</span>
                            <h4 className="font-extrabold text-sm text-slate-200 mt-1">{ord.id}</h4>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] uppercase tracking-wider font-extrabold text-muted-foreground">Status</span>
                            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded block mt-1 ${
                              ord.status === "Out for Delivery" ? "bg-purple-500/15 text-purple-400 border border-purple-500/20" : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                            }`}>
                              {ord.status}
                            </span>
                          </div>
                        </div>

                        {/* Timeline for Out for Delivery */}
                        {ord.status === "Out for Delivery" && (
                          <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-xl border border-primary/10">
                              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-bold text-xs text-foreground">Estimated Arrival: {ord.eta}</h5>
                                <p className="text-[10px] text-muted-foreground mt-1">Your driver, Rajesh Kumar, is 2.4km away approaching Sector 45.</p>
                              </div>
                            </div>

                            {/* Progress bar */}
                            <div className="flex flex-col gap-2 pt-2">
                              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-4/5 animate-pulse"></div>
                              </div>
                              <div className="flex justify-between text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                                <span>Accepted</span>
                                <span>Dispatched</span>
                                <span className="text-primary">Near You</span>
                                <span>Delivered</span>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-900/30 p-3 rounded-xl border border-slate-850">
                          <span className="font-semibold">Store: {ord.store}</span>
                          <span className="font-bold text-primary">Bill: ₹{ord.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Column - Addresses */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div>
                      <h2 className="font-extrabold text-xl">Saved Addresses</h2>
                      <p className="text-xs text-muted-foreground mt-1">Manage delivery locations used for WhatsApp order mapping.</p>
                    </div>

                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-3xl flex flex-col gap-4">
                      <div className="flex flex-col gap-3">
                        {savedAddresses.map((addr) => (
                          <div
                            key={addr.id}
                            className={`p-4 rounded-2xl border flex flex-col gap-2 transition-all relative ${
                              addr.isDefault
                                ? "bg-primary/5 border-primary/30"
                                : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black uppercase text-slate-200 tracking-wider flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-primary" />
                                {addr.type}
                              </span>
                              {addr.isDefault ? (
                                <span className="text-[9px] bg-primary/20 text-primary border border-primary/20 font-bold px-1.5 py-0.5 rounded">
                                  Default
                                </span>
                              ) : (
                                <button
                                  onClick={() => toggleDefaultAddress(addr.id)}
                                  className="text-[9px] text-slate-400 hover:text-white font-bold transition-all"
                                >
                                  Set Default
                                </button>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">{addr.address}</p>
                          </div>
                        ))}
                      </div>

                      {/* Add address form */}
                      <form onSubmit={addCustomerAddress} className="flex flex-col gap-2 border-t border-slate-800 pt-4 mt-2">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Add New Address</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            required
                            value={newAddress}
                            onChange={(e) => setNewAddress(e.target.value)}
                            placeholder="Flat, building, locality, sector..."
                            className="flex-1 bg-[#12192d] border border-slate-800 px-3 py-2 rounded-xl text-xs outline-none text-white focus:border-primary"
                          />
                          <button
                            type="submit"
                            className="p-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl transition-all active:scale-95 shadow"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>

                </div>
              )}

              {/* VIEW 6: SECURITY STATUS */}
              {activeTab === "security" && (
                <div className="flex flex-col gap-6 animate-fadeIn">
                  <div>
                    <h2 className="font-extrabold text-xl">System Security & Shield Center</h2>
                    <p className="text-xs text-muted-foreground mt-1">Audit JWT signature logs, API rate limiting, and database encryption status.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Token Auth Card */}
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl flex flex-col justify-between h-[220px]">
                      <div className="flex flex-col gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-primary flex items-center justify-center border border-primary/20">
                          <ShieldCheck className="w-4.5 h-4.5" />
                        </div>
                        <h4 className="font-bold text-sm text-foreground">JWT Authentication Shield</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Secure token session authentication with RSA-SHA256 signature validation. Revokes active tokens automatically upon role change.
                        </p>
                      </div>
                      <div className="text-[10px] font-bold text-emerald-500 bg-emerald-500/5 py-1.5 px-3 rounded-lg border border-emerald-500/10 w-fit">
                        Status: ACTIVE (128-bit key verified)
                      </div>
                    </div>

                    {/* Rate Limits */}
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl flex flex-col justify-between h-[220px]">
                      <div className="flex flex-col gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20">
                          <AlertTriangle className="w-4.5 h-4.5" />
                        </div>
                        <h4 className="font-bold text-sm text-foreground">API Rate Limiting Shield</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Mitigate webhook spoofing or spam by restricting queries to a maximum of 60 messages/minute per customer WhatsApp ID.
                        </p>
                      </div>
                      <div className="text-[10px] font-bold text-blue-500 bg-blue-500/5 py-1.5 px-3 rounded-lg border border-blue-500/10 w-fit">
                        Limit Config: 60 req/min (Active)
                      </div>
                    </div>

                    {/* Encryption Status */}
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl flex flex-col justify-between h-[220px]">
                      <div className="flex flex-col gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center border border-purple-500/20">
                          <Lock className="w-4.5 h-4.5" />
                        </div>
                        <h4 className="font-bold text-sm text-foreground">AES-256 Field Encryption</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          All customer phone numbers and location addresses are encrypted at rest in the database using high security hash vectors.
                        </p>
                      </div>
                      <div className="text-[10px] font-bold text-purple-500 bg-purple-500/5 py-1.5 px-3 rounded-lg border border-purple-500/10 w-fit">
                        Database Encryption: Standard AES-GCM
                      </div>
                    </div>

                    {/* Cloud Backup */}
                    <div className="bg-[#0c1225] border border-slate-850 p-5 rounded-2xl flex flex-col justify-between h-[220px]">
                      <div className="flex flex-col gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
                          <Database className="w-4.5 h-4.5" />
                        </div>
                        <h4 className="font-bold text-sm text-foreground">MongoDB Atlas Cloud Replica</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Data is backed up across multiple redundant cloud clusters, preventing downtime during store peak periods.
                        </p>
                      </div>
                      <div className="text-[10px] font-bold text-amber-500 bg-amber-500/5 py-1.5 px-3 rounded-lg border border-amber-500/10 w-fit">
                        Atlas Cluster status: Synchronized
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </main>
          </div>
        )}
      </div>

    </div>
  );
}
