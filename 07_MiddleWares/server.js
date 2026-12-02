import express from "express";

import cors from "cors";
import HttpError from "./middleware/HttpError.js";

import { checkAuth } from "./middleware/checkPath.js";

const app = express();

// 1.application level

app.use(express.json());

// 2. rout handling

const router = express.Router();

router.get("/", (req, res) => {
  res.json("hello from server");
});

app.use(router);

app.get("/about", (req, res) => {
  res.json("This is about page");
});

app.get("/help", (req, res) => {
  res.json("This is help page");
  x;
});

// 3. undefined rout handling

app.use((req, res) => {
  res.json("requested rout not found");
});

// 4. external handling

app.use(cors());

// 5. centralized error handling

app.use((error, req, res, next) => {
  if ((res, headersSent)) {
    return next(error);
  }
  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});

// custom error

app.get("/admin", (req, res) => {
  res.json("this is admin page");
});

const port = 5000;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server running on port ${port}`);
});
