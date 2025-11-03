import { NextResponse } from "next/server";
import { dbAdmin } from "@/lib/firebase-admin";

export async function GET() {
  try {
    const userRef = dbAdmin.collection("bitpay").doc("user").collection("id");

    // শুধুমাত্র যাদের role === "client"
    const snapshot = await userRef.where("role", "==", "client").get();

    if (snapshot.empty) {
      return NextResponse.json({ success: true, total: 0, data: [] });
    }

    const users: any[] = [];

    for (const doc of snapshot.docs) {
      const userData = doc.data();
      const paymentsRef = doc.ref.collection("payments");
      const paymentsSnap = await paymentsRef.get();

      const payments = paymentsSnap.docs.map((paymentDoc) => ({
        id: paymentDoc.id,
        ...paymentDoc.data(),
      }));

      users.push({
        uid: doc.id,
        ...userData,
        payments,
      });
    }

    return NextResponse.json({
      success: true,
      total: users.length,
      data: users,
    });
  } catch (error: any) {
    console.error("Error fetching clients with payments:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch clients" },
      { status: 500 }
    );
  }
}
