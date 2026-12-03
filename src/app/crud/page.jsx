"use client";
import React, { useState } from "react";
import styles from "./page.module.css";

const Crud = () => {
  const [title, setTitle] = useState("");
  const [description, setdescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const [id, setId] = useState(null);

  const createProduct = async () => {
    const response = await fetch("http://localhost:3000/api/products", {
      method: "PUT",
      body: JSON.stringify({ title, description, category, price, image, id }),
    });

    console.log(await response.json());
  };

  const submitProduct = async () => {
    await createProduct();
    setTitle("");
    setCategory("");
    setImage("");
    setPrice(0);
  };

  return (
    <main className={styles.mainCont}>
      <label htmlFor="title">Product Title:</label>
      <input
        value={title}
        type="text"
        name="product title"
        id="title"
        placeholder="title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        value={description}
        type="text"
        name="product description"
        placeholder="description"
        onChange={(e) => setdescription(e.target.value)}
      />
      <input
        value={category}
        type="text"
        name="product category"
        placeholder="category"
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        value={price}
        type="number"
        name="price"
        placeholder="price"
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      <input
        value={image}
        type="text"
        name="image"
        placeholder="product image url"
        onChange={(e) => setImage(e.target.value)}
      />
      <input
        value={id}
        type="number"
        name="id"
        placeholder="id to edit product"
        onChange={(e) => setId(Number(e.target.value))}
      />
      <button className={styles.btn} onClick={submitProduct}>
        Submit new Product
      </button>
    </main>
  );
};

export default Crud;
