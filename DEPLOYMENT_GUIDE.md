# 📦 AeroMesh Deployment Guide

Complete step-by-step instructions for setting up and deploying your AeroMesh prototype.

---

## 🎯 Deployment Options

1. **Local Testing** - Run on your computer (no hosting)
2. **Firebase Hosting** - Free, fast, includes SSL
3. **Netlify** - Drag-and-drop deployment
4. **GitHub Pages** - Version controlled hosting

---

## 🔧 Option 1: Local Testing (Recommended for Development)

### **Step 1: Set Up Firebase Project**

1. **Go to Firebase Console:**
   - Visit [https://console.firebase.google.com/](https://console.firebase.google.com/)
   - Sign in with your Google account

2. **Create New Project:**
   - Click "Add project"
   - Project name: `AeroMesh` (or your preference)
   - Disable Google Analytics (optional for demo)
   - Click "Create project"

3. **Enable Realtime Database:**
   - In left sidebar: **Build** → **Realtime Database**
   - Click "Create Database"
   - Select location (choose closest to you)
   - **Start in test mode** (for demo purposes)
   - Click "Enable"

4. **Get Web App Configuration:**
   - Click the ⚙️ (gear icon) → **Project settings**
   - Scroll down to "Your apps"
   - Click the **</>** (Web) icon
   - Register app with nickname: `AeroMesh Web`
   - **Copy the firebaseConfig object** (you'll need this)

### **Step 2: Configure Your Project**

1. **Open `firebase-config.js` in a text editor**

2. **Replace the placeholder values:**

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",           // Your actual API key
  authDomain: "aeromesh-12345.firebaseapp.com",            // Your project domain
  databaseURL: "https://aeromesh-12345-default-rtdb.firebaseio.com",  // Your DB URL
  projectId: "aeromesh-12345",                              // Your project ID
  storageBucket: "aeromesh-12345.appspot.com",             // Your storage bucket
  messagingSenderId: "123456789012",                        // Your sender ID
  appId: "1:123456789012:web:abcdef123456"                 // Your app ID
};
```

3. **Save the file**

### **Step 3: Test Locally**

1. **Open Files in Browser:**
   - Double-click `aircraft-console.html` (opens in default browser)
   - Right-click `atc-dashboard.html` → Open with → [Your Browser]
   - Or drag both files into separate browser tabs

2. **Test Communication:**
   - In **Aircraft Console**: 
     - Fill in Flight ID (e.g., "AI101")
     - Enter a test message
     - Click "Send Message"
   
   - In **ATC Dashboard**:
     - The message should appear within 1-2 seconds
     - Check if aircraft info is displayed correctly

3. **Test Emergency:**
   - In Aircraft Console: Click "SEND EMERGENCY ALERT"
   - In ATC Dashboard: Red banner should appear with alert sound notification

4. **Check Browser Console:**
   - Press `F12` to open Developer Tools
   - Click "Console" tab
   - Look for any errors (should show "Aircraft Console initialized" / "ATC Dashboard initialized")

---

## 🚀 Option 2: Firebase Hosting (Professional Deployment)

### **Prerequisites**
- Node.js installed ([Download](https://nodejs.org/))
- Firebase CLI installed
- Completed Option 1 (Firebase project setup)

### **Step 1: Install Firebase CLI**

Open Command Prompt / Terminal:

```bash
npm install -g firebase-tools
```

### **Step 2: Login to Firebase**

```bash
firebase login
```

This will open a browser window to authenticate.

### **Step 3: Initialize Firebase Hosting**

Navigate to your AeroMesh folder:

```bash
cd C:\Users\stepc\OneDrive\Desktop\AeroMesh
```

Initialize hosting:

```bash
firebase init hosting
```

**Configuration Prompts:**

```
? What do you want to use as your public directory? 
  → Type: .  (current directory)
  
? Configure as a single-page app? 
  → Type: n  (No)
  
? File aircraft-console.html already exists. Overwrite? 
  → Type: n  (No)
  
? File atc-dashboard.html already exists. Overwrite? 
  → Type: n  (No)
```

### **Step 4: Deploy to Firebase**

```bash
firebase deploy --only hosting
```

**Output will show:**
```
✔ Deploy complete!

Project Console: https://console.firebase.google.com/project/aeromesh-12345/overview
Hosting URL: https://aeromesh-12345.web.app
```

### **Step 5: Access Your Live Site**

- **Aircraft Console:** `https://your-project-id.web.app/aircraft-console.html`
- **ATC Dashboard:** `https://your-project-id.web.app/atc-dashboard.html`

---

## 🎨 Option 3: Netlify (Easiest Deployment)

### **Method A: Drag and Drop**

1. **Go to Netlify:**
   - Visit [https://app.netlify.com/drop](https://app.netlify.com/drop)

2. **Drag Your Folder:**
   - Drag the entire `AeroMesh` folder onto the drop zone
   - Wait for upload (usually < 30 seconds)

3. **Get Your URL:**
   - Netlify will generate a random URL like `https://random-name-12345.netlify.app`
   - Click "Site settings" → "Change site name" to customize

### **Method B: Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Navigate to project
cd C:\Users\stepc\OneDrive\Desktop\AeroMesh

# Deploy
netlify deploy
```

Follow the prompts:
- Create & configure a new site
- Deploy path: `.` (current directory)
- Publish

---

## 🐙 Option 4: GitHub Pages

### **Step 1: Create GitHub Repository**

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `aeromesh`
3. Keep it public
4. Don't initialize with README (you already have one)

### **Step 2: Push Your Code**

Open Command Prompt in your AeroMesh folder:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial AeroMesh prototype"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/aeromesh.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### **Step 3: Enable GitHub Pages**

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Under "Source": Select `main` branch
5. Click **Save**

Your site will be live at:
`https://YOUR_USERNAME.github.io/aeromesh/aircraft-console.html`

---

## 🔒 Security Configuration

### **For Production (After Demo):**

1. **Update Firebase Database Rules:**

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

2. **Add Firebase Authentication:**
- Enable Email/Password or Anonymous auth in Firebase Console
- Update code to require sign-in before sending messages

3. **Environment Variables:**
- Don't commit `firebase-config.js` with real credentials to public repos
- Use environment variables for API keys in production

---

## 🧪 Testing Checklist

### **Pre-Deployment Tests:**

- [ ] Firebase configuration is correct
- [ ] Both pages load without errors
- [ ] Messages send from Aircraft Console
- [ ] Messages appear on ATC Dashboard in real-time
- [ ] Emergency button triggers red banner
- [ ] Connection status indicators work
- [ ] No console errors (check with F12)

### **Post-Deployment Tests:**

- [ ] Live URLs are accessible
- [ ] HTTPS is working (secure connection)
- [ ] Real-time sync works on deployed version
- [ ] Test from different devices/networks
- [ ] Mobile responsiveness (open on phone)

---

## 🐛 Troubleshooting

### **Problem: "Firebase is not defined" Error**

**Solution:**
- Check that Firebase CDN links are before `firebase-config.js`
- Verify internet connection (Firebase CDN needs to load)
- Clear browser cache and refresh

### **Problem: Messages Not Appearing**

**Solution:**
1. Open browser console (F12)
2. Check for Firebase errors
3. Verify `databaseURL` in `firebase-config.js` is correct
4. Ensure Firebase Realtime Database is in Test Mode
5. Check database rules allow read/write

### **Problem: "Permission Denied" Error**

**Solution:**
- Firebase Database is not in Test Mode
- Go to Firebase Console → Realtime Database → Rules tab
- Set rules to:
  ```json
  {
    "rules": {
      ".read": true,
      ".write": true
    }
  }
  ```
- Publish changes

### **Problem: Local Files Not Loading Firebase**

**Solution:**
- Some browsers block Firebase on `file://` protocol
- Use a local server:
  ```bash
  # Python 3
  python -m http.server 8000
  
  # Python 2
  python -m SimpleHTTPServer 8000
  ```
- Then visit `http://localhost:8000/aircraft-console.html`

### **Problem: CORS Errors**

**Solution:**
- This shouldn't happen with Firebase
- If it does, deploy to hosting (Option 2 or 3)
- Don't use `file://` protocol

---

## 📊 Performance Optimization

### **For Presentation:**

1. **Pre-load Firebase:**
   - Open both pages 5 minutes before demo
   - Firebase SDK will be cached
   - First message will be instant

2. **Clear Old Messages:**
   - Go to Firebase Console → Realtime Database
   - Delete old test messages under `messages` node
   - Keeps demo clean

3. **Disable Animations (if laggy):**
   - Comment out animations in `styles.css` if projector lags
   - Remove `animation:` properties

---

## 🌐 Custom Domain (Optional)

### **For Firebase Hosting:**

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow verification steps
4. Update DNS records with your domain provider

### **For Netlify:**

1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS with provided records

---

## 📱 Mobile Testing

### **Access from Phone:**

1. **Deploy to hosting** (Options 2, 3, or 4)
2. **Open URL on phone browser**
3. **Test touch interactions:**
   - Buttons should be easy to tap
   - Forms should be mobile-friendly
   - Emergency button should work

---

## 🎥 Recording Demo Video

### **If Internet Fails at Venue:**

1. **Record a Backup Video:**
   - Use OBS Studio (free) or screen recorder
   - Record both Aircraft Console and ATC Dashboard side-by-side
   - Show real-time message delivery
   - Keep video under 2 minutes

2. **Demo from Video:**
   - Explain what's happening as video plays
   - Emphasize it's a real, working system
   - Show Firebase Console as proof

---

## 📋 Pre-Competition Checklist

### **Day Before:**
- [ ] Test on the actual presentation device
- [ ] Verify internet connection at venue
- [ ] Have backup video ready
- [ ] Export Firebase config as backup
- [ ] Test from mobile hotspot (backup internet)

### **Competition Day:**
- [ ] Arrive early to test setup
- [ ] Open pages and verify Firebase connection
- [ ] Send one test message to confirm
- [ ] Have backup tabs ready (refresh if needed)
- [ ] Keep phone hotspot ready as internet backup

---

## 🆘 Emergency Backup Plan

### **If Everything Fails:**

1. **Use Screenshots:**
   - Take screenshots of working system beforehand
   - Walk through the flow using images
   - Explain the technical architecture

2. **Use Firebase Console:**
   - Show the database in Firebase Console
   - Explain how data flows
   - Demonstrate the real-time sync concept

3. **Stay Confident:**
   - Technical issues happen at demos
   - Explain what should be happening
   - Show code if needed
   - Judges care about your understanding

---

## 📞 Support Resources

### **Documentation:**
- Firebase: [firebase.google.com/docs](https://firebase.google.com/docs)
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- GitHub Pages: [pages.github.com](https://pages.github.com)

### **Community:**
- Stack Overflow (tag: firebase)
- Firebase Community Slack
- GitHub Discussions

---

## ✅ Final Deployment Steps Summary

1. **Setup Firebase project** ✓
2. **Configure `firebase-config.js`** ✓
3. **Test locally** ✓
4. **Deploy to hosting** ✓
5. **Test live URLs** ✓
6. **Prepare backup** ✓
7. **Practice demo flow** ✓
8. **Ready for competition!** 🚀

---

**Good luck with your deployment and presentation!** 🏆

*For pitch script, see `PITCH_SCRIPT.md`*  
*For technical details, see `README.md`*
