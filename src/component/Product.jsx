
import axios from 'axios';
import React, { useState, useEffect } from 'react';

const Product = () => {
    const [product, setproducts] = useState([]);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(
                    "https://dummyjson.com/products?limit=10"
                );

                console.log(response.data.products);
                setproducts(response.data.products);

            } catch (error) {
                console.log("Error:", error);
            }
        };

        fetchProduct();
    }, []);

   
return (
    <>
        <div className="product-container">
            {product.map((item) => (
                <div className="product-card" key={item.id}>
                    <img src={item.thumbnail} alt={item.title} />
                    <h1>{item.title}</h1>
                    <p>{item.description}</p>
                    <button>View Product</button>
                </div>
            ))}
        </div>
    </>
);

};

export default Product;
