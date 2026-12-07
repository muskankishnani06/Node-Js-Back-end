import express from "express";
import HttpError from "../middleware/httpError.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json("hello from the new server");
});

const productList = [
  {
    id: 1,
    name: "Laptop",
    price: 5500,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Headphones",
    price: 1500,
    category: "Accessories",
  },
];

app.get("/productList", (req, res, next) => {
  try {
    if (productList === 0) {
      res.status(200).json({ message: "no product found " });
    }

    res.status(200).json({
      success: true,
      message: "product details found successfully",
      total: productList.length,
      productList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// creat

app.post("/add", (req, res, next) => {
  const { name, price, category } = req.body;

  if (name === undefined || price === undefined || category === undefined) {
    next(new HttpError("name, price and category is required", 400));
  }

  const newProduct = {
    id: new Date().getTime(),
    name,
    price,
    category,
  };

  productList.push(newProduct);

  res
    .status(200)
    .json({
      success: true,
      message: "new product added successfully",
      newProduct,
    });
});

// undefined routs

app.use((req, res, next) => {
  next("requested rout not found");
});

// centrelized error handlling

app.use((error, req, res, next) => {
  console.log(error);

  if (res.headersSent) {
    next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});
const port = 5001;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
