import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';
import { getMessaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyAeeWkN-HFur-dqts8edccSO1IFvXz-n_g",
  authDomain: "spack-of-victory.firebaseapp.com",
  databaseURL: "https://spack-of-victory-default-rtdb.firebaseio.com",
  projectId: "spack-of-victory",
  storageBucket: "spack-of-victory.firebasestorage.app",
  messagingSenderId: "591079377169",
  appId: "1:591079377169:web:f0ed388bbe4f707b38e4b0",
  measurementId: "G-9NM2BRJR7M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const database = getDatabase(app);
export const storage = getStorage(app);
export const messaging = getMessaging(app);

export default app;