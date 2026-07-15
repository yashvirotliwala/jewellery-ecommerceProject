import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CartPage = ({ cart, updateQuantity, removeFromCart }) => {
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    if (cart.length === 0) {
        return (
            <Container className="py-5 text-center">
                <h2 className="brand-font mb-4">Your Cart is Empty</h2>
                <p className="text-muted mb-4">Looks like you haven't added any luxury items yet.</p>
                <Link to="/">
                    <Button className="btn-gold px-5">CONTINUE SHOPPING</Button>
                </Link>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="brand-font mb-5 text-center">Shopping Cart</h2>
            <Row>
                {/* Cart Items List */}
                <Col lg={8}>
                    {cart.map(item => (
                        <div key={item.id} className="d-flex align-items-center border-bottom py-4" style={{ borderColor: '#e0e0e0 !important' }}>
                            <Image 
                                src={item.image} 
                                alt={item.name} 
                                fluid 
                                style={{ width: '100px', height: '100px', objectFit: 'cover', marginRight: '20px' }} 
                            />
                            <div className="flex-grow-1">
                                <h6 className="mb-1 fw-bold">{item.name}</h6>
                                <p className="text-muted mb-0 small">{item.category}</p>
                                <h6 className="mt-2" style={{ color: '#b76e79' }}>$ {item.price}</h6>
                            </div>
                            
                            {/* Quantity Controls */}
                            <div className="d-flex align-items-center me-4" style={{ border: '2px solid #e0e0e0', borderRadius: 0 }}>
                                <Button 
                                    variant="outline-secondary" 
                                    className="border-0 rounded-0 d-flex align-items-center justify-content-center" 
                                    style={{ width: '40px', height: '40px' }}
                                    onClick={() => updateQuantity(item.id, -1)}
                                >
                                    -
                                </Button>
                                <div className="px-3 fw-bold" style={{ minWidth: '40px', textAlign: 'center' }}>
                                    {item.quantity}
                                </div>
                                <Button 
                                    variant="outline-secondary" 
                                    className="border-0 rounded-0 d-flex align-items-center justify-content-center" 
                                    style={{ width: '40px', height: '40px' }}
                                    onClick={() => updateQuantity(item.id, 1)}
                                >
                                    +
                                </Button>
                            </div>

                            {/* Item Total & Remove */}
                            <div className="text-end" style={{ minWidth: '100px' }}>
                                <h6 className="fw-bold">$ {(item.price * item.quantity).toFixed(2)}</h6>
                                <Button 
                                    variant="link" 
                                    className="text-danger p-0 text-decoration-none small"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    REMOVE
                                </Button>
                            </div>
                        </div>
                    ))}
                </Col>

                {/* Order Summary */}
                <Col lg={4}>
                    <div className="p-4" style={{ backgroundColor: '#f9f9f9', border: '1px solid #e0e0e0' }}>
                        <h5 className="brand-font mb-4 border-bottom pb-3">Order Summary</h5>
                        <div className="d-flex justify-content-between mb-3">
                            <span className="text-muted">Subtotal ({cart.length} items)</span>
                            <span className="fw-bold">$ {totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3">
                            <span className="text-muted">Shipping</span>
                            <span className="fw-bold text-success">FREE</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between mb-4">
                            <h5 className="mb-0">Total</h5>
                            <h5 className="mb-0" style={{ color: '#b76e79' }}>$ {totalPrice.toFixed(2)}</h5>
                        </div>
                        <Button className="btn-gold w-100 py-3 mb-3">
                            PROCEED TO CHECKOUT
                        </Button>
                        <Link to="/">
                            <div className="text-center text-muted small" style={{ cursor: 'pointer' }}>
                                &larr; Continue Shopping
                            </div>
                        </Link>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default CartPage;