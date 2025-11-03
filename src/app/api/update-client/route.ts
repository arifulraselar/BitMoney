import { NextResponse } from "next/server";
import { dbAdmin } from "@/lib/firebase-admin";

export async function PATCH(req: Request) {
  try {
    const { uid, loanAmount, fortnightlyPayment, status } = await req.json();

    if (!uid) {
      return NextResponse.json(
        { success: false, error: "User ID (uid) is required" },
        { status: 400 }
      );
    }

    // Firestore collection reference
    const userDocRef = dbAdmin.collection("bitpay").doc("user").collection("id").doc(uid);

    // Check if user exists
    const docSnapshot = await userDocRef.get();
    if (!docSnapshot.exists) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    // Update fields
    await userDocRef.update({
      ...(loanAmount !== undefined && { loanAmount }),
      ...(fortnightlyPayment !== undefined && { fortnightlyPayment }),
      ...(status !== undefined && { status }),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "User updated successfully",
    });
  } catch (error: any) {
    console.error("Error updating user:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update user" },
      { status: 500 }
    );
  }
}
