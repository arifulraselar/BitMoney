import { NextResponse } from "next/server";
import { authAdmin, dbAdmin } from "@/lib/firebase-admin";

interface UserData {
  email: string;
  role: string;
}

const DEFAULT_ADMIN = {
  email: "admin@bitmoney.com",
  password: "SuperSecret123!",
  role: "admin",
};

export async function GET() {
  try {
    const userCollection = dbAdmin.collection("bitpay").doc("user");
    const snapshot = await userCollection.collection("id").get();
    console.log("Checking for existing admin accounts...");

    // Firestore এ ইউজার আছে কিনা চেক করো
    const existingAdmin = snapshot.docs.find(
      (doc) => doc.data().role === "admin"
    );

    if (existingAdmin) {
      return NextResponse.json({
        message: "Admin account already exists",
        data: existingAdmin.data(),
      });
    }

    // যদি না থাকে, নতুন Admin তৈরি করো
    const newUser = await authAdmin.createUser({
      email: DEFAULT_ADMIN.email,
      password: DEFAULT_ADMIN.password,
    });
    console.log("New admin user created with UID:", newUser.uid);

    const newUserData: UserData = {
      email: DEFAULT_ADMIN.email,
      role: DEFAULT_ADMIN.role,
    };

    await userCollection.collection("id").doc(newUser.uid).set(newUserData);

    return NextResponse.json({
      message: "Admin account created successfully",
      data: newUserData,
    });
  } catch (error: any) {
    //console.error("Error initializing admin:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
