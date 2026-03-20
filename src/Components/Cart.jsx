import { useContext } from "react";
import { CartContext } from "../context/createContexxt";
import { Container, Button, Row, Col ,Card} from "react-bootstrap";

const Cart = () => {
  const { cart, increase, decrease, removeItem } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <Container fluid className="cart-container ">
      <h2 className="cart-title">Abi’s Fast Food - Cart</h2>
       <div className="cart-content-wrapper">
      <Row xs={1} md={2} lg={3} className="g-4 justify-content-start">


      {cart.map((item) => (
        <Col key={item.id}>
        <Card className="cart-card  h-100">
          <Card.Img variant="top" src={item.image}/>


          <Card.Body className="d-flex flex-column" style={{color:"gold"}}>
            <Card.Title>{item.name}</Card.Title>
            <Card.Text>{item.details}</Card.Text>
            <h5>Price: ₹{item.price}</h5>
          

          <div className="d-flex align-items-center mt-auto justify-content-center gap-2">

          <Button variant="secondary" onClick={() => decrease(item.id)}>-</Button>
          <span className="mx-2">{item.quantity}</span>
          <Button variant="secondary" onClick={() => increase(item.id)}>+</Button>
          <Button variant="danger" onClick={() => removeItem(item.id)}>
            Remove
          </Button>
          </div>
          </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
    </div>
    {cart.length > 0 && (
      
        <h3 className="text-center mt-4" style={{color:"gold"}}>Total: ₹{total}</h3>
    
    )}
    </Container>
  );
};

export default Cart;
