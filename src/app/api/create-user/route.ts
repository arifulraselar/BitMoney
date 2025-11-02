import { NextResponse } from "next/server";
import { authAdmin, dbAdmin } from "@/lib/firebase-admin";

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json();

    // নতুন ইউজার তৈরি করো
    const userRecord = await authAdmin.createUser({
      email,
      password,
    });

    // Firestore এ ইউজার তথ্য সংরক্ষণ করো
    await dbAdmin.collection("users").doc(userRecord.uid).set({
      email,
      role,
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
