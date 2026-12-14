import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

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
