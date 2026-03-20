import React from 'react'
import food from "/food.jpg";
import { Button } from 'react-bootstrap';

const Home = () => {
  return (
    <div className='hero-container'>
      <img src={food} alt="Fast Food" className='hero-image' />
      <div className='hero-text'>
        <h1 >Welcome to Abi’s Fast Food 🍔</h1>
        <h2 >Fresh • Fast • Delicious</h2>
        <Button size="lg" href="/menu"
          className='home-btn'>
          Shop Now
        </Button>
      </div>
    </div>
  );
};

export default Home;    