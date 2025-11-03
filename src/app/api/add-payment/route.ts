import { NextResponse } from "next/server";
import { dbAdmin } from "@/lib/firebase-admin";

export async function POST(req: Request) {
  try {
    const { uid, paymentAmount, date } = await req.json();

    if (!uid || !paymentAmount || !date) {
      return NextResponse.json(
        { success: false, error: "uid, paymentAmount, and date are required" },
        { status: 400 }
      );
    }

    const userDocRef = dbAdmin
      .collection("bitpay")
      .doc("user")
      .collection("id")
      .doc(uid);

    const userSnapshot = await userDocRef.get();
    if (!userSnapshot.exists) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    const userData = userSnapshot.data()!;
    const { loanAmount, interestRate, termInFortnights } = userData;

    if (!loanAmount || !interestRate || !termInFortnights) {
      return NextResponse.json(
        { success: false, error: "Loan details are incomplete" },
        { status: 400 }
      );
    }

    // 🔹 Payment হিসাব
    const interestPerFortnight = (loanAmount * (interestRate / 100)) / termInFortnights;
    let amountToInterest = Math.min(paymentAmount, interestPerFortnight);
    let amountToCapital = paymentAmount - amountToInterest;
    let remainingBalance = Math.max(loanAmount - amountToCapital, 0);

    const paymentsRef = userDocRef.collection("payments");
    const paymentDoc = await paymentsRef.add({
      date: date,
      paymentAmount,
      amountToInterest,
      amountToCapital,
      remainingBalance,
      status: "Paid",
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      paymentId: paymentDoc.id,
      amountToCapital,
      amountToInterest,
      remainingBalance,
    });
  } catch (error: any) {
    console.error("Error adding payment:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add payment" },
      { status: 500 }
    );
  }
}
