const express = require("express");
const router = express.Router();
const { Todo, User } = require("../models");

// GET /login
router.get("/login", (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect("/");
  }
  res.render("login");
});

// GET /register
router.get("/register", (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect("/");
  }
  res.render("register");
});

// GET / -> Dashboard Utama Todo
router.get("/", async (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.redirect("/login");
  }

  try {
    const user = await User.findByPk(req.session.userId, {
      attributes: ["id", "username"],
    });
    if (!user) {
      req.session.destroy();
      return res.redirect("/login");
    }

    const todos = await Todo.findAll({
      where: { user_id: req.session.userId },
      order: [["createdAt", "DESC"]],
    });

    res.render("index", { user, todos });
  } catch (err) {
    res.status(500).send("Terjadi kesalahan server: " + err.message);
  }
});

module.exports = router;
