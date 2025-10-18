const Book = require("./book.model");

//what controller does
//frontend => backend server => controller => book shema => database => send to server => back to the frontend.



const postABook = async (req, res) => {
  try {
    const newBook = await Book({ ...req.body });
    await newBook.save();
    res.status(200).send({ message: "Book posted Succesfully", Book: newBook });
  } catch (error) {
    console.error("Error creating book", error);
    res.status(500).send({ message: "Failed to create Book" });
  }
};

//get all posts
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).send(books);
  } catch (error) {
    console.error("Error fetching books", error);
    res.status(500).send({ message: "Failed to fetch Book" });
  }
};

//get a single book
const getSingleBook = async (req, res) => {
  try {
    //get the id of the particular book
    const { id } = req.params;
    //find the book from all books using findById method
    //then pass the id: findById(id)
    const book = await Book.findById(id);
    //then send the book to the frontend
    //meanwhile, check condition if id book is true
    if (!book) {
      res.status(404).send({ message: "Book not found!" });
    }
    res.status(200).send(book);
  } catch (error) {
    console.error("Error fetching book", error);
    res.status(500).send({ message: "Failed to fetch Book" });
  }
};

// update a single book endpoint
const updateABook = async (req, res) => {
  try {
    //get the id of the particular book
    const { id } = req.params;
    // using findByIdAndUpdate() method
    //then pass the  findByIdAndUpdate(id:, info req.body, and option,)
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updatedBook) {
      res.status(404).send({ message: "Book is not found!" });
      return;
    }
    res.status(200).send({
      message: "Book updated succesfully",
      book: updatedBook,
    });
  } catch (error) {
    console.error("Error Updating book", error);
    res.status(500).send({ message: "Failed to Update a Book" });
  }
};

//delete book
const deleteABook = async (req, res) => {
  try {
    //get the id of the particular book
    const { id } = req.params;
    //delete method findByIdAndDelete(id) passisng the id
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).send({ message: "Book not found!" });
    }
    res.status(200).send({
      message: "Book deleted succesfully",
      book: deletedBook,
    });
  } catch (error) {
    console.error("Error deleting book", error);
    res.status(500).send({ message: "Failed to delete  Book" });
  }
};

module.exports = {
  postABook,
  getAllBooks,
  getSingleBook,
  updateABook,
  deleteABook,
};
