import { NextResponse } from "next/server";

// Sample product database
const GROCERY_CATALOG = [
  { id: "1", name: "Fresh Red Onions", price: 40, unit: "kg", category: "Vegetables", image: "🧅", stock: 120 },
  { id: "2", name: "Organic Potatoes", price: 30, unit: "kg", category: "Vegetables", image: "🥔", stock: 150 },
  { id: "3", name: "Ripe Vine Tomatoes", price: 50, unit: "kg", category: "Vegetables", image: "🍅", stock: 90 },
  { id: "4", name: "Farm Fresh Milk", price: 60, unit: "litre", category: "Dairy", image: "🥛", stock: 80 },
  { id: "5", name: "Brown Whole Wheat Bread", price: 45, unit: "pack", category: "Bakery", image: "🍞", stock: 45 },
  { id: "6", name: "Sweet Gala Apples", price: 180, unit: "kg", category: "Fruits", image: "🍎", stock: 60 },
  { id: "7", name: "Premium Basmati Rice", price: 120, unit: "kg", category: "Staples", image: "🌾", stock: 200 },
  { id: "8", name: "Fresh Coriander Bunch", price: 15, unit: "bunch", category: "Vegetables", image: "🌿", stock: 100 }
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, cart } = body;
    const cleanMsg = message.toLowerCase().trim();

    // Mock Intent Detection and Response
    let reply = "";
    let intent = "general";
    let detectedProducts: typeof GROCERY_CATALOG = [];
    let updatedCart = cart ? [...cart] : [];
    let cartAction = null;

    // Greeting intent
    if (cleanMsg.match(/\b(hi|hello|hey|greetings|start|whatsapp|chat)\b/)) {
      intent = "greeting";
      reply = "👋 *Welcome to Tryme AI Grocery Bot!* 🛒\n\nI can help you browse, search, and order from our 10,000+ items directly here.\n\n*What would you like to do?*\n1. Browse Categories\n2. Search a product (e.g., 'need onions')\n3. View current promotions\n4. Ask for help";
    }
    // Search/browse products intent
    else if (cleanMsg.match(/\b(onion|onions|potato|potatoes|tomato|tomatoes|milk|bread|apple|apples|rice|coriander|veg|vegetable|fruit|dairy|staple)\b/)) {
      intent = "product_search";
      
      // Match specific products
      let matchedItem = "";
      if (cleanMsg.includes("onion")) matchedItem = "onion";
      else if (cleanMsg.includes("potato")) matchedItem = "potato";
      else if (cleanMsg.includes("tomato")) matchedItem = "tomato";
      else if (cleanMsg.includes("milk")) matchedItem = "milk";
      else if (cleanMsg.includes("bread")) matchedItem = "bread";
      else if (cleanMsg.includes("apple")) matchedItem = "apple";
      else if (cleanMsg.includes("rice")) matchedItem = "rice";
      else if (cleanMsg.includes("coriander")) matchedItem = "coriander";

      if (matchedItem) {
        detectedProducts = GROCERY_CATALOG.filter(p => p.name.toLowerCase().includes(matchedItem));
      } else {
        detectedProducts = GROCERY_CATALOG;
      }

      if (detectedProducts.length > 0) {
        reply = `🔍 Found *${detectedProducts.length} options* for your search. Which would you like to add?\n\n`;
        detectedProducts.forEach((p, idx) => {
          reply += `*${idx + 1}.* ${p.image} ${p.name} - *₹${p.price}/${p.unit}*\n`;
        });
        reply += `\n💡 Reply *'Add [number]'* (e.g. 'Add 1') to add it to your shopping cart.`;
      } else {
        reply = "Sorry, I couldn't find matching products in our catalogue. Try searching for 'onions', 'milk', or 'apples'.";
      }
    }
    // Add to cart intent
    else if (cleanMsg.match(/\b(add|put|buy)\b\s*\d+/) || cleanMsg.match(/^\d+$/)) {
      intent = "add_to_cart";
      const numberMatch = cleanMsg.match(/\d+/);
      const index = numberMatch ? parseInt(numberMatch[0]) - 1 : -1;

      // Let's assume they search for "onions" beforehand. We match options
      // In this demo simulator, we can search the context or default to Onions (option 2 is Organic Potatoes, option 1 is Fresh Red Onions)
      let selectedProduct = GROCERY_CATALOG[0]; // Fresh Red Onions as default 1
      if (index >= 0 && index < GROCERY_CATALOG.length) {
        selectedProduct = GROCERY_CATALOG[index];
      } else if (cleanMsg.includes("2")) {
        selectedProduct = GROCERY_CATALOG[1]; // Potatoes
      }

      const existingIndex = updatedCart.findIndex(item => item.id === selectedProduct.id);
      if (existingIndex > -1) {
        updatedCart[existingIndex].quantity += 1;
      } else {
        updatedCart.push({ ...selectedProduct, quantity: 1 });
      }

      cartAction = { type: "add", product: selectedProduct };
      reply = `✅ Added *1kg of ${selectedProduct.name}* to your cart.\n\n*Your Cart:* ${selectedProduct.image} x1\n*Total:* ₹${selectedProduct.price}\n\nWhat would you like to do next?\n- Type *'Checkout'* to finalize order\n- Type *'Menu'* to add more items`;
    }
    // Checkout intent
    else if (cleanMsg.match(/\b(checkout|pay|done|confirm|buy|order)\b/)) {
      intent = "checkout";
      reply = "🛍️ *Ready to checkout!* \n\nPlease select your preferred delivery slot for today:\n\n*A.* Morning 🌅 (8:00 AM - 11:00 AM)\n*B.* Afternoon ☀️ (1:00 PM - 4:00 PM)\n*C.* Evening 🌆 (6:00 PM - 9:00 PM)\n\nReply with *A, B, or C* to confirm.";
    }
    // Slot selection intent
    else if (cleanMsg.match(/^[a-c]$/)) {
      intent = "slot_selection";
      const slotMap: Record<string, string> = {
        a: "Morning (8:00 AM - 11:00 AM)",
        b: "Afternoon (1:00 PM - 4:00 PM)",
        c: "Evening (6:00 PM - 9:00 PM)"
      };
      const selectedSlot = slotMap[cleanMsg] || "Immediate";
      
      reply = `🎉 *Order Confirmed!* \n\nYour order has been accepted. \n🚚 Slot: *${selectedSlot}*\n💳 Payment Mode: Cash on Delivery / UPI link: tryme.razorpay.me/pay\n\nWe will message you when your driver is out for delivery. Thank you for shopping with Tryme AI!`;
      updatedCart = []; // clear cart after checkout
      cartAction = { type: "clear" };
    }
    // Track order intent
    else if (cleanMsg.match(/\b(track|status|where|delivery|eta)\b/)) {
      intent = "track_order";
      reply = "🚚 *Delivery Tracking Update*\n\nOrder ID: #TMAI-7826\nStatus: *Out for Delivery* 🏍️\nDriver: Rajesh Kumar (+91 98765 43210)\nETA: *18 minutes* (Approaching Sector 15)\n\nLive tracking link: https://tryme.ai/track/7826";
    }
    // Support/human handoff intent
    else if (cleanMsg.match(/\b(support|help|agent|human|talk|speak|complaint)\b/)) {
      intent = "support";
      reply = "⚠️ *Transferring to Support Agent*\n\nI have logged your request. A store representative will connect with you here in this chat shortly. \n\nAverage response time: *< 2 minutes*.";
    }
    // Default reply
    else {
      reply = "🤖 I didn't quite catch that. You can:\n- Search for items like *'onions'*, *'milk'*, or *'bread'*\n- Type *'Checkout'* to complete your order\n- Type *'Track'* to see order status\n- Type *'Support'* to chat with a store executive";
    }

    return NextResponse.json({
      success: true,
      reply,
      intent,
      cart: updatedCart,
      cartAction
    });
  } catch (error: any) {
    console.error("Error in chatbot response:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong in the AI chatbot handler." },
      { status: 500 }
    );
  }
}
