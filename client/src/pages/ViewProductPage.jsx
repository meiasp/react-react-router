import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ViewProductPage() {
  const { productId } = useParams(); //ถ้า productIก เป็น  จะเหน 2
  // console.log(productId);

  //ทำให้กด view แล้วเห็นหน้าย่อยจองแต่ละ product ตาม id
  const [product, setProduct] = useState(null);
  const getProduct = async () => {
    const response = await axios(`http://localhost:4001/products/${productId}`);
    setProduct(response.data.data);
  }
  useEffect(() => {
    getProduct(); //เรียกฟังก์ชันดึงข้อมูลตอนเปิดหน้า
  }, []);

  const navigate = useNavigate();

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{product?.name}</h2>
        <p>{product?.price} THB</p>
        <p>{product?.description}</p>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
