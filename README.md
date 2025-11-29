# 🚀 AeroMesh: Smart Hybrid Aviation Communication System

## 🎯 Project Overview
**AeroMesh** (also known as **AirAid**) is a 100% uptime aviation communication system that ensures uninterrupted contact between aircraft and Air Traffic Control (ATC) — even in bad weather, no network zones, or satellite failure.

### Competition
- **Event:** Inter-University Avishkar Research Convention 2025
- **Category:** C5 (Level: UG)
- **Slot Number:** [Your Slot]

---

## 🧩 Core Features

### ✈️ Aircraft Console (Pilot Side)
- **Send Messages:** Flight updates, alerts, emergency messages
- **Automatic Connection Switching:**
  - 🛰️ Satellite (Firebase Cloud simulation)
  - 📶 Tower-based Wi-Fi/Cellular
  - 📡 LoRa/AeroMesh (simulated short-range link)
- **Real-time Status:** Connection status & signal quality display
- **Quick Actions:** Pre-configured status updates
- **Emergency Button:** One-click emergency alert transmission

### 🗼 ATC Dashboard (Ground Station)
- **Real-time Monitoring:** Live incoming aircraft messages
- **Emergency Alerts:** Highlighted in red with sound notifications
- **Aircraft Tracking:** Location, timestamp, and connection mode
- **Message Filtering:** Filter by emergency, alerts, routine
- **Statistics Dashboard:** Active aircraft, message count, system status
- **Optional Map View:** Live aircraft tracking visualization

### ☁️ Cloud Relay (Backend)
- **Firebase Realtime Database:** Acts as satellite link simulation
- **Message Routing:** Handles communication between multiple aircraft and ATC
- **Network Redundancy:** Ensures data sync even if one channel fails
- **Real-time Sync:** Sub-second message delivery

---

## ⚙️ How It Works

```
Aircraft ──┬──> Firebase Cloud (Satellite) ──┬──> ATC Dashboard
           ├──> Tower Wi-Fi (Ground)        ──┤
           └──> AeroMesh LoRa (Short-range)──┘
```

✅ AI logic automatically chooses the best channel  
✅ Real-time data visible across all interfaces  
✅ Works online and offline (demo simulation mode)

---

## 💻 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript |
| **Backend** | Firebase Realtime Database |
| **Styling** | Custom CSS with modern UI/UX |
| **Hosting** | Firebase Hosting / Netlify (free) |
| **Simulation** | JavaScript (connection switching) |

---

## 🚀 Quick Start Guide

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge)
- Firebase account (free tier)
- Internet connection for initial setup

### Step 1: Firebase Setup

1. **Create Firebase Project:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Name it "AeroMesh" or your preferred name
   - Disable Google Analytics (optional)

2. **Enable Realtime Database:**
   - In Firebase Console, go to "Build" → "Realtime Database"
   - Click "Create Database"
   - Choose location (closest to you)
   - Start in **Test Mode** (for demo purposes)

3. **Get Configuration:**
   - Go to Project Settings (⚙️ icon)
   - Scroll to "Your apps" → Click Web icon (</>) 
   - Register app with nickname "AeroMesh Web"
   - Copy the `firebaseConfig` object

4. **Update Configuration File:**
   - Open `firebase-config.js`
   - Replace the placeholder values with your Firebase config:

   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_ACTUAL_API_KEY",
     authDomain: "your-project.firebaseapp.com",
     databaseURL: "https://your-project-default-rtdb.firebaseio.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123"
   };
   ```

### Step 2: Local Testing

1. **Open Files Locally:**
   - Open `aircraft-console.html` in your browser (for pilot view)
   - Open `atc-dashboard.html` in another browser tab (for ATC view)

2. **Test Communication:**
   - In Aircraft Console: Enter flight details and send a message
   - In ATC Dashboard: Watch the message appear in real-time
   - Try the EMERGENCY button to see the alert system

### Step 3: Deployment (Optional)

#### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize project
firebase init hosting

# Select your Firebase project
# Choose public directory: . (current directory)
# Configure as single-page app: No
# Don't overwrite existing files

# Deploy
firebase deploy
```

#### Deploy to Netlify

1. Drag and drop the entire AeroMesh folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your site will be live in seconds!

---

## 🎬 Demo Instructions

### For Windsurf/Avishkar Presentation

1. **Setup Two Screens:**
   - **Screen 1:** Aircraft Console (show pilot interface)
   - **Screen 2:** ATC Dashboard (show ground control)

2. **Demo Flow:**
   - Show connection status switching (satellite → Wi-Fi → LoRa)
   - Send a routine message from aircraft → appears on ATC
   - Send an emergency alert → red banner appears, emphasis on real-time
   - Show filtering options on ATC dashboard
   - Explain the hybrid network concept

3. **Key Talking Points:**
   - **100% uptime** - Always connected through multiple channels
   - **Cost-effective** - Uses existing infrastructure + lightweight LoRa
   - **Real-world impact** - Saves lives in emergencies
   - **Scalable** - Can extend to drones, helicopters, disaster management

---

## 💡 Innovation & Impact

### Why AeroMesh is Important

✅ **Ensures 24/7 aircraft–ATC communication reliability**  
✅ **Cost-effective compared to satellite-only systems**  
✅ **Scalable to drones, rescue helicopters, and disaster management**  
✅ **Contributes to safer skies and faster response in emergencies**

### Real-World Applications

- **Commercial Aviation:** Backup communication in satellite dead zones
- **Emergency Services:** Helicopter rescue operations in remote areas
- **Disaster Response:** Communication when ground infrastructure fails
- **Military Operations:** Secure, redundant communication channels
- **Drone Delivery:** Reliable control and monitoring

---

## 📁 Project Structure

```
AeroMesh/
├── aircraft-console.html    # Pilot interface
├── atc-dashboard.html       # Ground control interface
├── styles.css               # Shared styling
├── firebase-config.js       # Firebase configuration
├── README.md               # This file
├── PITCH_SCRIPT.md         # One-minute presentation script
└── DEPLOYMENT_GUIDE.md     # Detailed deployment instructions
```

---

## 🔧 Troubleshooting

### Messages not appearing?
- Check Firebase configuration in `firebase-config.js`
- Verify Firebase Realtime Database is created and in Test Mode
- Check browser console for errors (F12 → Console tab)

### Connection status not changing?
- This is simulated behavior every 8 seconds for demo purposes
- Real implementation would detect actual network conditions

### Firebase errors?
- Ensure your Firebase project has Realtime Database enabled
- Check that database rules allow read/write (Test Mode)
- Verify your API key and database URL are correct

---

## 🎓 Team Information

**Team Name:** [Your Team Name]  
**Institution:** [Your College/University]  
**Team Members:**
- [Member 1 Name] - [Role]
- [Member 2 Name] - [Role]
- [Member 3 Name] - [Role]

---

## 📞 Support

For questions or issues:
- Check the troubleshooting section above
- Review Firebase Console for errors
- Ensure all files are in the same directory

---

## 🏆 Competition Strategy

### Demo Tips
1. **Practice the flow** - Rehearse sending messages smoothly
2. **Emphasize real-time** - Show instant message delivery
3. **Highlight emergency** - Demonstrate the alert system dramatically
4. **Explain innovation** - Focus on hybrid network advantage
5. **Show scalability** - Mention future applications

### Judging Criteria Focus
- **Innovation:** Hybrid multi-channel communication
- **Feasibility:** Uses existing, proven technologies
- **Impact:** Direct safety and cost benefits
- **Implementation:** Working prototype, not just concept
- **Scalability:** Applicable to various aviation sectors

---

## 📄 License

This project is created for educational and competition purposes.

---

## 🙏 Acknowledgments

- Firebase for cloud infrastructure
- Modern web technologies (HTML5, CSS3, ES6)
- Aviation safety research and standards

---

**Built with ❤️ for Avishkar 2025**

For stage presentation script, see `PITCH_SCRIPT.md`
