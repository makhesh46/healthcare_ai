const express = require("express");
const router = express.Router();

const doctors = [
  { name: "Dr. Kumar", dept: "General Physician", time: "10 AM - 2 PM", available: true },
  { name: "Dr. Anitha", dept: "Pediatrics", time: "9 AM - 1 PM", available: true },
  { name: "Dr. Rajesh", dept: "Cardiology", time: "11 AM - 4 PM", available: true },
  { name: "Dr. Priya", dept: "Dermatology", time: "10 AM - 3 PM", available: true },
  { name: "Dr. Suresh", dept: "Neurology", time: "9 AM - 12 PM", available: true },
  { name: "Dr. Meena", dept: "Orthopedics", time: "1 PM - 5 PM", available: true },
  { name: "Dr. Arjun", dept: "Psychiatry / Mental Health", time: "10 AM - 4 PM", available: true },
  { name: "Dr. Lakshmi", dept: "Ophthalmology", time: "11 AM - 3 PM", available: true },
  { name: "Dr. Venkat", dept: "ENT (Ear, Nose, Throat)", time: "9 AM - 1 PM", available: true },
  { name: "Dr. Divya", dept: "Endocrinology / Diabetes", time: "2 PM - 6 PM", available: true },
];

const symptomMap = [
  { keywords: ["fever", "temperature", "chills"], reply: "You may have a fever. Stay hydrated, rest, and monitor your temperature. Consult Dr. Kumar if it exceeds 102°F.", doctor: doctors[0] },
  { keywords: ["child", "baby", "infant", "kid"], reply: "Detected a child health concern. Please see our pediatrics specialist.", doctor: doctors[1] },
  { keywords: ["heart", "chest pain", "cardiac", "palpitation"], reply: "Heart-related symptoms detected. This may be serious — please consult Dr. Rajesh immediately.", doctor: doctors[2] },
  { keywords: ["skin", "rash", "itching", "acne", "eczema"], reply: "Skin issue detected. Dr. Priya can help diagnose and treat skin conditions.", doctor: doctors[3] },
  { keywords: ["headache", "migraine", "dizzy", "dizziness", "head pain"], reply: "Headache or migraine symptoms detected. Avoid screens, rest in a dark room, and consult Dr. Suresh.", doctor: doctors[4] },
  { keywords: ["bone", "joint", "knee", "back pain", "fracture", "sprain"], reply: "Musculoskeletal issue detected. Dr. Meena specializes in bone and joint care.", doctor: doctors[5] },
  { keywords: ["stress", "anxiety", "depression", "mental", "sad", "panic"], reply: "Mental health concern detected. You're not alone — Dr. Arjun is here to help you.", doctor: doctors[6] },
  { keywords: ["eye", "vision", "blur", "sight", "retina"], reply: "Eye issue detected. Regular check-ups are important — please consult Dr. Lakshmi.", doctor: doctors[7] },
  { keywords: ["ear", "nose", "throat", "cough", "cold", "sore throat", "tonsil"], reply: "ENT issue detected. Warm saltwater gargles may help. Consult Dr. Venkat for a full evaluation.", doctor: doctors[8] },
  { keywords: ["diabetes", "sugar", "insulin", "blood sugar", "thyroid"], reply: "Endocrine condition detected. Maintaining diet and regular monitoring is key. Dr. Divya can guide you.", doctor: doctors[9] },
];

router.post("/chat", (req, res) => {
  const msg = req.body.message?.toLowerCase() || "";

  for (const item of symptomMap) {
    if (item.keywords.some(k => msg.includes(k))) {
      return res.json({ reply: item.reply, doctor: item.doctor });
    }
  }

  res.json({
    reply: "I understand you have a health concern. Could you describe your symptoms in more detail? For example: fever, headache, cough, chest pain, skin rash, etc.",
    doctor: null
  });
});

router.get("/doctors", (req, res) => {
  res.json(doctors);
});

module.exports = router;
