const express = require("express");
const app = express();

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/products.routes");

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);

let port = 3001;

app.listen(port, () => {
    console.log(`Server up and running on ${port}`);
});