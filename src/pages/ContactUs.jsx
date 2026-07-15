import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const ContactUs = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent successfully! We will get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <>
            <div className="page-header">
                <h1 className="display-4 fw-bold">Contact Us</h1>
            </div>
            <Container className="py-5 my-5">
                <Row className="justify-content-center">
                    <Col lg={6}>
                        <h3 className="brand-font text-center mb-4">Get In Touch</h3>
                        <p className="text-muted text-center mb-4">
                            Have a question about our jewelry or need a custom order? Reach out to us.
                        </p>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control type="text" required placeholder="Enter your name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Email address</Form.Label>
                                <Form.Control type="email" required placeholder="Enter email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                            </Form.Group>
                            <Form.Group className="mb-4">
                                <Form.Label>Message</Form.Label>
                                <Form.Control as="textarea" rows={4} required placeholder="Your message..." value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} />
                            </Form.Group>
                            <Button type="submit" className="btn-gold w-100">
                                SEND MESSAGE
                            </Button>
                        </Form>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default ContactUs;