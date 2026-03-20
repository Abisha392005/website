import React from 'react'
import { Link } from 'react-router-dom'
import { FiShoppingCart } from "react-icons/fi";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const NavigationBar = () => {
  return (
    
    <Navbar expand="lg" bg="dark" variant="dark" sticky='top' className="navbar-custom">
      <Container style={{fontSize: "1.2rem",  fontFamily:"fantasy",textShadow: "2px 2px 2px rgb(206, 151, 11)",  "WebkitTextStroke": "0.5px black", float: "right", paddingLeft: "70%"}}>
      
        <Navbar.Brand href="/"><FiShoppingCart  fontSize="1.5rem" fill= "grey"/></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/menu">Menu</Nav.Link>
               <Nav.Link href="/cart">Cart</Nav.Link>  
                <Nav.Link href="/contact">Contact</Nav.Link>
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

  


export default NavigationBar;