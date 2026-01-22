// ===============================
// SETUP: Collections
// ===============================

// Students
db.students.insertMany([
  { studentId: 1, name: "Alex Cruz", grade: 10 },
  { studentId: 2, name: "Bianca Reyes", grade: 9 },
  { studentId: 3, name: "Carlos Lim", grade: 10 }
]);

// Snacks
db.snacks.insertMany([
  { snackId: 1, name: "Potato Chips", category: "chips", price: 20 },
  { snackId: 2, name: "Corn Chips", category: "chips", price: 18 },
  { snackId: 3, name: "Chocolate Bar", category: "sweets", price: 25 }
]);

// Sales
db.sales.insertMany([
  { saleId: 1, studentId: 1, snackId: 1, quantity: 2, date: "2026-01-22" },
  { saleId: 2, studentId: 3, snackId: 2, quantity: 1, date: "2026-01-22" }
]);

// ===============================
// CREATE
// ===============================

// Add new snacks
db.snacks.insertMany([
  { snackId: 4, name: "Cheese Puffs", category: "chips", price: 22 },
  { snackId: 5, name: "Gummy Bears", category: "sweets", price: 15 },
  { snackId: 6, name: "Juice Box", category: "drinks", price: 12 }
]);

// Add new students
db.students.insertMany([
  { studentId: 4, name: "Dana Flores", grade: 11 },
  { studentId: 5, name: "Ethan Go", grade: 10 }
]);

// Add new sales
db.sales.insertMany([
  { saleId: 3, studentId: 5, snackId: 4, quantity: 3, date: "2026-01-22" },
  { saleId: 4, studentId: 2, snackId: 3, quantity: 1, date: "2026-01-21" }
]);

// ===============================
// READ
// ===============================

// Find all chips
db.snacks.find({ category: "chips" });

// Sales by Grade 10 students
db.sales.aggregate([
  {
    $lookup: {
      from: "students",
      localField: "studentId",
      foreignField: "studentId",
      as: "student"
    }
  },
  { $unwind: "$student" },
  { $match: { "student.grade": 10 } }
]);

// Total quantity sold today
db.sales.aggregate([
  { $match: { date: "2026-01-22" } },
  { $group: { _id: null, totalQuantity: { $sum: "$quantity" } } }
]);

// ===============================
// UPDATE
// ===============================

// Change snack price
db.snacks.updateOne(
  { name: "Potato Chips" },
  { $set: { price: 22 } }
);

// Update student grade
db.students.updateOne(
  { name: "Bianca Reyes" },
  { $set: { grade: 10 } }
);

// Correct sale quantity
db.sales.updateOne(
  { saleId: 2 },
  { $set: { quantity: 2 } }
);

// ===============================
// DELETE
// ===============================

// Delete discontinued snack
db.snacks.deleteOne({ name: "Juice Box" });

// Delete transferred student
db.students.deleteOne({ name: "Dana Flores" });

// Delete wrong sale
db.sales.deleteOne({ saleId: 4 });
