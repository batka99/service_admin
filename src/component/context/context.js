// authContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../auth/auth'; // Firebase auth import
import { onAuthStateChanged, signInWithEmailAndPassword, signOut} from 'firebase/auth';


const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};




export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser); // Set the authenticated user
            setLoading(false); // Stop loading once the user state is set
        });

        return () => unsubscribe(); // Cleanup on component unmount
    }, []);

    // Login function
    const login = async (email, password) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error) {
            throw new Error(error.message); // Handle login errors
        }
    };

    // Logout function
    const logout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            throw new Error(error.message); // Handle logout errors
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, useAuth }}>
            {children}
        </AuthContext.Provider>
    );
};
