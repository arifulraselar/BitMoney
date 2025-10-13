"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut, type User as FirebaseUser } from "firebase/auth";
import { auth } from '@/lib/firebase';
import { getUserRole } from '@/lib/data';
import type { User } from '@/lib/types';
import type { LoginSchemaType } from '@/lib/schemas';

export interface AuthContextType {
  user: User | null;
  role: 'admin' | 'client' | null;
  loading: boolean;
  signIn: (data: LoginSchemaType) => Promise<any>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<'admin' | 'client' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This is a mock implementation.
    // Replace with onAuthStateChanged for real Firebase auth.
    const unsubscribe = () => {
        const storedUser = localStorage.getItem("bitmoney_mx_user");
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setRole(parsedUser.role);
        }
        setLoading(false);
    };
    unsubscribe(); // check on mount

    // To use real Firebase Auth, uncomment the following:
    /*
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRole = await getUserRole(firebaseUser.email || '');
        const appUser: User = { ...firebaseUser, role: userRole || undefined };
        setUser(appUser);
        setRole(userRole);
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
    */
  }, []);

  const signIn = async (data: LoginSchemaType) => {
    setLoading(true);
    // This is a mock sign-in.
    // Replace with signInWithEmailAndPassword for real Firebase auth.
    try {
        const userRole = await getUserRole(data.email);
        if (!userRole) {
            throw new Error("Usuario no encontrado o rol no asignado.");
        }
        const mockUser: User = {
            uid: data.email, // using email as uid for mock
            email: data.email,
            displayName: data.email.split('@')[0],
            role: userRole,
            // Add other FirebaseUser properties as needed, or cast appropriately
        } as User;

        setUser(mockUser);
        setRole(userRole);
        localStorage.setItem("bitmoney_mx_user", JSON.stringify(mockUser));
        return mockUser;
    } catch(error) {
        console.error("Sign in failed:", error);
        throw error;
    } finally {
        setLoading(false);
    }

    // To use real Firebase Auth, uncomment the following:
    /*
    try {
        const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
        const firebaseUser = userCredential.user;
        const userRole = await getUserRole(firebaseUser.email || '');
        const appUser: User = { ...firebaseUser, role: userRole || undefined };
        setUser(appUser);
        setRole(userRole);
        setLoading(false);
        return userCredential;
    } catch (error) {
        setLoading(false);
        throw error;
    }
    */
  };

  const signOut = async () => {
    setLoading(true);
    // This is a mock sign-out.
    setUser(null);
    setRole(null);
    localStorage.removeItem("bitmoney_mx_user");
    setLoading(false);

    // To use real Firebase Auth, uncomment the following:
    // await firebaseSignOut(auth);
  };

  const value = { user, role, loading, signIn, signOut };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
