// Firebase Configuration for AeroMesh
// Your web app's Firebase configuration
// Project: aeromesh-demo

const firebaseConfig = {
  apiKey: "AIzaSyA4MhLCWRJIhtbbxCycpt3eKZ2fdBPfV2I",
  authDomain: "aeromesh-demo.firebaseapp.com",
  databaseURL: "https://aeromesh-demo-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aeromesh-demo",
  storageBucket: "aeromesh-demo.firebasestorage.app",
  messagingSenderId: "171384446233",
  appId: "1:171384446233:web:4bf7f99e795d970ff2b988",
  measurementId: "G-XYRZ7ZTQWX"
};

// Initialize Firebase (using compat library loaded from CDN in HTML files)
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Export for use in other files
window.aeromeshDB = database;

console.log("✅ Firebase initialized successfully for AeroMesh!");


