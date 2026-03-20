import React, { useEffect, useState } from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import FoodCard from '../pages/FoodCard';
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/foods")
      .then((res) => {
        setFoods(res.data);
        // optional: auto-select first category
        if (res.data.length > 0) {
          setSelectedCategory(res.data[0].category);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  // Get all categories
  const categories = foods.map((food) => food.category);

  // Find selected category object
  const selectedItems =
    foods.find((food) => food.category === selectedCategory)?.items || [];

  return (
    <Container fluid className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      <div className="category-buttons">
        {categories.map((cat) => (
          <Button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className='button-btn'
            style={{
              backgroundColor: selectedCategory === cat ? "gold" : "black",
              color: selectedCategory === cat ? "black" : "gold",
              border: "1px solid gold",
              marginTop: "20px",
              marginBottom: "20px",
              fontSize: "1.5rem",
              borderRadius: "10px",
              fontFamily: "Georgia, serif"
            }}
          >
            {cat}
          </Button>
        ))}
      </div>

      <Row>
        {selectedItems.map((food) => (
          <Col md={3} key={food.id} className='mb-4'>
            <FoodCard food={food} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Menu;