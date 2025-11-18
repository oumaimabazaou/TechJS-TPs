const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Book = require("./models/Book");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/booksdb")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.post("/books", async (req, res) => {
    const book = await Book.create(req.body);
    res.json(book);
});

app.get("/books", async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

app.delete("/books/:id", async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
