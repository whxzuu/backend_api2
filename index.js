//nconsole.log('Hello, World!');

// A simple import "Express Module" server
const express = require("express");
// import mongoose for MongoDB connection
const mongoose = require("mongoose");
// import the authRouter for handling authentication routes
const authRouter = require("./routes/auth");
// define the port number
const PORT = 3333;

// create an instance of an Express application
// because it give us a lot of functionality / the starting point for building web applications
const app = express();
// MongoDB connection string
const DB =
  "mongodb+srv://wahyubudiprayogo8_db_user:prayogo188@cluster0.xicgrzw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Use the authRouter for handling requests to /auth
// middleware to use the authRouter for any requests to /auth
app.use(express.json());
app.use(authRouter);

mongoose
  .connect(DB)
  .then(() => {
    console.log("MongoDB Connection Successful");
  })
  .catch((err) => console.log("MongoDB No Connection"));

// start the server and listen on the defined port
app.listen(PORT, "0.0.0.0", function () {
  console.log(`Server is running at http://localhost:${PORT}`);
});

// define a route for the root URL that sends "Hello, World!" as the response
// app.get('/hello', (req, res) => {
//   res.send('Hello, World!');
// });
