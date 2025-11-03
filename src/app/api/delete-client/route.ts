import { NextResponse } from "next/server";
import { authAdmin, dbAdmin } from "@/lib/firebase-admin";

export async function DELETE(req: Request) {
  try {
    const { uid } = await req.json();

    if (!uid) {
      return NextResponse.json(
        { success: false, error: "User ID (uid) is required" },
        { status: 400 }
      );
    }

    const userCollection = dbAdmin.collection("bitpay").doc("user").collection("id");

    // 🔹 Firestore থেকে ইউজার ডিলিট করা
    await userCollection.doc(uid).delete();

    // 🔹 Firebase Authentication থেকে ইউজার ডিলিট করা
    await authAdmin.deleteUser(uid);

    return NextResponse.json({
      success: true,
      message: `User ${uid} deleted successfully.`,
    });
  } catch (error: any) {
    console.error("Error deleting user:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete client" },
      { status: 500 }
    );
  }
}
