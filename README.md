# 🌊 AquaGuard — Real-Time Drowning Detection Dashboard

A production-ready React dashboard for monitoring swimmer safety in real time, powered by Firebase Firestore.

---

## 📁 Project Structure

```
drowning-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── firebase/
│   │   ├── config.js              # 🔧 Firebase credentials (edit this)
│   │   └── firestoreService.js    # All Firestore read/write logic
│   ├── components/
│   │   ├── Header.jsx             # Top navbar + simulation toggle
│   │   ├── StatCard.jsx           # Overview metric cards
│   │   ├── LiveTable.jsx          # Real-time person monitoring table
│   │   ├── Charts.jsx             # Heart rate, SpO2, depth bar charts
│   │   ├── DangerAlert.jsx        # Popup + sound alert for danger
│   │   └── HistoryPanel.jsx       # Scrollable event log
│   ├── hooks/
│   │   └── useLiveData.js         # Firestore subscription hooks
│   ├── utils/
│   │   ├── simulator.js           # Multi-person data generator
│   │   └── alertSound.js          # Web Audio API alarm
│   ├── styles/
│   │   └── index.css              # Tailwind + global styles
│   ├── App.jsx                    # Root component
│   └── index.js                   # React entry point
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🔥 Firestore Data Structure

### Collection: `drowning_data`
One document per person (document ID = person_id):

```json
{
  "person_id":   "P001",
  "name":        "Arjun Menon",
  "age":         24,
  "heart_rate":  118,
  "spo2":        87,
  "depth":       3.42,
  "immersion":   true,
  "prediction":  1,
  "timestamp":   "<Firestore ServerTimestamp>"
}
```

### Collection: `drowning_history`
Append-only log — one document per reading:

```json
{
  "person_id":        "P003",
  "name":             "Rahul Das",
  "heart_rate":       72,
  "spo2":             98,
  "depth":            0.8,
  "immersion":        true,
  "prediction":       0,
  "client_timestamp": "2024-01-15T10:30:00.000Z",
  "timestamp":        "<Firestore ServerTimestamp>"
}
```

**Prediction values:**
- `0` → Normal / Safe
- `1` → Drowning Risk / Danger

---

## ⚙️ Setup Instructions

### Step 1 — Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add project** → give it a name → continue
3. Disable Google Analytics if not needed → **Create project**

### Step 2 — Enable Firestore

1. In Firebase Console, go to **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select a region close to you → **Done**

### Step 3 — Get your Firebase Config

1. In Firebase Console → ⚙️ **Project Settings**
2. Under **Your apps**, click **</>** (Web app)
3. Register your app with a nickname
4. Copy the `firebaseConfig` object shown

### Step 4 — Add Config to the Project

Open `src/firebase/config.js` and replace the placeholder:

```js
const firebaseConfig = {
  apiKey:            "AIzaSy...",
  authDomain:        "your-project.firebaseapp.com",
  projectId:         "your-project-id",
  storageBucket:     "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123456789:web:abc123",
};
```

### Step 5 — Set Firestore Security Rules

In Firebase Console → Firestore → **Rules** tab, paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;  // ⚠️ Development only
    }
  }
}
```

> **For production:** Implement proper authentication-based rules.

### Step 6 — Install Dependencies & Run

```bash
# Install all packages
npm install

# Start development server
npm start
```

The dashboard opens at `http://localhost:3000`

---

## 🎮 Using the Simulation

Since only one physical device is available, the simulator generates realistic data for 8 persons:

1. Open the dashboard
2. Click **▶ Start Sim** in the top-right header
3. The simulator writes to Firestore every **4 seconds**
4. Every cycle, 0–2 persons are randomly placed in danger
5. The dashboard updates in real time via Firestore listeners
6. Click **■ Stop Sim** to halt simulation

### Danger Trigger Logic

A person is flagged `prediction = 1` when:
- `heart_rate` > 110 bpm  
- `spo2` < 90%  
- `depth` > 2.0 m  
- `immersion` = true  

---

## 🔔 Alert System

| Trigger | Response |
|---|---|
| New danger person detected | 🔊 Two-tone audio alarm (Web Audio API) |
| Danger person exists | 🔴 Red overlay modal with person details |
| Table row (danger) | Pulsing red row highlight |
| Chart bar (above threshold) | Red bar color |

---

## 🌐 Connecting a Real Device

To connect a physical sensor, have your device write directly to Firestore using the Firebase Admin SDK (Python/Node):

```python
# Python example (on your sensor device)
import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime

cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred)
db = firestore.client()

# Write sensor reading
db.collection("drowning_data").document("P001").set({
    "person_id":   "P001",
    "name":        "Sensor Device 1",
    "heart_rate":  sensor.heart_rate,
    "spo2":        sensor.spo2,
    "depth":       sensor.depth,
    "immersion":   sensor.immersion,
    "prediction":  model.predict(...),
    "timestamp":   firestore.SERVER_TIMESTAMP
})
```

---

## 🚀 Build for Production

```bash
npm run build
```

Deploy the `build/` folder to:
- **Firebase Hosting**: `firebase deploy`
- **Vercel**: `vercel --prod`
- **Netlify**: drag-and-drop the `build/` folder

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `firebase` | Firestore real-time database |
| `recharts` | Charts (bar charts for vitals) |
| `lucide-react` | Icon library |
| `tailwindcss` | Utility-first CSS |

---

## ⚠️ Notes

- The Web Audio API alarm requires a user interaction before it can play (browser security policy). Clicking **Start Sim** satisfies this requirement.
- Firestore in test mode allows all reads/writes — secure before deploying to production.
- The history collection grows unboundedly; add a Cloud Function to prune old entries in production.
