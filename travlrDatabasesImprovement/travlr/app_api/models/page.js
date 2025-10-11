const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String, required: true },
  keywords: [String]
});

module.exports = mongoose.model('Page', pageSchema);
