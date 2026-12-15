import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditProductForm() {
  const [name, setName] =useState("");
  const [image, setImage] =useState("");
  const [price, setPrice] =useState("");
  const [description, setDescription] =useState("");
  const { productId } = useParams();

  const getProduct = async () => {
    const response = await axios.get(`http://localhost:4001/products/${productId}`);
    setName(response.data.data.name);
    setImage(response.data.data.image);
    setPrice(response.data.data.price);
    setDescription(response.data.data.description);
  };

  useEffect(() => {
    getProduct();
  }, []);

  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    await axios.put(`http://localhost:4001/products/${productId}`, {
      name:name,
      image:image,
      price:price,
      description: description,
    });
    navigate("/");
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value = {name}
            onChange={(event)=> setName(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value = {image}
            onChange={(event)=> setImage(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value = {price}
            onChange={(event)=> setPrice(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={description}
            onChange={() => setDescription(event.target.value)}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
