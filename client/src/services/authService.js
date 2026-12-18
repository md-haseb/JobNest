import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase/firebase";

export const registerUser = async (fullName, email, password) => {
  // Create the Firebase user account
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  // Update the user's display name
  await updateProfile(userCredential.user, {
    displayName: fullName,
  });

  return userCredential.user;
};

// Login
export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );

  return userCredential.user;
};

// Logout
export const logoutUser = async () => {
  await signOut(auth);
};

// Forgot Password
export const resetPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};
