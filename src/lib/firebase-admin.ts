import admin from "firebase-admin";

const serviceAccount = require("../../firebase-admin-key.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });
}

export const authAdmin = admin.auth();
export const dbAdmin = admin.firestore();
