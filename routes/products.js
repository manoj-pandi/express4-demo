// Product routes, written the Express 4 way on purpose (see ../server.js).
const express = require("express");
const cache = require("../lib/cache");

const productRouter = express.Router();

const products = [
  { id: 1, name: "Keyboard", price: 49 },
  { id: 2, name: "Mouse", price: 19 },
];

// List products, one page at a time.
productRouter.get("/", (req, res) => {
  req.query.page = req.query.page || 1;
  const language = req.acceptsLanguages("en", "fr");
  res.status(200).jsonp({ products, page: req.query.page, language });
});

// Show one product. The id must be a number.
productRouter.get("/:id(\\d+)", (req, res) => {
  const product = products.find((item) => item.id === Number(req.param("id")));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// Add a product, then go back to the list.
productRouter.post("/", (req, res) => {
  products.push(req.body);
  cache.del("products");
  res.redirect(301, "/products");
});

module.exports = productRouter;
