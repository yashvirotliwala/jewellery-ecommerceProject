import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CustomFooter = () => {
    return (
        <footer className="footer-custom">
            <Container>
                <Row>
                    <Col md={4} className="mb-4 mb-md-0">
                        <h5>LUXE <span style={{ color: '#b76e79' }}>JEWELS</span></h5>
                        <p style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
                            Crafting timeless pieces of jewelry that celebrate life's most precious moments. 
                            Ethically sourced, beautifully designed.
                        </p>
                    </Col>
                    <Col md={2} className="mb-4 mb-md-0">
                        <h5>Quick Links</h5>
                        <Link to="/">Home</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/contact">Contact</Link>
                    </Col>
                    <Col md={3} className="mb-4 mb-md-0">
                        <h5>Categories</h5>
                        <Link to="/">Necklaces</Link>
                        <Link to="/">Rings</Link>
                        <Link to="/">Earrings</Link>
                        <Link to="/">Bracelets</Link>
                    </Col>
                    <Col md={3}>
                        <h5>Contact Info</h5>
                        <p style={{ fontSize: '0.9rem', marginBottom: '5px' }}>123 Luxury Lane, Jewel City</p>
                        <p style={{ fontSize: '0.9rem', marginBottom: '5px' }}>contact@luxejewels.com</p>
                        <p style={{ fontSize: '0.9rem' }}>+1 (555) 123-4567</p>
                    </Col>
                </Row>
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} Luxe Jewels. All Rights Reserved.
                </div>
            </Container>
        </footer>
    );
};

export default CustomFooter;