import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, db } from '../services/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [userRole, setUserRole] = useState(null); // 'citizen' | 'ngo' | null
    const [loading, setLoading] = useState(true);

    async function loginWithGoogle() {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            // Check if user has a role in Firestore
            const userDoc = await getDoc(doc(db, "users", result.user.uid));
            if (userDoc.exists()) {
                setUserRole(userDoc.data().role);
            } else {
                // New user, role will be set in registration flow
                setUserRole(null);
            }
        } catch (error) {
            console.error("Login failed", error);
            // DEMO FALLBACK
            alert("Firebase Login Failed (likely due to missing config). Signing in as DEMO USER.");
            const mockUser = {
                uid: 'demo_user_123',
                email: 'demo@example.com',
                displayName: 'Demo Citizen'
            };
            setCurrentUser(mockUser);
            // Navigate to role selection effectively by having null role initially
            setUserRole(null);
        }
    }

    function logout() {
        setUserRole(null);
        setCurrentUser(null);
        return signOut(auth).catch(err => console.log("Sign out (demo or real)"));
    }

    // Helper to set role after selection
    async function assignRole(role) {
        if (!currentUser) return;
        try {
            await setDoc(doc(db, "users", currentUser.uid), {
                email: currentUser.email,
                role: role,
                createdAt: new Date()
            }, { merge: true });
        } catch (e) {
            console.warn("Using demo role assignment");
        }
        setUserRole(role);
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user);
            if (user) {
                // Fetch role
                // In a real app we might want to do this more robustly
                try {
                    const userDoc = await getDoc(doc(db, "users", user.uid));
                    if (userDoc.exists()) {
                        setUserRole(userDoc.data().role);
                    }
                } catch (e) {
                    console.error("Error fetching user role", e);
                }
            } else {
                setUserRole(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        userRole,
        loginWithGoogle,
        logout,
        assignRole,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
