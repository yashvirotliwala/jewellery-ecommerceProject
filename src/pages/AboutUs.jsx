import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const AboutUs = () => {
    return (
        <>
            <div className="page-header">
                <h1 className="display-4 fw-bold">About Us</h1>
            </div>
            <Container className="py-5 my-5">
                <Row className="align-items-center">
                    <Col md={6} className="mb-4 mb-md-0">
                        <Image src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&auto=format&fit=crop" fluid style={{ borderRadius: 0 }} />
                    </Col>
                    <Col md={6} className="ps-md-5">
                        <h2 className="brand-font mb-4">Our Story</h2>
                        <p className="text-muted" style={{ lineHeight: '1.8' }}>
                            Founded in 2010, Luxe Jewels was born from a passion for exquisite craftsmanship and timeless design. 
                            We believe that jewelry is more than just an accessory; it is an extension of one's personality and a token of love.
                        </p>
                        <p className="text-muted" style={{ lineHeight: '1.8' }}>
                            Every piece in our collection is meticulously crafted by master artisans using ethically sourced 
                            gemstones and precious metals. From delicate everyday pieces to statement heirlooms, we are dedicated 
                            to bringing luxury and elegance to your everyday life.
                        </p>
                        <button className="btn-gold mt-3">READ MORE</button>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default AboutUs;