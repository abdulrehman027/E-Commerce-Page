const express = require("express");
const cors = require("cors");

const app = express();

const products = require("./data/products");

console.log("Loaded products:", products);
console.log("Is products an array?", Array.isArray(products));
console.log("Number of products:", products.length);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Clothing Store API is Running!");
});

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.get("/api/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

app.listen(3000, () => {
    console.log("API running at http://localhost:3000");
});