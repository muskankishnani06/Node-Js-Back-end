import express from "express";

const app = express();

const studentList = [
  {
    id: 1,
    name: "Dexeter",
  },
  {
    id: 2,
    name: "Alice",
  },
  {
    id: 3,
    name: "Tokyo",
  },
];

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home", { studentList });
});

app.get("/add", (req, res) => {
  res.render("add");
});

const port = 5000;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on ${port}`);
});
