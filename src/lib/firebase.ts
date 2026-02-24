// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyBgm2bRCDQVtiS1sYF8Wffnu8oPNPzr2OE',
  authDomain: 'daily-log-91977.firebaseapp.com',
  projectId: 'daily-log-91977',
  storageBucket: 'daily-log-91977.firebasestorage.app',
  messagingSenderId: '667854673332',
  appId: '1:667854673332:web:2be396753698da8d7a8ee1',
  measurementId: 'G-2PJK6P4L5D',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
