import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, businessName, monthlyOrders, message } = body;

    // Basic validation
    if (!name || !phone || !businessName) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields (Name, Phone, and Business Name)." },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    
    const lead = {
      name,
      phone,
      businessName,
      monthlyOrders: monthlyOrders || "Not specified",
      message: message || "",
      createdAt: new Date()
    };

    await db.collection("leads").insertOne(lead);

    return NextResponse.json({
      success: true,
      message: "Your demo request has been submitted successfully! We will contact you soon."
    });
  } catch (error: any) {
    console.error("Error saving contact lead:", error);
    return NextResponse.json(
      { success: false, error: "An error occurred while saving your request. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const leads = await db.collection("leads").find().toArray();
    return NextResponse.json({ success: true, data: leads });
  } catch (error: any) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch leads." },
      { status: 500 }
    );
  }
}
