const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();
app.use(express.json());
app.use(cors());

let db = null;

const initializeDBAndServer = async () => {
  try {
    db = await connectDB();
    app.listen(3000, () => {
      console.log("Server is Running at http://localhost:3000");
    });
  } catch (e) {
    console.log(`DB Error: ${e.message}`);
    process.exit(1);
  }
};

initializeDBAndServer();

app.get("/books/", async (request, response) => {
  const getBooksQuery = `
        SELECT
            *
        FROM
            books;`;
  const booksArray = await db.all(getBooksQuery);
  response.send(booksArray);
});

app.get("/books/:bookId/", async (request, response) => {
  const { bookId } = request.params;
  const getBookQuery = `
        SELECT
            *
        FROM
            books
        WHERE
            id=${bookId};`;
  const book = await db.get(getBookQuery);
  response.send(book);
});

app.post("/books/", async (request, response) => {
  const booksDetails = request.body;
  const { title, author, rating, price, description, image } = booksDetails;
  const addBookQuery = `
        INSERT INTO books
            (title, author, rating, price, description, image)
        VALUES
            (?, ?, ?, ?, ?, ?)`;
  const dbResponse = await db.run(addBookQuery, [
    title,
    author,
    rating,
    price,
    description,
    image,
  ]);
  const bookId = dbResponse.lastID;
  response.send({ bookId: bookId });
});

app.put('/books/:bookId/', async (request, response) => {
  const {bookId} = request.params
  const booksDetails = request.body
  const { title, author, rating, price, description, image } = booksDetails;
  const updateBookQuery = `
    UPDATE books
    SET
      title=?,
      author=?,
      rating=?,
      price=?,
      description=?,
      image=?
    WHERE
      id=${bookId};`
  await db.run(updateBookQuery, [title, author, rating, price, description, image])
  response.send("Book Update Successfully")
})

app.delete('/books/:bookId', async (request, response) => {
  const {bookId} = request.params
  const deleteBookQuery = `
    DELETE FROM
      books
    WHERE
      id=${bookId};`
  await db.run(deleteBookQuery)
  response.send("Book Deleted Successfully")
})