
import axios from "axios";
import { useEffect, useState } from "react";

export default function Products(){
  const [products,setProducts]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/products")
      .then(res=>setProducts(res.data));
  },[]);

  return (
    <div>
      {products.map(p=>(
        <div key={p._id} style={{border:"1px solid #ddd", padding:10, marginBottom:10}}>
          <h4>{p.name}</h4>
          <p>₹{p.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
