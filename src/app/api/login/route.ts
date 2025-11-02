import { NextResponse } from "next/server";
import { authAdmin, dbAdmin } from "@/lib/firebase-admin";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { initializeApp, getApps } from "firebase/app";

// ক্লায়েন্ট Firebase কনফিগ
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

if (!getApps().length) {
  initializeApp(firebaseConfig);
}

const clientAuth = getAuth();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Firebase Auth (Client SDK) দিয়ে লগইন যাচাই
    const userCredential = await signInWithEmailAndPassword(
      clientAuth,
      email,
      password
    );
    const user = userCredential.user;

    // Firestore থেকে ইউজারের ডেটা আনা
    const userCollection = dbAdmin.collection("bitpay").doc("user");
    const idCollection = userCollection.collection("id");

    const snapshot = await idCollection.where("email", "==", email).get();

    if (snapshot.empty) {
      return NextResponse.json(
        { error: "User not found in Firestore" },
        { status: 404 }
      );
    }

    const userData = snapshot.docs[0].data();

    // পাসওয়ার্ড বাদ দেই যদি থেকে থাকে
    if ("password" in userData) {
      delete (userData as any).password;
    }

    return NextResponse.json({
      message: "Login successful",
      id: snapshot.docs[0].id,
      data: userData,
    });
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
