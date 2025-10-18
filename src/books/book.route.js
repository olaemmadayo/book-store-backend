const express = require("express");
const Book = require("./book.model");
const {
  postABook,
  getAllBooks,
  getSingleBook,
  updateABook,
  deleteABook,
} = require("./book.controller");
const verifyAdminToken = require("../middleware/verifyAdminToken");
const router = express.Router();

//post a book
//post = when submit somthing from frontend to db
//get = when you get something back from the database
//put/patch = when you edit or upate data back to the backend
//Delete = when you delete something from the backend

//post a book
router.post("/create-book", verifyAdminToken, postABook);

//get all books
router.get("/", getAllBooks);

//get single book
router.get("/:id", getSingleBook);

//update a book endpoint
router.put("/edit/:id", verifyAdminToken, updateABook);

//delete book
router.delete("/:id", verifyAdminToken, deleteABook);

module.exports = router;
