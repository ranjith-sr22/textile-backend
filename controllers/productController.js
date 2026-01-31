import db from "../db.js";

//CREATE PRODUCT(post)
export const createProduct = async (req, res) => {
  try {
    const { name, category, price, stock, description } = req.body;

    const [result] = await db.query(
      "INSERT INTO products (name, category, price, stock, description) VALUES (?, ?, ?, ?, ?)",
      [name, category, price, stock, description]
    );

    res.status(201).json({
      message: "Product added successfully",
      productId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ALL PRODUCTS (get)
export const getAllProducts = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM products");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ SINGLE PRODUCT (get)
export const getProductById = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM products WHERE id = ?",
      [req.params.id]
    );

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE PRODUCT 
export const updateProduct = async (req, res) => {
  try {
    const { name, category, price, stock, description } = req.body;

    await db.query(
      "UPDATE products SET name=?, category=?, price=?, stock=?, description=? WHERE id=?",
      [name, category, price, stock, description, req.params.id]
    );

    res.json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE PRODUCT 
export const deleteProduct = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM products WHERE id=?",
      [req.params.id]
    );

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
