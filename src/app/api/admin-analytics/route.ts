import { NextResponse } from "next/server";
import { dbAdmin } from "@/lib/firebase-admin";

export async function GET() {
  try {
    const usersRef = dbAdmin.collection("bitpay").doc("user").collection("id");
    const snapshot = await usersRef.get();

    if (snapshot.empty) {
      return NextResponse.json({
        success: true,
        data: {
          activePortfolio: 0,
          activeClients: 0,
          interestIncome: 0,
          delinquencyRate: 0,
        },
      });
    }

    let activePortfolio = 0;
    let activeClients = 0;
    let totalLoans = 0;
    let overdueLoans = 0;
    let interestIncome = 0;

    // 🔹 Step 1: প্রতিটি ইউজার ঘুরে দেখো
    for (const userDoc of snapshot.docs) {
      const userData = userDoc.data();
      const { status, loanAmount, remainingBalance } = userData;

      totalLoans++;

      // 🔹 Active বা Overdue লোন
      if (status === "active" || status === "overdue") {
        activeClients++;
        activePortfolio += remainingBalance || loanAmount || 0;

        if (status === "overdue") overdueLoans++;
      }

      // 🔹 Payments Subcollection থেকে interest যোগ করো
      const paymentsRef = userDoc.ref.collection("payments");
      const paymentsSnap = await paymentsRef.get();

      paymentsSnap.forEach((paymentDoc) => {
        const paymentData = paymentDoc.data();
        if (paymentData.amountToInterest) {
          interestIncome += paymentData.amountToInterest;
        }
      });
    }

    // 🔹 Delinquency Rate হিসাব
    const delinquencyRate =
      totalLoans > 0 ? (overdueLoans / totalLoans) * 100 : 0;

    return NextResponse.json({
      success: true,
      data: {
        activePortfolio: parseFloat(activePortfolio.toFixed(2)),
        activeClients,
        interestIncome: parseFloat(interestIncome.toFixed(2)),
        delinquencyRate: parseFloat(delinquencyRate.toFixed(2)),
      },
    });
  } catch (error: any) {
    console.error("Error in admin-analytics:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to get analytics" },
      { status: 500 }
    );
  }
}
