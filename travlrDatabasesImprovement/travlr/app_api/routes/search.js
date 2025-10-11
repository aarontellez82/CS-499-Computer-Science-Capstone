const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Trip = mongoose.model("trips"); // from your travlr.js schema

// GET /search?q=term
router.get("/", async (req, res) => {
  const query = req.query.q ? req.query.q.trim() : "";

  try {
    // MongoDB search for Travel trips
    const trips = await Trip.find({
      $or: [
        { code: { $regex: query, $options: "i" } },
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } }
      ]
    });

    // Pass results to Handlebars
    res.render("search-results", { trips, query });
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

module.exports = router;
