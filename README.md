# 🥣 Anganwadi Poshan Portal
> **Diet & Nutrition Web Portal for Anganwadi Children**  
> *Ministry of Women and Child Development &bull; POSHAN Abhiyaan &bull; ICDS Anganwadi Services*

An interactive, responsive, public-health web application designed for Anganwadi workers, cooks, mothers, and CDPO district supervisors to monitor child growth against **WHO standards**, calculate daily **millet kitchen rations**, provide **audio guidance for mothers**, and generate **district supervisory reports**.

---

## 🚀 Quick Start Guide

### Option A: Running with Node.js
If you have Node.js installed:

```bash
# 1. Open the project folder in your terminal / PowerShell:
cd anganwadi-poshan-portal

# 2. (Optional) Install dependencies if node_modules is not present:
npm install

# 3. Start the server:
npm start
```

### Option B: Running directly with Node
```bash
node server.js
```

### Option C: Opening in Google Antigravity
1. Extract this zip file anywhere on your computer (e.g., `Documents` or your workspace directory).
2. Open **Google Antigravity**.
3. Set the extracted `anganwadi-poshan-portal` folder as your active workspace.
4. Run `npm start` in the terminal.

---

## 🌐 Accessing the Portal
Once started, open your web browser and visit:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 📦 What's Included

### 1. 📋 Module A: Staff Dashboard & Instant Growth Assessment
- **Child Input Registry**: Digital entry for Child ID, Name, Age (12–60 months), Gender, Weight (kg), and Height (cm) with live real-time WHO prediction while typing.
- **Automated WHO Reference Engine**: Real-time evaluation against WHO Weight-for-Age curves:
  - 🟢 **GREEN (Healthy)**: Normal growth curve &bull; Action: *Standard daily Anganwadi meal*
  - 🟡 **YELLOW (Moderate Risk / MAM)**: Moderately underweight &bull; Action: *Standard meal + 1 extra energy-dense snack*
  - 🔴 **RED (Severe Risk / SAM)**: Severely underweight &bull; Action: *Standard meal + double protein/calorie supplement + medical referral alert*
- Pre-seeded with 4 demo children for **Center #104** (Aarav, Ananya, Rohan, Meera).

### 2. 🍲 Module B: Smart Meal Planner (Kitchen Sheet)
- **Today's Millet Menu**:
  - *Morning (8:30 AM)*: Ragi Malt
  - *Lunch (12:30 PM)*: Jowar-Moong Dal Khichdi with Palak & Drumstick
  - *Extra Nutrition (3:30 PM)*: Roasted Groundnut-Jaggery Chikki
- **Dynamic Formula Recalculation**:
  Whenever children are added or modified, exact kitchen quantities update automatically:
  1. *Ragi Flour*: $30\text{g} \times N + 20\text{g} \times (Y + R)$ (Demo: 160g)
  2. *Jowar / Rice*: $50\text{g} \times N + 25\text{g} \times (Y + R)$ (Demo: 250g)
  3. *Moong Dal*: $25\text{g} \times N + 20\text{g} \times (Y + R)$ (Demo: 140g)
  4. *Local Greens*: $30\text{g} \times N + 15\text{g} \times (Y + R)$ (Demo: 150g)
  5. *Groundnuts & Jaggery*: $(20\text{g} \times Y) + (40\text{g} \times R)$ (Demo: 60g)
  6. *Cooking Oil / Ghee*: $5\text{ml} \times N + (5\text{ml} \times Y + 10\text{ml} \times R)$ (Demo: 35ml)
- **Print Kitchen Sheet**: Formats an official printable ICDS ration indent with signatures for cook and supervisor.

### 3. 📱 Module C: Parent Guidance Hub (Mobile View & Web Speech Audio)
- Smartphone card interface for mothers with targeted counseling for mothers of at-risk children (*Pooja Verma* and *Kavita Sharma*).
- **Recipe of the Day: Budget-Friendly Ragi & Groundnut Laddu (~₹4 per laddu)**.
- **Built-in Web Speech API Audio Player**: Working Play, Pause, and Stop controls with animated equalizer waves reading out the recipe in clear Hindi/English.
- 2 collapsible recipes: *Jowar Vegetable Porridge* and *Moong-Palak Cheela* with independent read-aloud buttons.

### 4. 📊 Module D: Supervisor District Report
- Dynamic KPI counters (Total Assessed, % Healthy, % MAM, % SAM).
- **Interactive Chart.js Visualizations**:
  - Nutrition Health Distribution Doughnut Chart
  - Child Weight-for-Age Z-Scores Bar Chart
- **Immediate Follow-up Box**: Highlighting critical cases (AW-03 Rohan) for urgent PHC doctor referral and Double Take-Home Ration (THR) monitoring.
- **CSV Data Export**: One-click download of Center #104 nutrition records.

---

## 🛠️ Tech Stack & Directory Structure
- **Backend**: Node.js + Express (Port 3000)
- **Database**: Local JSON storage (`data/children.json`) — zero external DB setup required!
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Chart.js (CDN), Web Speech API

```
anganwadi-poshan-portal/
├── data/
│   └── children.json         # Local persistent data storage
├── public/
│   ├── css/
│   │   └── styles.css        # Responsive styling & public health design theme
│   ├── js/
│   │   └── app.js            # Frontend logic, charts, audio controller, CSV exporter
│   └── index.html            # Single page web application
├── package.json              # Project metadata & start script
├── README.md                 # Project documentation & instructions
└── server.js                 # Express server & WHO calculation engine
```

---
*Created for Poshan Abhiyaan & Anganwadi Centers nationwide.*
