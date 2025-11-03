import { NextResponse } from "next/server";
import { dbAdmin } from "@/lib/firebase-admin";

export async function GET(req: Request, context: { params: Promise<{ uid: string }> }) {
  const { uid } = await context.params; // ✅ এখানে await ব্যবহার করা হয়েছে

  if (!uid) {
    return NextResponse.json({ success: false, error: "User ID (uid) is required" }, { status: 400 });
  }

  const userDocRef = dbAdmin.collection("bitpay").doc("user").collection("id").doc(uid);
  const userSnapshot = await userDocRef.get();

  if (!userSnapshot.exists) {
    return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
  }

  const userData = userSnapshot.data();
  const paymentsRef = userDocRef.collection("payments");
  const paymentsSnap = await paymentsRef.get();

  const payments = paymentsSnap.docs.map((paymentDoc) => ({
    id: paymentDoc.id,
    ...paymentDoc.data(),
  }));

  return NextResponse.json({
    success: true,
    data: { uid: userSnapshot.id, ...userData, payments },
  });
}
