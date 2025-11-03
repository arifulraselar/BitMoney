import { NextResponse } from "next/server";
import { authAdmin, dbAdmin } from "@/lib/firebase-admin";

export async function POST(req: Request) {
  try {
    const {clientName, clientEmail, password, company, loanAmount, startDate, termInFortnights, interestRate} = await req.json();

    // Check if any required field is missing
    if (!clientName || !clientEmail || !password || !company || !loanAmount || !startDate || !termInFortnights || !interestRate) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // নতুন ইউজার তৈরি করো
    const userRecord = await authAdmin.createUser({
      email: clientEmail,
      password,
    });

    const userCollection = dbAdmin.collection("bitpay").doc("user");
   // Firestore এ ইউজার তথ্য সংরক্ষণ করো
    await userCollection.collection("id").doc(userRecord.uid).set({
      clientName,
      email: clientEmail, 
      password,
      role: "client",
      status: 'active',
      company, 
      loanAmount, 
      startDate, 
      termInFortnights,
      fortnightlyPayment: loanAmount / termInFortnights, 
      interestRate,
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      uid: userRecord.uid,
    });
  } catch (error: any) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
