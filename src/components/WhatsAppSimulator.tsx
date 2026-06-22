"use client";

import { useState, useRef, useEffect } from "react";
import { Send, CheckCheck, ShoppingCart, User, AlertCircle, RefreshCw } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  time: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  unit: string;
}

export default function WhatsAppSimulator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "👋 *Welcome to Tryme AI Grocery Bot!* 🛒\n\nI can help you browse, search, and order from our 10,000+ items directly here.\n\n*What would you like to do?*\n1. Browse Categories\n2. Search a product (e.g., *'need onions'*)\n3. View current promotions\n4. Ask for help",
      time: "16:20"
    }
  ]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggestions for quick clicking
  const quickActions = [
    { label: "🔍 'need onions'", text: "I need onions" },
    { label: "🧅 'Add option 1'", text: "Add option 1" },
    { label: "💳 'Checkout'", text: "Checkout" },
    { label: "🌅 'Select Slot A'", text: "A" },
    { label: "🚚 'Track Delivery'", text: "Track" },
    { label: "💬 'Support'", text: "Support" }
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
      time: currentTime
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, cart })
      });
      const data = await response.json();

      // Simulate human-like typing delay
      setTimeout(() => {
        if (data.success) {
          const botMsg: Message = {
            id: (Date.now() + 1).toString(),
            sender: "bot",
            text: data.reply,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          };
          setMessages((prev) => [...prev, botMsg]);
          
          if (data.cart) {
            setCart(data.cart);
          }
        } else {
          const errMsg: Message = {
            id: (Date.now() + 1).toString(),
            sender: "bot",
            text: "⚠️ Sorry, there was an issue processing your request. Please try again.",
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          };
          setMessages((prev) => [...prev, errMsg]);
        }
        setIsTyping(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: "bot",
            text: "❌ Connection error. Please make sure the local server is running.",
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          }
        ]);
      }, 1000);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        sender: "bot",
        text: "👋 *Welcome to Tryme AI Grocery Bot!* 🛒\n\nI can help you browse, search, and order from our 10,000+ items directly here.\n\n*What would you like to do?*\n1. Browse Categories\n2. Search a product (e.g., *'need onions'*)\n3. View current promotions\n4. Ask for help",
        time: "16:20"
      }
    ]);
    setCart([]);
    setIsTyping(false);
  };

  // Convert markdown-like syntax to HTML (e.g., bolding with asterisks)
  const formatWhatsAppText = (text: string) => {
    return text.split("\n").map((line, idx) => {
      // replace *text* with <strong>text</strong>
      const formatted = line.replace(/\*(.*?)\*/g, "<strong>$1</strong>");
      return (
        <span key={idx} className="block min-h-[1.2em]">
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
        </span>
      );
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* WhatsApp Interface Wrapper - 7 Cols */}
      <div className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden border border-card-border/80 shadow-2xl bg-slate-900/5 dark:bg-slate-950/20 backdrop-blur-sm">
        
        {/* Chat Header */}
        <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white text-lg shadow-sm border border-emerald-400/30">
              💬
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide">Tryme AI Grocery Bot</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-[10px] text-emerald-200 font-semibold tracking-wider">online</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleReset}
            className="flex items-center gap-1 text-[11px] font-semibold bg-emerald-800/40 hover:bg-emerald-800/80 transition-colors px-2.5 py-1.5 rounded-lg border border-emerald-700/20"
            title="Reset Chat"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Chat
          </button>
        </div>

        {/* Chat Messages Area */}
        <div className="h-[420px] overflow-y-auto px-4 py-6 flex flex-col gap-4 bg-[#ece5dd] dark:bg-[#0c1221] bg-opacity-95 transition-all relative">
          
          {/* Subtle watermark background */}
          <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-2 bg-[radial-gradient(#128c7e_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] z-10 ${
                msg.sender === "user" ? "self-end items-end" : "self-start items-start"
              }`}
            >
              <div
                className={`px-3.5 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-[#d9fdd3] text-[#111b21] rounded-tr-none"
                    : "bg-white dark:bg-[#1a253a] text-slate-800 dark:text-slate-100 rounded-tl-none border border-card-border/5 dark:border-slate-800"
                }`}
              >
                <div className="whitespace-pre-line">{formatWhatsAppText(msg.text)}</div>
                
                <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-muted-foreground select-none">
                  <span>{msg.time}</span>
                  {msg.sender === "user" && <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />}
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="self-start flex flex-col max-w-[85%] z-10">
              <div className="bg-white dark:bg-[#1a253a] text-slate-500 dark:text-slate-400 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1 border border-card-border/5">
                <span className="text-xs font-semibold mr-1">Bot is typing</span>
                <span className="typing-dots flex gap-0.5 mt-0.5">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="bg-[#f0f2f5] dark:bg-[#090d16] px-4 py-3 border-t border-card-border/30 dark:border-slate-800">
          <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-2">💡 Quick Simulator Inputs (Click to test):</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(action.text)}
                disabled={isTyping}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#151f33] hover:bg-emerald-50 dark:hover:bg-emerald-950/20 text-slate-700 dark:text-slate-200 border border-card-border/30 dark:border-slate-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all font-medium active:scale-95 disabled:opacity-50 shadow-sm"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="bg-[#f0f2f5] dark:bg-[#0b0f19] px-4 py-3 flex items-center gap-2.5 border-t border-card-border/40 dark:border-slate-800"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            placeholder="Type a message to WhatsApp bot..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-[#151f33] text-sm text-slate-800 dark:text-slate-100 placeholder:text-muted-foreground outline-none border border-card-border/20 dark:border-slate-800 focus:border-primary dark:focus:border-primary transition-all shadow-inner"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="p-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white transition-all disabled:opacity-50 disabled:hover:bg-primary active:scale-95 shadow-md shadow-primary/10"
            aria-label="Send message"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>

      {/* Shopping Cart Visualizer - 5 Cols */}
      <div className="lg:col-span-5 flex flex-col bg-card dark:bg-[#0c1225] border border-card-border/80 rounded-3xl p-6 shadow-xl h-[590px]">
        <div className="flex items-center justify-between border-b border-card-border/50 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-primary">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base tracking-wide">Live Shopping Cart</h3>
          </div>
          <span className="text-xs bg-primary/10 text-primary font-bold px-2.5 py-1 rounded-full">
            WhatsApp Synced
          </span>
        </div>

        {/* Cart items scrollbox */}
        <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <span className="text-4xl mb-3 select-none">🛒</span>
              <h4 className="font-bold text-sm text-foreground">Your cart is empty</h4>
              <p className="text-xs text-muted-foreground max-w-[200px] mt-1">
                Type <span className="font-semibold text-primary">"need onions"</span> and choose an option to add items.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-background/60 dark:bg-slate-900/40 p-3.5 rounded-xl border border-card-border/40 hover:border-primary/20 transition-all shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl w-10 h-10 rounded-lg bg-muted flex items-center justify-center select-none border border-card-border/20">
                    {item.image}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{item.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      ₹{item.price} per {item.unit}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-muted px-2.5 py-1 rounded-lg font-bold border border-card-border/20">
                    Qty: {item.quantity}
                  </span>
                  <span className="font-bold text-sm text-foreground">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Total Cost & Slot Info */}
        <div className="border-t border-card-border/50 pt-4 mt-4 flex flex-col gap-3.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-semibold">Subtotal</span>
            <span className="font-bold text-foreground">₹{cartTotal}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-semibold">Delivery Charge</span>
            <span className="text-emerald-500 dark:text-emerald-400 font-bold">FREE</span>
          </div>
          
          <div className="border-t border-dashed border-card-border/50 pt-3 flex items-center justify-between">
            <span className="font-bold text-base text-foreground">Total Bill</span>
            <span className="font-extrabold text-lg text-primary">₹{cartTotal}</span>
          </div>

          {/* Checkout Status Indicator */}
          {cart.length > 0 && (
            <div className="flex gap-2.5 items-start bg-blue-500/5 border border-blue-500/10 text-blue-600 dark:text-blue-400 text-xs px-3.5 py-3 rounded-xl">
              <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Send <span className="font-bold underline">"Checkout"</span> in the chat window to confirm slot and finalize payment.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
