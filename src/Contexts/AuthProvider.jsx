import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContexts';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase.init';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
      const [loading, setLoading] = useState(true);
    const googleProvider = new GoogleAuthProvider();


   
    const createUser = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
    }

    const googleLogin = () => {
    return signInWithPopup(auth, googleProvider);
  };

    const logOut = () => {
    return signOut(auth)
    .then(() => {
      setUser(null); 
    });
};



    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser) =>{
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

     const userInfo = {
        createUser,
        signInUser,
        user,
        logOut,
        googleLogin,
        loading
    }


    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;