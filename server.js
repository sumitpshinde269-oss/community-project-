const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'children.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// WHO Weight-for-Age Growth Reference Data (Ages 12 to 60 months)
// Standard WHO Z-Score Cutoffs (-3SD SAM cutoff, -2SD MAM cutoff, Median)
const WHO_WEIGHT_STANDARDS = {
  Boy: {
    12: { sdMinus3: 7.7, sdMinus2: 8.6, median: 9.6 },
    15: { sdMinus3: 8.3, sdMinus2: 9.2, median: 10.3 },
    18: { sdMinus3: 8.8, sdMinus2: 9.8, median: 10.9 },
    21: { sdMinus3: 9.2, sdMinus2: 10.3, median: 11.5 },
    24: { sdMinus3: 9.7, sdMinus2: 10.8, median: 12.2 },
    27: { sdMinus3: 10.1, sdMinus2: 11.3, median: 12.7 },
    30: { sdMinus3: 10.5, sdMinus2: 11.8, median: 13.3 },
    33: { sdMinus3: 10.9, sdMinus2: 12.2, median: 13.8 },
    36: { sdMinus3: 11.3, sdMinus2: 12.7, median: 14.3 },
    39: { sdMinus3: 11.6, sdMinus2: 13.1, median: 14.8 },
    42: { sdMinus3: 12.0, sdMinus2: 13.5, median: 15.3 },
    45: { sdMinus3: 12.4, sdMinus2: 13.9, median: 15.8 },
    48: { sdMinus3: 12.7, sdMinus2: 14.3, median: 16.3 },
    51: { sdMinus3: 13.1, sdMinus2: 14.7, median: 16.8 },
    54: { sdMinus3: 13.4, sdMinus2: 15.2, median: 17.3 },
    57: { sdMinus3: 13.8, sdMinus2: 15.6, median: 17.8 },
    60: { sdMinus3: 14.1, sdMinus2: 16.0, median: 18.3 }
  },
  Girl: {
    12: { sdMinus3: 7.0, sdMinus2: 7.9, median: 8.9 },
    15: { sdMinus3: 7.6, sdMinus2: 8.5, median: 9.6 },
    18: { sdMinus3: 8.1, sdMinus2: 9.1, median: 10.2 },
    21: { sdMinus3: 8.6, sdMinus2: 9.6, median: 10.9 },
    24: { sdMinus3: 9.0, sdMinus2: 10.2, median: 11.5 },
    27: { sdMinus3: 9.5, sdMinus2: 10.7, median: 12.1 },
    30: { sdMinus3: 9.9, sdMinus2: 11.2, median: 12.7 },
    33: { sdMinus3: 10.4, sdMinus2: 11.7, median: 13.3 },
    36: { sdMinus3: 10.8, sdMinus2: 12.3, median: 13.9 },
    39: { sdMinus3: 11.2, sdMinus2: 12.7, median: 14.4 },
    42: { sdMinus3: 11.6, sdMinus2: 13.1, median: 15.0 },
    45: { sdMinus3: 11.9, sdMinus2: 13.6, median: 15.5 },
    48: { sdMinus3: 12.3, sdMinus2: 14.0, median: 16.1 },
    51: { sdMinus3: 12.6, sdMinus2: 14.5, median: 16.6 },
    54: { sdMinus3: 13.0, sdMinus2: 14.9, median: 17.2 },
    57: { sdMinus3: 13.3, sdMinus2: 15.4, median: 17.7 },
    60: { sdMinus3: 13.7, sdMinus2: 15.8, median: 18.2 }
  }
};

// Initial Seed Data (Center #104)
const DEMO_CHILDREN = [
  {
    id: "AW-01",
    name: "Aarav",
    age: 36,
    gender: "Boy",
    weight: 14.2,
    height: 96.0,
    motherName: "Sunita Devi",
    contact: "+91 98765 10101",
    assessmentDate: "2026-11-19",
    notes: "Active, good appetite. Meets growth milestones consistently."
  },
  {
    id: "AW-02",
    name: "Ananya",
    age: 24,
    gender: "Girl",
    weight: 9.3,
    height: 82.0,
    motherName: "Kavita Sharma",
    contact: "+91 98765 20202",
    assessmentDate: "2026-11-19",
    notes: "Mild appetite loss; mother advised on daily energy-dense ragi-groundnut laddu."
  },
  {
    id: "AW-03",
    name: "Rohan",
    age: 48,
    gender: "Boy",
    weight: 11.2,
    height: 95.0,
    motherName: "Pooja Verma",
    contact: "+91 98765 30303",
    assessmentDate: "2026-11-19",
    notes: "Severe weight deficit (-3.4 SD). Flagged for PHC pediatrician consultation and double THR ration."
  },
  {
    id: "AW-04",
    name: "Meera",
    age: 36,
    gender: "Girl",
    weight: 13.5,
    height: 94.0,
    motherName: "Radha Patel",
    contact: "+91 98765 40404",
    assessmentDate: "2026-11-19",
    notes: "Optimal weight-for-age, lively, participating in preschool activities."
  }
];

// Read children data
function readChildrenData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(DEMO_CHILDREN, null, 2), 'utf8');
      return DEMO_CHILDREN;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : DEMO_CHILDREN;
  } catch (err) {
    console.error('Error reading children data:', err);
    return DEMO_CHILDREN;
  }
}

// Write children data
function writeChildrenData(data) {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Get WHO Growth Thresholds for given gender & age in months (12-60)
function getWhoThresholds(gender, ageMonths) {
  const table = WHO_WEIGHT_STANDARDS[gender] || WHO_WEIGHT_STANDARDS.Boy;
  const clampedAge = Math.min(Math.max(Number(ageMonths) || 12, 12), 60);

  // If exact age is in table
  if (table[clampedAge]) {
    return table[clampedAge];
  }

  // Linear interpolation between closest keys
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let lowerKey = keys[0];
  let upperKey = keys[keys.length - 1];

  for (let i = 0; i < keys.length - 1; i++) {
    if (clampedAge >= keys[i] && clampedAge <= keys[i + 1]) {
      lowerKey = keys[i];
      upperKey = keys[i + 1];
      break;
    }
  }

  if (lowerKey === upperKey) {
    return table[lowerKey];
  }

  const fraction = (clampedAge - lowerKey) / (upperKey - lowerKey);
  const lower = table[lowerKey];
  const upper = table[upperKey];

  return {
    sdMinus3: Number((lower.sdMinus3 + fraction * (upper.sdMinus3 - lower.sdMinus3)).toFixed(2)),
    sdMinus2: Number((lower.sdMinus2 + fraction * (upper.sdMinus2 - lower.sdMinus2)).toFixed(2)),
    median: Number((lower.median + fraction * (upper.median - lower.median)).toFixed(2))
  };
}

// Assess individual child against WHO growth standards
function assessChild(child) {
  const age = Math.round(Number(child.age) || 12);
  const weight = Number(child.weight) || 0;
  const height = Number(child.height) || 0;
  const gender = (child.gender || '').toLowerCase().includes('girl') ? 'Girl' : 'Boy';

  const thresholds = getWhoThresholds(gender, age);

  let category = 'Normal';
  let badge = 'GREEN (Healthy)';
  let statusClass = 'green';
  let action = 'Standard daily Anganwadi meal';
  let riskLevel = 'normal';

  if (weight < thresholds.sdMinus3) {
    category = 'Severely Underweight (SAM)';
    badge = 'RED (Severe Risk)';
    statusClass = 'red';
    action = 'Standard meal + double protein/calorie supplement + medical referral alert';
    riskLevel = 'severe';
  } else if (weight < thresholds.sdMinus2) {
    category = 'Moderately Underweight (MAM)';
    badge = 'YELLOW (Moderate Risk)';
    statusClass = 'yellow';
    action = 'Standard meal + 1 extra energy-dense snack';
    riskLevel = 'moderate';
  } else {
    category = 'Normal';
    badge = 'GREEN (Healthy)';
    statusClass = 'green';
    action = 'Standard daily Anganwadi meal';
    riskLevel = 'normal';
  }

  // Calculate approximate Z-Score
  let zScore = 0;
  if (weight < thresholds.median) {
    const diff = thresholds.median - thresholds.sdMinus2;
    zScore = diff > 0 ? -((thresholds.median - weight) / (diff / 2)) : -2.0;
  } else {
    const diff = thresholds.median - thresholds.sdMinus2;
    zScore = diff > 0 ? (weight - thresholds.median) / (diff / 2) : 0;
  }

  // BMI (kg/m^2)
  const heightInMeters = height > 0 ? height / 100 : 0;
  const bmi = heightInMeters > 0 ? Number((weight / (heightInMeters * heightInMeters)).toFixed(1)) : null;

  return {
    ...child,
    age,
    weight,
    height,
    gender,
    whoAssessment: {
      category,
      badge,
      statusClass,
      riskLevel,
      action,
      thresholds,
      zScore: Number(zScore.toFixed(2)),
      bmi
    }
  };
}

// Calculate Smart Kitchen Meal Plan based on current active children
function calculateMealPlan(assessedChildren) {
  const N = assessedChildren.length;
  const Y = assessedChildren.filter(c => c.whoAssessment.statusClass === 'yellow').length;
  const R = assessedChildren.filter(c => c.whoAssessment.statusClass === 'red').length;
  const G = assessedChildren.filter(c => c.whoAssessment.statusClass === 'green').length;
  const extraEligibleCount = Y + R;

  // Exact formulas specified in prompt:
  // 1. Ragi Flour: Standard = 30g * N | Extra = 20g * (Y + R) | Total = Standard + Extra
  const ragiStd = 30 * N;
  const ragiExtra = 20 * extraEligibleCount;
  const ragiTotal = ragiStd + ragiExtra;

  // 2. Jowar / Rice: Standard = 50g * N | Extra = 25g * (Y + R) | Total = Standard + Extra
  const jowarStd = 50 * N;
  const jowarExtra = 25 * extraEligibleCount;
  const jowarTotal = jowarStd + jowarExtra;

  // 3. Moong Dal: Standard = 25g * N | Extra = 20g * (Y + R) | Total = Standard + Extra
  const moongStd = 25 * N;
  const moongExtra = 20 * extraEligibleCount;
  const moongTotal = moongStd + moongExtra;

  // 4. Local Greens: Standard = 30g * N | Extra = 15g * (Y + R) | Total = Standard + Extra
  const greensStd = 30 * N;
  const greensExtra = 15 * extraEligibleCount;
  const greensTotal = greensStd + greensExtra;

  // 5. Groundnuts & Jaggery: Standard = 0g ("—") | Extra = (20g * Y) + (40g * R) | Total = Extra
  const groundnutStd = 0;
  const groundnutExtra = (20 * Y) + (40 * R);
  const groundnutTotal = groundnutExtra;

  // 6. Cooking Oil / Ghee: Standard = 5ml * N | Extra = (5ml * Y) + (10ml * R) | Total = Standard + Extra
  const oilStd = 5 * N;
  const oilExtra = (5 * Y) + (10 * R);
  const oilTotal = oilStd + oilExtra;

  return {
    date: new Date().toISOString().split('T')[0],
    center: "Anganwadi Center #104",
    totalChildren: N,
    greenCount: G,
    yellowCount: Y,
    redCount: R,
    extraEligibleCount,
    menu: {
      morning: "Ragi Malt with Roasted Sesame & Cardamom",
      lunch: "Jowar-Moong Dal Khichdi with Palak & Drumstick Leaves",
      extraNutrition: "Roasted Groundnut-Jaggery Chikki & Nutrient-Dense Laddu"
    },
    ingredients: [
      {
        id: "ragi",
        name: "Ragi Flour (Finger Millet)",
        unit: "g",
        standardFormula: "30g × N",
        extraFormula: "20g × (Y + R)",
        standardQuantity: ragiStd,
        extraQuantity: ragiExtra,
        totalQuantity: ragiTotal,
        displayStandard: `${ragiStd}g`,
        displayExtra: `${ragiExtra}g`,
        displayTotal: `${ragiTotal}g`,
        mealContext: "Morning Nutrition Drink (Ragi Malt)"
      },
      {
        id: "jowar",
        name: "Jowar / Rice (Sorghum & Fortified Rice)",
        unit: "g",
        standardFormula: "50g × N",
        extraFormula: "25g × (Y + R)",
        standardQuantity: jowarStd,
        extraQuantity: jowarExtra,
        totalQuantity: jowarTotal,
        displayStandard: `${jowarStd}g`,
        displayExtra: `${jowarExtra}g`,
        displayTotal: `${jowarTotal}g`,
        mealContext: "Lunch Khichdi Base"
      },
      {
        id: "moong",
        name: "Moong Dal (Yellow Split Lentils)",
        unit: "g",
        standardFormula: "25g × N",
        extraFormula: "20g × (Y + R)",
        standardQuantity: moongStd,
        extraQuantity: moongExtra,
        totalQuantity: moongTotal,
        displayStandard: `${moongStd}g`,
        displayExtra: `${moongExtra}g`,
        displayTotal: `${moongTotal}g`,
        mealContext: "Lunch Khichdi Protein Source"
      },
      {
        id: "greens",
        name: "Local Greens (Palak & Drumstick Leaves)",
        unit: "g",
        standardFormula: "30g × N",
        extraFormula: "15g × (Y + R)",
        standardQuantity: greensStd,
        extraQuantity: greensExtra,
        totalQuantity: greensTotal,
        displayStandard: `${greensStd}g`,
        displayExtra: `${greensExtra}g`,
        displayTotal: `${greensTotal}g`,
        mealContext: "Lunch Micronutrient & Iron Boost"
      },
      {
        id: "groundnuts",
        name: "Groundnuts & Jaggery (Peanut-Gur Chikki)",
        unit: "g",
        standardFormula: "0g (Targeted extra only)",
        extraFormula: "(20g × Y) + (40g × R)",
        standardQuantity: 0,
        extraQuantity: groundnutExtra,
        totalQuantity: groundnutTotal,
        displayStandard: "—",
        displayExtra: `${groundnutExtra}g`,
        displayTotal: `${groundnutTotal}g`,
        mealContext: "Targeted High-Calorie Snack for MAM & SAM"
      },
      {
        id: "oil",
        name: "Cooking Oil / Fortified Ghee",
        unit: "ml",
        standardFormula: "5ml × N",
        extraFormula: "(5ml × Y) + (10ml × R)",
        standardQuantity: oilStd,
        extraQuantity: oilExtra,
        totalQuantity: oilTotal,
        displayStandard: `${oilStd}ml`,
        displayExtra: `${oilExtra}ml`,
        displayTotal: `${oilTotal}ml`,
        mealContext: "Energy Density & Essential Lipids"
      }
    ]
  };
}

// ================== API ENDPOINTS ==================

// GET /api/children - List all children with WHO assessments
app.get('/api/children', (req, res) => {
  const rawChildren = readChildrenData();
  const assessed = rawChildren.map(assessChild);
  res.json({
    success: true,
    count: assessed.length,
    children: assessed
  });
});

// POST /api/children - Add new child
app.post('/api/children', (req, res) => {
  const { id, name, age, gender, weight, height, motherName, contact, notes } = req.body;

  if (!id || !name || age === undefined || !gender || weight === undefined || height === undefined) {
    return res.status(400).json({
      success: false,
      message: "Please provide Child ID, Name, Age (12-60 months), Gender, Weight (kg), and Height (cm)."
    });
  }

  const numericAge = Number(age);
  const numericWeight = Number(weight);
  const numericHeight = Number(height);

  if (numericAge < 12 || numericAge > 60) {
    return res.status(400).json({
      success: false,
      message: "Age must be between 12 and 60 months (1 to 5 years)."
    });
  }

  if (numericWeight <= 0 || numericHeight <= 0) {
    return res.status(400).json({
      success: false,
      message: "Weight and Height must be positive numbers."
    });
  }

  const currentList = readChildrenData();
  const trimmedId = id.trim().toUpperCase();

  if (currentList.some(c => c.id.toUpperCase() === trimmedId)) {
    return res.status(409).json({
      success: false,
      message: `A child with ID "${trimmedId}" already exists. Please choose a unique Child ID.`
    });
  }

  const newChild = {
    id: trimmedId,
    name: name.trim(),
    age: numericAge,
    gender: gender === 'Girl' ? 'Girl' : 'Boy',
    weight: numericWeight,
    height: numericHeight,
    motherName: (motherName || "Parent").trim(),
    contact: (contact || "—").trim(),
    assessmentDate: new Date().toISOString().split('T')[0],
    notes: (notes || "Enrolled in Poshan Abhiyaan monitoring.").trim()
  };

  currentList.push(newChild);
  writeChildrenData(currentList);

  const assessedChild = assessChild(newChild);
  res.status(201).json({
    success: true,
    message: `Child "${assessedChild.name}" (${assessedChild.id}) added successfully.`,
    child: assessedChild
  });
});

// PUT /api/children/:id - Update existing child
app.put('/api/children/:id', (req, res) => {
  const childId = req.params.id.toUpperCase();
  const currentList = readChildrenData();
  const index = currentList.findIndex(c => c.id.toUpperCase() === childId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Child with ID "${childId}" not found.`
    });
  }

  const existing = currentList[index];
  const { name, age, gender, weight, height, motherName, contact, notes } = req.body;

  const updatedChild = {
    ...existing,
    name: name !== undefined ? name.trim() : existing.name,
    age: age !== undefined ? Number(age) : existing.age,
    gender: gender !== undefined ? (gender === 'Girl' ? 'Girl' : 'Boy') : existing.gender,
    weight: weight !== undefined ? Number(weight) : existing.weight,
    height: height !== undefined ? Number(height) : existing.height,
    motherName: motherName !== undefined ? motherName.trim() : existing.motherName,
    contact: contact !== undefined ? contact.trim() : existing.contact,
    notes: notes !== undefined ? notes.trim() : existing.notes,
    assessmentDate: new Date().toISOString().split('T')[0]
  };

  currentList[index] = updatedChild;
  writeChildrenData(currentList);

  const assessedChild = assessChild(updatedChild);
  res.json({
    success: true,
    message: `Child "${assessedChild.name}" (${assessedChild.id}) updated successfully.`,
    child: assessedChild
  });
});

// DELETE /api/children/:id - Remove child record
app.delete('/api/children/:id', (req, res) => {
  const childId = req.params.id.toUpperCase();
  const currentList = readChildrenData();
  const filtered = currentList.filter(c => c.id.toUpperCase() !== childId);

  if (filtered.length === currentList.length) {
    return res.status(404).json({
      success: false,
      message: `Child with ID "${childId}" not found.`
    });
  }

  writeChildrenData(filtered);
  res.json({
    success: true,
    message: `Child "${childId}" has been removed from the registry.`
  });
});

// GET /api/meal-plan - Smart kitchen portion sheet
app.get('/api/meal-plan', (req, res) => {
  const rawChildren = readChildrenData();
  const assessed = rawChildren.map(assessChild);
  const plan = calculateMealPlan(assessed);
  res.json({
    success: true,
    mealPlan: plan
  });
});

// GET /api/supervisor-report - Comprehensive district supervisor snapshot
app.get('/api/supervisor-report', (req, res) => {
  const rawChildren = readChildrenData();
  const assessed = rawChildren.map(assessChild);
  const total = assessed.length;

  const greenChildren = assessed.filter(c => c.whoAssessment.statusClass === 'green');
  const yellowChildren = assessed.filter(c => c.whoAssessment.statusClass === 'yellow');
  const redChildren = assessed.filter(c => c.whoAssessment.statusClass === 'red');

  const greenPct = total > 0 ? Math.round((greenChildren.length / total) * 100) : 0;
  const yellowPct = total > 0 ? Math.round((yellowChildren.length / total) * 100) : 0;
  const redPct = total > 0 ? Math.round((redChildren.length / total) * 100) : 0;

  // Immediate Follow-Up List for RED (Severe Risk / SAM)
  const immediateFollowUps = redChildren.map(child => ({
    childId: child.id,
    name: child.name,
    age: child.age,
    gender: child.gender,
    weight: child.weight,
    height: child.height,
    motherName: child.motherName,
    contact: child.contact,
    deficiencySd: child.whoAssessment.zScore,
    flaggedReasons: [
      "Severely Underweight (Weight < -3 SD of WHO growth curve)",
      "High vulnerability to acute childhood illnesses and infection",
      "Requires urgent Medical Officer / Nutritionist PHC referral"
    ],
    mandatedActions: [
      "Urgent PHC pediatrician consultation within 48 hours",
      "Double Take-Home Ration (THR) supplementary nutrition allocated",
      "Bi-weekly home visit & mid-upper arm circumference (MUAC) surveillance"
    ]
  }));

  // Moderate follow-ups for YELLOW (Moderate Risk / MAM)
  const moderateFollowUps = yellowChildren.map(child => ({
    childId: child.id,
    name: child.name,
    age: child.age,
    gender: child.gender,
    weight: child.weight,
    height: child.height,
    motherName: child.motherName,
    contact: child.contact,
    action: "Standard meal + 1 extra energy-dense snack (Ragi-Peanut Laddu / Chikki)"
  }));

  res.json({
    success: true,
    timestamp: new Date().toISOString(),
    centerInfo: {
      centerId: "AW-104",
      centerName: "Subhash Nagar Anganwadi Center #104",
      sector: "Sector 3, Nagpur Rural",
      district: "Nagpur, Maharashtra",
      supervisorName: "Smt. Meenakshi Patil (CDPO Staff)",
      workerName: "Sunita Devi (Anganwadi Sevika)",
      helperName: "Kamla Bai (Sahayika)"
    },
    kpis: {
      totalChildren: total,
      greenCount: greenChildren.length,
      greenPercentage: greenPct,
      yellowCount: yellowChildren.length,
      yellowPercentage: yellowPct,
      redCount: redChildren.length,
      redPercentage: redPct
    },
    immediateFollowUps,
    moderateFollowUps,
    distribution: {
      labels: ["Normal / Healthy (Green)", "Moderate Risk / MAM (Yellow)", "Severe Risk / SAM (Red)"],
      counts: [greenChildren.length, yellowChildren.length, redChildren.length],
      percentages: [greenPct, yellowPct, redPct]
    }
  });
});

// POST /api/reset-demo - Helper to restore exact demo 4 children
app.post('/api/reset-demo', (req, res) => {
  writeChildrenData(DEMO_CHILDREN);
  const assessed = DEMO_CHILDREN.map(assessChild);
  res.json({
    success: true,
    message: "Pre-seeded demo data for Center #104 restored successfully.",
    children: assessed
  });
});

// Fallback for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Anganwadi Poshan Portal is running on port ${PORT}`);
  console.log(` Local URL: http://localhost:${PORT}`);
  console.log(`=======================================================`);
});
