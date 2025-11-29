# ⚡ AeroMesh Quick Start Guide

Get your prototype running in 5 minutes!

---

## 🎯 What You Need

- ✅ Google account (Gmail)
- ✅ Web browser (Chrome recommended)
- ✅ Internet connection
- ✅ This AeroMesh folder

---

## 🚀 5-Minute Setup

### **Step 1: Create Firebase Project (2 minutes)**

1. Go to **https://console.firebase.google.com/**
2. Click **"Add project"**
3. Name it `AeroMesh`
4. Disable Google Analytics (optional)
5. Click **Create project**

---

### **Step 2: Enable Database (1 minute)**

1. In Firebase Console, click **Build** → **Realtime Database**
2. Click **"Create Database"**
3. Choose closest location to you
4. Select **"Start in test mode"**
5. Click **Enable**

---

### **Step 3: Get Configuration (1 minute)**

1. Click ⚙️ (gear icon) → **Project settings**
2. Scroll to "Your apps" → Click **</>** (Web icon)
3. Register app: `AeroMesh Web`
4. **Copy the firebaseConfig object** (all 7 lines)

---

### **Step 4: Update Config File (30 seconds)**

1. Open `firebase-config.js` in this folder
2. Replace the placeholder values with what you copied
3. Save the file

**Example:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXX...",  // Paste your actual values here
  authDomain: "aeromesh-xxxxx.firebaseapp.com",
  databaseURL: "https://aeromesh-xxxxx-default-rtdb.firebaseio.com",
  projectId: "aeromesh-xxxxx",
  storageBucket: "aeromesh-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

---

### **Step 5: Test It! (30 seconds)**

1. **Open `aircraft-console.html`** in your browser
2. **Open `atc-dashboard.html`** in another tab
3. In Aircraft Console:
   - Enter Flight ID: `TEST123`
   - Type a message: `Hello ATC!`
   - Click **Send Message**
4. In ATC Dashboard:
   - Message appears instantly! ✨

---

## ✅ Success Checklist

If everything works, you should see:

- [ ] Both pages load without errors
- [ ] Connection status shows (satellite/wifi/lora)
- [ ] Message sent from Aircraft appears on ATC Dashboard
- [ ] Emergency button shows red banner
- [ ] No errors in browser console (press F12)

---

## 🎬 Ready to Demo!

**For Competition:**
1. Open `index.html` first (shows landing page)
2. Then open both consoles in separate tabs
3. Practice your pitch from `PITCH_SCRIPT.md`
4. Read `COMPETITION_CHECKLIST.md` before the event

---

## 📚 Full Documentation

| File | What It Contains |
|------|------------------|
| `index.html` | Landing page with project overview |
| `aircraft-console.html` | Pilot interface (send messages) |
| `atc-dashboard.html` | Ground control (receive messages) |
| `README.md` | Complete project documentation |
| `FIREBASE_SETUP.md` | Detailed Firebase instructions |
| `DEPLOYMENT_GUIDE.md` | Hosting and deployment options |
| `PITCH_SCRIPT.md` | 1-minute presentation script |
| `COMPETITION_CHECKLIST.md` | Competition day checklist |

---

## 🐛 Troubleshooting

### Messages Not Appearing?
- Check `firebase-config.js` has correct values
- Verify Firebase Realtime Database is in Test Mode
- Check browser console for errors (F12)

### "Firebase is not defined"?
- Check internet connection
- Try different browser (Chrome works best)
- Clear cache and refresh

### Still Stuck?
- Read `FIREBASE_SETUP.md` for detailed help
- Check Firebase Console for database errors
- Ensure all values in config match Firebase Console

---

## 🏆 Competition Tips

### Before Demo:
- Test 5 minutes before your slot
- Clear old messages from Firebase
- Pre-fill aircraft details
- Practice clicking emergency button smoothly

### During Demo:
- Show confidence - you built this!
- Point to screens as you explain
- Emphasize "real-time" and "100% uptime"
- Let judges see the instant sync

### If Internet Fails:
- Have backup video ready
- Show Firebase Console
- Explain architecture verbally
- Stay confident!

---

## 🎉 You're Ready!

Your AeroMesh prototype is now ready to impress judges at Avishkar 2025!

**Key Points to Remember:**
- ✅ Multi-channel communication (Satellite/Wi-Fi/LoRa)
- ✅ 100% uptime guarantee
- ✅ Real-time message delivery
- ✅ Cost-effective solution
- ✅ Scalable to drones, rescue, disaster response

---

**Good luck with your presentation!** 🚀✈️

*For detailed guides, check the other .md files in this folder*
