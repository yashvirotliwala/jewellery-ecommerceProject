import React, { useState } from 'react';
import { Offcanvas, Button, Image, Modal, Form, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const CartSidebar = ({ show, handleClose, cart, updateQuantity, removeFromCart, onCheckoutSuccess }) => {
    const navigate = useNavigate();
    
    // State for Checkout Modal
    const [showCheckoutModal, setShowCheckoutModal] = useState(false);
    const [address, setAddress] = useState({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zip: ''
    });
    const [addressErrors, setAddressErrors] = useState({});

    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const openCheckoutModal = () => {
        // Pre-fill if address already exists in localStorage
        const savedAddress = localStorage.getItem('shippingAddress');
        if (savedAddress) {
            setAddress(JSON.parse(savedAddress));
        }
        setShowCheckoutModal(true);
    };

    const handleAddressChange = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const validateAddress = () => {
        let errors = {};
        if (!address.fullName.trim()) errors.fullName = "Full name is required";
        if (!address.phone.trim()) errors.phone = "Phone number is required";
        if (!address.street.trim()) errors.street = "Street address is required";
        if (!address.city.trim()) errors.city = "City is required";
        if (!address.state.trim()) errors.state = "State is required";
        if (!address.zip.trim()) errors.zip = "ZIP code is required";
        
        setAddressErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleFinalCheckout = (e) => {
        e.preventDefault();
        if (validateAddress()) {
            // 1. Save Address to LocalStorage
            localStorage.setItem('shippingAddress', JSON.stringify(address));
            
            // 2. Save Order Details to LocalStorage (for future reference)
            const orderDetails = {
                items: cart,
                totalPrice,
                shippingAddress: address,
                date: new Date().toLocaleDateString()
            };
            localStorage.setItem('latestOrder', JSON.stringify(orderDetails));

            // 3. Close modals, clear cart, and redirect
            setShowCheckoutModal(false);
            onCheckoutSuccess(); // Clears the cart state in App.jsx
            navigate('/checkout-success');
        }
    };

    return (
        <>
            <Offcanvas show={show} onHide={handleClose} placement="end" style={{ maxWidth: '400px', width: '100%' }}>
                <Offcanvas.Header closeButton className="border-bottom">
                    <Offcanvas.Title className="brand-font">Your Cart ({cart.length})</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className="d-flex flex-column p-0">
                    
                    {cart.length === 0 ? (
                        <div className="text-center py-5">
                            <p className="text-muted">Your cart is empty.</p>
                            <Button className="btn-gold btn-sm" onClick={handleClose}>SHOP NOW</Button>
                        </div>
                    ) : (
                        <>
                            <div className="flex-grow-1" style={{ overflowY: 'auto' }}>
                                {cart.map(item => (
                                    <div key={item.id} className="d-flex align-items-center p-3 border-bottom">
                                        <Image src={item.image} fluid style={{ width: '70px', height: '70px', objectFit: 'cover', marginRight: '15px' }} />
                                        <div className="flex-grow-1">
                                            <p className="mb-1 small fw-bold">{item.name}</p>
                                            <p className="mb-2 small" style={{ color: '#b76e79' }}>$ {item.price}</p>
                                            <div className="d-flex align-items-center" style={{ border: '1px solid #ddd', width: 'fit-content' }}>
                                                <button className="btn btn-sm p-0 px-2 border-0" onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                <span className="px-2 small fw-bold">{item.quantity}</span>
                                                <button className="btn btn-sm p-0 px-2 border-0" onClick={() => updateQuantity(item.id, 1)}>+</button>
                                            </div>
                                        </div>
                                        <Button variant="link" className="text-danger p-0 text-decoration-none" onClick={() => removeFromCart(item.id)}>X</Button>
                                    </div>
                                ))}
                            </div>

                            <div className="p-3 border-top" style={{ backgroundColor: '#f9f9f9' }}>
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="fw-bold">Total:</span>
                                    <span className="fw-bold" style={{ color: '#b76e79' }}>$ {totalPrice.toFixed(2)}</span>
                                </div>
                                <Link to="/cart" onClick={handleClose}>
                                    <Button className="btn-gold w-100 mb-2">VIEW FULL CART</Button>
                                </Link>
                                {/* CHANGED: Now triggers the modal */}
                                <Button variant="dark" className="w-100 rounded-0" onClick={openCheckoutModal}>
                                    PROCEED TO CHECKOUT
                                </Button>
                            </div>
                        </>
                    )}
                </Offcanvas.Body>
            </Offcanvas>

            {/* --- CHECKOUT ADDRESS MODAL --- */}
            <Modal show={showCheckoutModal} onHide={() => setShowCheckoutModal(false)} centered size="lg">
                <Modal.Header closeButton className="border-bottom">
                    <Modal.Title className="brand-font">Shipping Address</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form noValidate>
                        <Row>
                            <Col md={6} className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    name="fullName" 
                                    value={address.fullName} 
                                    onChange={handleAddressChange} 
                                    isInvalid={!!addressErrors.fullName}
                                    className="search-input"
                                    placeholder="John Doe"
                                />
                                <Form.Control.Feedback type="invalid">{addressErrors.fullName}</Form.Control.Feedback>
                            </Col>
                            <Col md={6} className="mb-3">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    name="phone" 
                                    value={address.phone} 
                                    onChange={handleAddressChange} 
                                    isInvalid={!!addressErrors.phone}
                                    className="search-input"
                                    placeholder="+1 234 567 890"
                                />
                                <Form.Control.Feedback type="invalid">{addressErrors.phone}</Form.Control.Feedback>
                            </Col>
                        </Row>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Street Address</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="street" 
                                value={address.street} 
                                onChange={handleAddressChange} 
                                isInvalid={!!addressErrors.street}
                                className="search-input"
                                placeholder="123 Luxury Lane, Apt 4"
                            />
                            <Form.Control.Feedback type="invalid">{addressErrors.street}</Form.Control.Feedback>
                        </Form.Group>

                        <Row>
                            <Col md={4} className="mb-3">
                                <Form.Label>City</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    name="city" 
                                    value={address.city} 
                                    onChange={handleAddressChange} 
                                    isInvalid={!!addressErrors.city}
                                    className="search-input"
                                />
                                <Form.Control.Feedback type="invalid">{addressErrors.city}</Form.Control.Feedback>
                            </Col>
                            <Col md={4} className="mb-3">
                                <Form.Label>State</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    name="state" 
                                    value={address.state} 
                                    onChange={handleAddressChange} 
                                    isInvalid={!!addressErrors.state}
                                    className="search-input"
                                />
                                <Form.Control.Feedback type="invalid">{addressErrors.state}</Form.Control.Feedback>
                            </Col>
                            <Col md={4} className="mb-3">
                                <Form.Label>ZIP Code</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    name="zip" 
                                    value={address.zip} 
                                    onChange={handleAddressChange} 
                                    isInvalid={!!addressErrors.zip}
                                    className="search-input"
                                />
                                <Form.Control.Feedback type="invalid">{addressErrors.zip}</Form.Control.Feedback>
                            </Col>
                        </Row>
                    </Form>
                </Modal.Body>
                <Modal.Footer className="border-top">
                    <Button variant="outline-secondary" onClick={() => setShowCheckoutModal(false)} className="rounded-0">
                        CANCEL
                    </Button>
                    <Button className="btn-gold px-5" onClick={handleFinalCheckout}>
                        CONFIRM ORDER
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default CartSidebar;