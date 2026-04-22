const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/authMiddleware");

// ADD EXPENSE
router.post("/expense", auth, async (req, res) => {
  const { title, amount, category } = req.body;

  const expense = new Expense({
    user: req.user,
    title,
    amount,
    category,
  });

  await expense.save();
  res.json(expense);
});

// GET EXPENSES
router.get("/expenses", auth, async (req, res) => {
  const expenses = await Expense.find({ user: req.user });
  res.json(expenses);
});

// DELETE
router.delete("/expense/:id", auth, async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;