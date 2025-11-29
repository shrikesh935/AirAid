# 🔥 Firebase Setup Guide for AeroMesh

Complete step-by-step instructions to set up Firebase for your AeroMesh prototype.

---

## 📋 Prerequisites

- Google account (Gmail)
- Internet connection
- Web browser

---

## 🚀 Step-by-Step Firebase Setup

### **Step 1: Access Firebase Console**

1. Open your web browser
2. Go to [https://console.firebase.google.com/](https://console.firebase.google.com/)
3. Sign in with your Google account

---

### **Step 2: Create a New Project**

1. Click the **"Add project"** button (or **"Create a project"**)

2. **Project Name:**
   - Enter: `AeroMesh` (or any name you prefer)
   - Click **Continue**

3. **Google Analytics:**
   - You can disable this for demo purposes
   - Toggle off "Enable Google Analytics for this project"
   - Click **Continue**

4. **Wait for Creation:**
   - Firebase will create your project (takes ~30 seconds)
   - Click **Continue** when done

---

### **Step 3: Enable Realtime Database**

1. In the left sidebar, click **Build** → **Realtime Database**

2. Click the **"Create Database"** button

3. **Database Location:**
   - Select the region closest to you
   - For India: Choose `asia-south1` or `asia-southeast1`
   - Click **Next**

4. **Security Rules:**
   - Select **"Start in test mode"**
   - This allows read/write access for testing
   - Click **Enable**

5. **Database Created!**
   - You'll see an empty database with URL like:
   - `https://aeromesh-xxxxx-default-rtdb.firebaseio.com/`
   - **Copy this URL** - you'll need it later

---

### **Step 4: Register Web App**

1. In Firebase Console, click the **⚙️ (gear icon)** next to "Project Overview"

2. Select **"Project settings"**

3. Scroll down to **"Your apps"** section

4. Click the **</>** icon (Web platform)

5. **Register App:**
   - App nickname: `AeroMesh Web`
   - Don't check "Firebase Hosting" yet
   - Click **Register app**

6. **Copy Firebase Configuration:**
   - You'll see a code snippet like this:

   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
     authDomain: "aeromesh-12345.firebaseapp.com",
     databaseURL: "https://aeromesh-12345-default-rtdb.firebaseio.com",
     projectId: "aeromesh-12345",
     storageBucket: "aeromesh-12345.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```

7. **Copy this entire object** (select and copy all lines)

8. Click **Continue to console**

---

### **Step 5: Update Your Project Configuration**

1. Open your AeroMesh project folder

2. Find the file: `firebase-config.js`

3. Open it in a text editor (Notepad, VS Code, etc.)

4. **Replace the placeholder config** with your copied configuration:

   **Before:**
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY_HERE",
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
     // ... more placeholders
   };
   ```

   **After:**
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",  // Your actual key
     authDomain: "aeromesh-12345.firebaseapp.com",
     databaseURL: "https://aeromesh-12345-default-rtdb.firebaseio.com",
     projectId: "aeromesh-12345",
     storageBucket: "aeromesh-12345.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```

5. **Save the file**

---

### **Step 6: Test Your Configuration**

1. **Open Aircraft Console:**
   - Double-click `aircraft-console.html`
   - Or drag it into your browser

2. **Open Developer Console:**
   - Press `F12` on your keyboard
   - Click the "Console" tab

3. **Check for Errors:**
   - You should see: `"Aircraft Console initialized"`
   - If you see Firebase errors, recheck your configuration

4. **Open ATC Dashboard:**
   - Open `atc-dashboard.html` in another browser tab
   - Check console for: `"ATC Dashboard initialized"`

5. **Test Message Sending:**
   - In Aircraft Console:
     - Enter Flight ID: `TEST123`
     - Enter a message: `Testing AeroMesh system`
     - Click **"Send Message"**
   
   - In ATC Dashboard:
     - The message should appear within 1-2 seconds!

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Firebase project created
- [ ] Realtime Database enabled (test mode)
- [ ] Web app registered
- [ ] `firebase-config.js` updated with your credentials
- [ ] Aircraft Console opens without errors
- [ ] ATC Dashboard opens without errors
- [ ] Messages sent from Aircraft appear on ATC Dashboard
- [ ] Emergency button triggers red alert banner

---

## 🔒 Database Security Rules

### **For Demo/Testing (Current Setup):**

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

This allows anyone to read/write - **perfect for demos**.

### **For Production (After Competition):**

If you want to secure the database:

1. Go to Firebase Console → Realtime Database → Rules tab

2. Replace with:

```json
{
  "rules": {
    "messages": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

3. Click **Publish**

This requires authentication before sending/receiving messages.

---

## 🐛 Common Issues & Solutions

### **Issue 1: "Firebase is not defined"**

**Cause:** Firebase SDK not loading

**Solution:**
- Check internet connection
- Firebase CDN must be accessible
- Clear browser cache and refresh

---

### **Issue 2: "Permission denied"**

**Cause:** Database rules don't allow access

**Solution:**
1. Go to Firebase Console → Realtime Database → Rules
2. Ensure rules are set to test mode:
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
   ```
3. Click **Publish**

---

### **Issue 3: Messages not appearing**

**Cause:** Wrong database URL or configuration

**Solution:**
1. Check `databaseURL` in `firebase-config.js`
2. Should match URL shown in Firebase Console → Realtime Database
3. Must include full URL: `https://your-project-default-rtdb.firebaseio.com`

---

### **Issue 4: "Failed to load resource"**

**Cause:** Browser blocking Firebase scripts

**Solution:**
- Disable browser extensions (ad blockers)
- Try in Incognito/Private mode
- Use Chrome or Firefox (best compatibility)

---

## 📊 Monitor Your Database

### **View Messages in Real-Time:**

1. Go to Firebase Console → Realtime Database
2. You'll see a tree structure
3. Click to expand `messages` node
4. See all messages from aircraft with:
   - Flight ID
   - Content
   - Timestamp
   - Connection mode
   - Priority

### **Delete Test Messages:**

- Click the ❌ next to any message to delete
- Or right-click node → Delete
- Keeps your demo clean

---

## 🚀 Ready to Deploy?

Once Firebase is working locally:

1. **Deploy to Firebase Hosting:**
   - Follow `DEPLOYMENT_GUIDE.md` → Option 2
   - Makes your app accessible from any device

2. **Or Deploy to Netlify:**
   - Follow `DEPLOYMENT_GUIDE.md` → Option 3
   - Drag-and-drop deployment

---

## 💡 Pro Tips for Competition

### **Before the Demo:**

1. **Test Firebase connection** 5 minutes before your presentation
2. **Clear old messages** from database to keep it clean
3. **Open both pages** early so Firebase SDK is cached
4. **Have screenshots** ready in case of internet issues

### **During the Demo:**

1. Show the Firebase Console on one screen (optional)
2. Demonstrate real-time sync clearly
3. Emphasize the "cloud satellite" concept
4. Highlight emergency alert system

### **Backup Plan:**

- Take screenshots of working system beforehand
- Record a demo video as backup
- Show Firebase Console if live demo fails
- Explain the technical architecture confidently

---

## 📞 Need Help?

### **Firebase Documentation:**
- [Get Started with Realtime Database](https://firebase.google.com/docs/database/web/start)
- [Database Security Rules](https://firebase.google.com/docs/database/security)

### **Troubleshooting:**
- Check browser console (F12 → Console tab)
- Look for red error messages
- Copy error and search on Stack Overflow

### **Community Support:**
- [Firebase Community](https://firebase.google.com/community)
- [Stack Overflow - Firebase tag](https://stackoverflow.com/questions/tagged/firebase)

---

## ✅ Setup Complete!

Your Firebase backend is now configured and ready for the AeroMesh demo.

**Next Steps:**
1. ✓ Firebase setup complete
2. → Test thoroughly before competition
3. → Practice your demo flow
4. → Review `PITCH_SCRIPT.md` for presentation

---

**Good luck with your Avishkar 2025 presentation!** 🚀✈️

*For deployment instructions, see `DEPLOYMENT_GUIDE.md`*  
*For pitch script, see `PITCH_SCRIPT.md`*  
*For technical details, see `README.md`*
