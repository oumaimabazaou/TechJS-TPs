const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    pages: Number,
    pagesRead: Number,
    status: String,
    price: Number,
    format: String,
    suggestedBy: String,
    finished: { type: Boolean, default: false }
});

module.exports = mongoose.model("Book", bookSchema);
