const products = require("../models/products.model");
const productModel = require ("../models/products.model");

// method: GET Api Logics

const getallProducts = (req, res) => {
    
    if(productModel.length === 0){
        return res.status(200).json({message:"Products not added"});
    }

    res.json(productModel);
};

// method: POST Api Logics

const createProduct = (req, res) => {
    const { title, price, category, quantity } = req.body;

    if(!title || title.trim() === ""){
        return res.status(400).json({message: "Title is required"});
    }

    if(price === undefined || price === null || price === ""){
        return res.status(400).json({message: "Price is required"});
    }

    if(!category ||category.trim() === ""){
        return res.json({message: "Category is required"});
    }


    const newProduct = {
        id: Date.now().toString(),
        title,
        price,
        category,
        quantity: quantity || 0,
        status: quantity > 0 ? "Instock" : "Out of Stock",
    };

    productModel.push(newProduct);
    res.status(201).json({message: "Product Added"});
};

//method: PUT Api Logics

const updateProduct = (req, res) => {
    const id = req.params.id
    const { title, price, category, quantity } = req.body;

    const searchProduct = productModel.find(data => data.id === id);

    if(!searchProduct){
        return res.status(404).json({message: "Products Not Found"});
    }

    //update logics

    searchProduct.title = title || searchProduct.title;
    searchProduct.price = price || searchProduct.price;
    searchProduct.category = category || searchProduct.category;
    searchProduct.quantity = quantity ?? searchProduct.quantity;
    searchProduct.status = searchProduct.quantity > 0 ? "In Stock" : "Out of Stack";
    
    res.status(200).json({message: "Products updated"});
};

//method: Delete Api Logics

const deleteProduct = (req, res) => {
    const id = req.params;
    const index = products.findIndex((p) => p.id === id);
    if (index === -1){
        return res.status(404).json({message: "Product not Found"});
    }
    products.splice(index, 1);
    res.status(200).json({message: "Product Deleted"});
};

module.exports = {getallProducts, createProduct, updateProduct, deleteProduct};