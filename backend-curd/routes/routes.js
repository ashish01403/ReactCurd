import express from "express";
import Curd from "../module/usermodule.js"; // ✅ correct import

const router = express.Router();

// ➕ POST — Add new user
router.post("/", async (req, res) => {
  try {
    const { name, email, number, gender } = req.body;

    if (!name || !email || !number || !gender) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newUser = await Curd.create({ name, email, number, gender });

    res.status(201).json({
      message: "✅ User created successfully",
      user: newUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📜 GET — All users
router.get("/", async (req, res) => {
  try {
    const users = await Curd.find(); // ✅ changed User → Curd
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📋 GET — Single user by ID
router.get("/:id", async (req, res) => {
  try {
    const user = await Curd.findById(req.params.id); // ✅ changed User → Curd
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✏️ PUT — Update user by ID
router.put("/:id", async (req, res) => {
  try {
    const { name, email, number, gender } = req.body;

    const updatedUser = await Curd.findByIdAndUpdate( // ✅ changed User → Curd
      req.params.id,
      { name, email, number, gender },
      { new: true }
    );

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "✅ User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🗑️ DELETE — Remove user by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await Curd.findByIdAndDelete(req.params.id); // ✅ changed User → Curd

    if (!deletedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "🗑️ User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
