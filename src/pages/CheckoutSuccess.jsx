import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CheckoutSuccess = () => {
    return (
        <Container className="py-5 my-5 text-center">
            <Row className="justify-content-center">
                <Col md={6}>
                    <Card className="border-0 p-5 shadow-sm" style={{ borderRadius: 0 }}>
                        <div className="mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="#b76e79" className="bi bi-check-circle-fill" viewBox="0 0 16 16">
                                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                            </svg>
                        </div>
                        <h2 className="brand-font fw-bold mb-3">Order Placed Successfully!</h2>
                        <p className="text-muted mb-4">
                            Thank you for your purchase. Your luxury items are being prepared for shipping. 
                            A confirmation email will be sent shortly.
                        </p>
                        <Link to="/">
                            <Button className="btn-gold px-5 py-2">
                                CONTINUE SHOPPING
                            </Button>
                        </Link>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CheckoutSuccess;