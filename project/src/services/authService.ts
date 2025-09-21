import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, database } from '../config/firebase';

interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: 'patient' | 'doctor';
  phone?: string;
  specialization?: string;
  experience?: number;
}

export const registerUser = async (userData: RegisterData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      userData.email,
      userData.password
    );
    
    const user = userCredential.user;
    
    // Save user profile to database
    await set(ref(database, `users/${user.uid}`), {
      uid: user.uid,
      email: userData.email,
      name: userData.name,
      role: userData.role,
      phone: userData.phone || '',
      specialization: userData.specialization || '',
      experience: userData.experience || 0,
      createdAt: new Date().toISOString(),
    });
    
    return user;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};