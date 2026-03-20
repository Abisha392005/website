import React from 'react'
import { useContext } from "react";
import {CartContext} from "../context/createContexxt";
import { Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const FoodCard = ({food}) => {
    const{addToCart}=useContext(CartContext);
    const navigate=useNavigate();
    

    
  return (
    
                <Card className='menu-card'>
                   <Card.Img variant="top" src={food.image}  alt={food.name}/>

                   
                  <Card.Body  className='menucard-body'>
                    <Card.Title>{food.name}</Card.Title>
                    <Card.Text>{food.details}</Card.Text>
                    <h5>${food.price}</h5>


                    <Button 
                    variant="dark"
                    className='add-to-cart-btn'
                    onClick={() => {
                      addToCart(food);
                       navigate("/cart");
                    }}
                    >
                      Add to Cart

                    </Button>

                    
                  </Card.Body>

                </Card>
                
            
          
            
          
        
        
    
  );

    


  
};

export default FoodCard;